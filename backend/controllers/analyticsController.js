const AssessmentResult = require("../models/AssessmentResult");
const Career = require("../models/Career");
const Goal = require("../models/Goal");
const mongoose = require("mongoose");
const Roadmap = require("../models/Roadmap");
const Skill = require("../models/Skill");
const asyncHandler = require("../utils/asyncHandler");
const { analyzeSkillGap } = require("../services/skillGapService");
const { roadmapWithProgress } = require("./roadmapController");
const { sendSuccess } = require("../utils/response");

function startOfToday(now = new Date()) {
  const today = new Date(now);
  today.setUTCHours(0, 0, 0, 0);
  return today;
}

function isGoalOverdue(targetDate, now = new Date()) {
  return new Date(targetDate) < startOfToday(now);
}

async function loadAnalytics(userId) {
  const [skills, roadmaps, goals, assessments, assessmentStats] = await Promise.all([
    Skill.find({ userId }).sort({ updatedAt: -1 }),
    Roadmap.find({ userId }).sort({ updatedAt: -1 }),
    Goal.find({ userId }).sort({ targetDate: 1 }),
    AssessmentResult.find({ userId }).populate("quizId", "title technology").sort({ completedAt: -1 }).limit(50),
    AssessmentResult.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      { $group: { _id: null, count: { $sum: 1 }, average: { $avg: "$score" } } }
    ])
  ]);
  const targetCareerId = (await require("../models/User").findById(userId).select("targetCareer")).targetCareer;
  const targetCareer = targetCareerId ? await Career.findById(targetCareerId) : null;
  const proficiencyDistribution = ["Beginner", "Intermediate", "Advanced", "Expert"].reduce((distribution, level) => {
    distribution[level] = skills.filter((skill) => skill.proficiency === level).length;
    return distribution;
  }, {});
  const completedAssessments = assessmentStats[0]?.count || 0;
  const averageAssessmentScore = Math.round(assessmentStats[0]?.average || 0);
  const activities = [
    ...skills.map((item) => ({ type: "skill", title: `Updated skill: ${item.name}`, at: item.updatedAt })),
    ...roadmaps.map((item) => ({ type: "roadmap", title: `Updated roadmap: ${item.title}`, at: item.updatedAt })),
    ...goals.map((item) => ({ type: "goal", title: `Updated goal: ${item.title}`, at: item.updatedAt })),
    ...assessments.map((item) => ({ type: "assessment", title: `Completed ${item.quizId?.title || "assessment"}`, at: item.completedAt }))
  ].sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 10);

  return {
    totalSkills: skills.length,
    advancedSkills: skills.filter((skill) => ["Advanced", "Expert"].includes(skill.proficiency)).length,
    proficiencyDistribution,
    activeRoadmaps: roadmaps.filter((roadmap) => roadmap.status === "active").length,
    completedRoadmaps: roadmaps.filter((roadmap) => roadmap.status === "completed").length,
    completedGoals: goals.filter((goal) => goal.status === "Completed").length,
    upcomingGoals: goals.filter((goal) => goal.status !== "Completed" && !isGoalOverdue(goal.targetDate)).slice(0, 5),
    overdueGoals: goals.filter((goal) => goal.status !== "Completed" && isGoalOverdue(goal.targetDate)),
    averageAssessmentScore,
    assessmentCount: completedAssessments,
    recentAssessments: assessments.slice(0, 5),
    targetCareer: targetCareer ? { _id: targetCareer._id, title: targetCareer.title } : null,
    careerAnalysis: targetCareer ? analyzeSkillGap(targetCareer.requiredSkills, skills) : null,
    currentRoadmap: roadmaps.find((roadmap) => roadmap.status === "active")
      ? roadmapWithProgress(roadmaps.find((roadmap) => roadmap.status === "active"))
      : null,
    recentActivity: activities
  };
}

const getDashboard = asyncHandler(async (req, res) => {
  const analytics = await loadAnalytics(req.user._id);
  return sendSuccess(res, { dashboard: analytics }, "Dashboard analytics");
});

const getProgress = asyncHandler(async (req, res) => {
  const analytics = await loadAnalytics(req.user._id);
  return sendSuccess(res, {
    progress: {
      totalSkills: analytics.totalSkills,
      proficiencyDistribution: analytics.proficiencyDistribution,
      completedRoadmaps: analytics.completedRoadmaps,
      activeRoadmaps: analytics.activeRoadmaps,
      completedGoals: analytics.completedGoals,
      averageAssessmentScore: analytics.averageAssessmentScore,
      assessmentCount: analytics.assessmentCount,
      careerReadiness: analytics.careerAnalysis?.readiness ?? 0,
      recentActivity: analytics.recentActivity
    }
  }, "Progress analytics");
});

module.exports = { getDashboard, getProgress, isGoalOverdue, loadAnalytics };
