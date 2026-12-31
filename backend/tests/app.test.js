process.env.NODE_ENV = "test";

const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const { createApp } = require("../app");
const { cookieOptions, issueToken } = require("../controllers/authController");
const { setTargetCareer } = require("../controllers/careerController");
const { analyzeSkillGap } = require("../services/skillGapService");
const { publicQuiz, scoreAssessment } = require("../services/assessmentService");
const { goalSchema } = require("../controllers/goalController");
const { isGoalOverdue } = require("../controllers/analyticsController");
const { listQuizzes } = require("../controllers/assessmentController");
const AssessmentResult = require("../models/AssessmentResult");
const Career = require("../models/Career");
const Quiz = require("../models/Quiz");
const quizData = require("../seeders/quizData");
const { emailSchema, parseOrThrow, passwordSchema } = require("../utils/validation");

test("health endpoint returns a consistent success response", async () => {
  const response = await request(createApp()).get("/api/health").expect(200);
  assert.deepEqual(response.body, { success: true, message: "SkillBridge API is healthy" });
});

test("invalid routes and malformed JSON return safe error responses", async () => {
  await request(createApp()).get("/not-a-route").expect(404).expect(({ body }) => {
    assert.equal(body.success, false);
    assert.equal(body.message, "Route not found: GET /not-a-route");
    assert.equal(body.stack, undefined);
  });
  await request(createApp()).post("/api/auth/login").set("Content-Type", "application/json").send("{").expect(400);
});

test("protected API endpoints reject requests without an authentication cookie", async () => {
  for (const [method, path] of [
    ["get", "/api/auth/me"],
    ["get", "/api/users/profile"],
    ["get", "/api/skills"],
    ["get", "/api/roadmaps"],
    ["get", "/api/goals"],
    ["get", "/api/assessments"],
    ["get", "/api/assessments/history"],
    ["get", "/api/analytics/dashboard"]
  ]) {
    const response = await request(createApp())[method](path).expect(401);
    assert.equal(response.body.success, false);
  }
});

test("authentication inputs normalize email and reject invalid credentials", () => {
  assert.equal(emailSchema.parse("  STUDENT@example.com "), "student@example.com");
  assert.throws(() => parseOrThrow(passwordSchema, "short"), { status: 400 });
  assert.throws(() => emailSchema.parse("not-an-email"));
});

test("auth cookies are HTTP-only and tokens expire", () => {
  assert.equal(cookieOptions().httpOnly, true);
  assert.equal(cookieOptions().sameSite, "strict");
  const decoded = require("jsonwebtoken").decode(issueToken("507f1f77bcf86cd799439011"));
  assert.equal(decoded.sub, "507f1f77bcf86cd799439011");
  assert.equal(typeof decoded.exp, "number");
});

test("skill gap readiness caps overqualified skills and ignores unrelated skills", () => {
  const analysis = analyzeSkillGap([
    { name: "JavaScript", proficiency: "Intermediate" },
    { name: "React", proficiency: "Advanced" },
    { name: "Node.js", proficiency: "Beginner" }
  ], [
    { name: "javascript", proficiency: "Expert" },
    { name: "React", proficiency: "Intermediate" },
    { name: "Photography", proficiency: "Expert" }
  ]);
  assert.equal(analysis.readiness, 67);
  assert.deepEqual(analysis.matchedSkills.map(({ name }) => name), ["JavaScript"]);
  assert.deepEqual(analysis.missingSkills.map(({ name }) => name), ["Node.js"]);
  assert.deepEqual(analysis.skillsToImprove.map(({ name }) => name), ["React"]);
});

test("duplicate representations of a skill only use the strongest proficiency", () => {
  const analysis = analyzeSkillGap(
    [{ name: "JavaScript", proficiency: "Advanced" }],
    [
      { name: "JavaScript", proficiency: "Beginner" },
      { name: " javascript ", proficiency: "Expert" }
    ]
  );
  assert.equal(analysis.readiness, 100);
  assert.equal(analysis.matchedSkills.length, 1);
});

test("goal validation rejects invalid calendar dates and inconsistent completion", () => {
  const valid = {
    title: "Complete React project",
    targetDate: "2027-01-15",
    status: "In Progress",
    progress: 50
  };
  assert.equal(goalSchema.safeParse(valid).success, true);
  assert.equal(goalSchema.safeParse({ ...valid, targetDate: "2027-02-31" }).success, false);
  assert.equal(goalSchema.safeParse({ ...valid, status: "Completed", progress: 50 }).success, false);
  assert.equal(goalSchema.safeParse({ ...valid, status: "Pending", progress: 100 }).success, false);
});

