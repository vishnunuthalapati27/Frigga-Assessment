const { z } = require("zod");
const AssessmentResult = require("../models/AssessmentResult");
const Quiz = require("../models/Quiz");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/response");
const { parseOrThrow } = require("../utils/validation");
const { publicQuiz, scoreAssessment } = require("../services/assessmentService");

const submissionSchema = z.object({
  quizId: z.string().regex(/^[a-f\d]{24}$/i),
  answers: z.array(z.object({
    questionId: z.string().regex(/^[a-f\d]{24}$/i),
    selectedAnswer: z.number().int().min(0).max(20)
  })).min(1).max(10)
});

async function findQuiz(quizId) {
  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    const error = new Error("Assessment not found");
    error.status = 404;
    throw error;
  }
  return quiz;
}

const listQuizzes = asyncHandler(async (req, res) => {
  const quizzes = await Quiz.find()
    .select("title technology description skills topics questions._id")
    .sort({ technology: 1 });
  return sendSuccess(res, { quizzes }, "Assessments");
});

const getQuiz = asyncHandler(async (req, res) => {
  const quiz = await findQuiz(req.params.id);
  return sendSuccess(res, { quiz: publicQuiz(quiz) }, "Assessment");
});

const submitQuiz = asyncHandler(async (req, res) => {
  const { quizId, answers: submittedAnswers } = parseOrThrow(submissionSchema, req.body);
  const quiz = await findQuiz(quizId);
  const result = scoreAssessment(quiz.questions, submittedAnswers);
  const assessment = await AssessmentResult.create({
    userId: req.user._id,
    quizId: quiz._id,
    ...result
  });
  return sendSuccess(res, { assessment, quiz: { _id: quiz._id, title: quiz.title } }, "Assessment submitted", 201);
});

const getHistory = asyncHandler(async (req, res) => {
  const history = await AssessmentResult.find({ userId: req.user._id })
    .populate("quizId", "title technology")
    .sort({ completedAt: -1 })
    .limit(50);
  return sendSuccess(res, { history }, "Assessment history");
});

module.exports = {
  findQuiz,
  getHistory,
  getQuiz,
  listQuizzes,
  submitQuiz
};
