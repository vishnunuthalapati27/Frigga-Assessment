const { z } = require("zod");
const Roadmap = require("../models/Roadmap");
const Career = require("../models/Career");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/response");
const { parseOrThrow } = require("../utils/validation");

const roadmapSchema = z.object({
  title: z.string().trim().min(1).max(120),
  targetCareer: z.string().trim().max(100).optional().default(""),
  description: z.string().trim().max(500).optional().default(""),
  status: z.enum(["active", "completed", "paused"]).optional(),
  stages: z.array(z.object({
    title: z.string().trim().min(1).max(120),
    topics: z.array(z.object({
      title: z.string().trim().min(1).max(160),
      completed: z.boolean().optional().default(false)
    })).default([])
  })).max(30).optional().default([])
});

function roadmapWithProgress(roadmap) {
  const value = roadmap.toObject();
  const topics = value.stages.flatMap((stage) => stage.topics);
  const completed = topics.filter((topic) => topic.completed).length;
  value.progress = topics.length ? Math.round((completed / topics.length) * 100) : 0;
  value.currentStage = value.stages.find((stage) => stage.topics.some((topic) => !topic.completed))?.title || null;
  return value;
}

const listRoadmaps = asyncHandler(async (req, res) => {
  const roadmaps = await Roadmap.find({ userId: req.user._id }).sort({ updatedAt: -1 });
  return sendSuccess(res, { roadmaps: roadmaps.map(roadmapWithProgress) }, "Roadmaps");
});

const createRoadmap = asyncHandler(async (req, res) => {
  const input = parseOrThrow(roadmapSchema, req.body);
  const roadmap = await Roadmap.create({ ...input, userId: req.user._id });
  return sendSuccess(res, { roadmap: roadmapWithProgress(roadmap) }, "Roadmap created", 201);
});

const getRecommendedRoadmap = asyncHandler(async (req, res) => {
  const career = req.user.targetCareer
    ? await Career.findById(req.user.targetCareer)
    : null;
  if (!career?.roadmapTemplate?.stages?.length) {
    const error = new Error("Choose a target career with a learning roadmap first");
    error.status = 400;
    throw error;
  }
  const activeRoadmap = await Roadmap.findOne({
    userId: req.user._id,
    targetCareer: career.title,
    status: "active"
  }).sort({ createdAt: 1 });
  return sendSuccess(res, {
    career: { _id: career._id, title: career.title },
    template: career.roadmapTemplate,
    activeRoadmap: activeRoadmap ? roadmapWithProgress(activeRoadmap) : null
  }, "Recommended roadmap");
});

const useRecommendedRoadmap = asyncHandler(async (req, res) => {
  const career = req.user.targetCareer
    ? await Career.findById(req.user.targetCareer)
    : null;
  if (!career?.roadmapTemplate?.stages?.length) {
    const error = new Error("Choose a target career with a learning roadmap first");
    error.status = 400;
    throw error;
  }
  const existing = await Roadmap.findOne({
    userId: req.user._id,
    targetCareer: career.title,
    status: "active"
  }).sort({ createdAt: 1 });
  if (existing) {
    return sendSuccess(res, { roadmap: roadmapWithProgress(existing), created: false }, "Active roadmap already exists");
  }

  const { title, description, stages } = career.roadmapTemplate;
  let roadmap;
  let created = true;
  try {
    roadmap = await Roadmap.findOneAndUpdate(
      { userId: req.user._id, templateCareerId: career._id },
      {
        $setOnInsert: {
          userId: req.user._id,
          templateCareerId: career._id,
          title,
          targetCareer: career.title,
          description,
          stages,
          status: "active"
        }
      },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
    );
  } catch (error) {
    if (error.code !== 11000) throw error;
    roadmap = await Roadmap.findOne({ userId: req.user._id, templateCareerId: career._id });
    if (!roadmap) throw error;
    created = false;
  }
  return sendSuccess(
    res,
    { roadmap: roadmapWithProgress(roadmap), created },
    created ? "Career roadmap created" : "Active roadmap already exists",
    created ? 201 : 200
  );
});

async function findOwnedRoadmap(userId, roadmapId) {
  const roadmap = await Roadmap.findOne({ _id: roadmapId, userId });
  if (!roadmap) {
    const error = new Error("Roadmap not found");
    error.status = 404;
    throw error;
  }
  return roadmap;
}

const getRoadmap = asyncHandler(async (req, res) => {
  const roadmap = await findOwnedRoadmap(req.user._id, req.params.id);
  return sendSuccess(res, { roadmap: roadmapWithProgress(roadmap) }, "Roadmap");
});

const updateRoadmap = asyncHandler(async (req, res) => {
  const input = parseOrThrow(roadmapSchema, req.body);
  const roadmap = await Roadmap.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    input,
    { new: true, runValidators: true }
  );
  if (!roadmap) {
    const error = new Error("Roadmap not found");
    error.status = 404;
    throw error;
  }
  return sendSuccess(res, { roadmap: roadmapWithProgress(roadmap) }, "Roadmap updated");
});

const deleteRoadmap = asyncHandler(async (req, res) => {
  const roadmap = await Roadmap.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!roadmap) {
    const error = new Error("Roadmap not found");
    error.status = 404;
    throw error;
  }
  return sendSuccess(res, null, "Roadmap deleted");
});

module.exports = {
  createRoadmap,
  deleteRoadmap,
  getRecommendedRoadmap,
  getRoadmap,
  listRoadmaps,
  roadmapWithProgress,
  updateRoadmap,
  useRecommendedRoadmap
};