test("goal due today is not overdue; prior calendar days are", () => {
  const now = new Date("2026-12-31T23:59:00.000Z");
  assert.equal(isGoalOverdue("2026-12-31T00:00:00.000Z", now), false);
  assert.equal(isGoalOverdue("2026-12-30T00:00:00.000Z", now), true);
  assert.equal(isGoalOverdue("2027-01-01T00:00:00.000Z", now), false);
});

test("quiz seeds have 5-10 questions and public quiz responses omit answers", () => {
  assert.equal(quizData.length, 10);
  assert.ok(quizData.every(({ questions }) => questions.length >= 5 && questions.length <= 10));
  const quiz = new Quiz(quizData[0]);
  const safeQuiz = publicQuiz(quiz);
  assert.equal(safeQuiz.questions.length, 5);
  assert.equal("correctAnswer" in safeQuiz.questions[0], false);
  assert.equal("explanation" in safeQuiz.questions[0], false);
});

test("available quiz catalog is not scoped to careers", () => {
  assert.equal(quizData.length, 10);
  assert.ok(quizData.every((quiz) => !("careerTitles" in quiz)));
  assert.equal(Quiz.schema.path("careerTitles"), undefined);
});

test("available quizzes endpoint returns the full catalog without requiring a target career", async () => {
  const quizzes = [{ title: "React Essentials" }, { title: "Python Fundamentals" }];
  const originalFind = Quiz.find;
  Quiz.find = (...args) => {
    assert.deepEqual(args, []);
    return {
      select(selection) {
        assert.equal(selection, "title technology description skills topics questions._id");
        return this;
      },
      sort(order) {
        assert.deepEqual(order, { technology: 1 });
        return Promise.resolve(quizzes);
      }
    };
  };

  try {
    const response = await new Promise((resolve, reject) => {
      listQuizzes(
        { user: {} },
        { status() { return this; }, json(body) { resolve(body); return this; } },
        reject
      );
    });
    assert.deepEqual(response.data.quizzes, quizzes);
  } finally {
    Quiz.find = originalFind;
  }
});

test("Profile target career update saves the selected career to the user", async () => {
  const careerId = "507f1f77bcf86cd799439011";
  const career = { _id: careerId, title: "Frontend Developer" };
  const user = { targetCareer: null, saves: 0, async save() { this.saves += 1; } };
  const originalFindById = Career.findById;
  Career.findById = async (id) => {
    assert.equal(id, careerId);
    return career;
  };

  try {
    const response = await new Promise((resolve, reject) => {
      setTargetCareer(
        { body: { careerId }, user },
        { status() { return this; }, json(body) { resolve(body); return this; } },
        reject
      );
    });
    assert.equal(user.targetCareer, careerId);
    assert.equal(user.saves, 1);
    assert.equal(response.data.career.title, career.title);
  } finally {
    Career.findById = originalFindById;
  }
});

test("assessment history schema retains stored attempts and scores", () => {
  for (const field of ["userId", "quizId", "score", "totalQuestions", "answers", "completedAt"]) {
    assert.ok(AssessmentResult.schema.path(field));
  }
});

test("assessment scoring validates all submitted IDs and computes score on the server", () => {
  const quiz = new Quiz(quizData[0]);
  const answers = quiz.questions.map((question) => ({
    questionId: question._id.toString(),
    selectedAnswer: question.correctAnswer
  }));
  const result = scoreAssessment(quiz.questions, answers);
  assert.equal(result.score, 100);
  assert.ok(result.answers.every(({ isCorrect }) => isCorrect));
  assert.throws(() => scoreAssessment(quiz.questions, answers.slice(0, -1)), { status: 400 });
  assert.throws(() => scoreAssessment(quiz.questions, [
    ...answers.slice(0, -1),
    { ...answers[0], questionId: answers[0].questionId.toUpperCase() }
  ]), { status: 400 });
  assert.throws(() => scoreAssessment(quiz.questions, [...answers.slice(0, -1), {
    questionId: answers.at(-1).questionId,
    selectedAnswer: 99
  }]), { status: 400 });
});
