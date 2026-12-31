const { z } = require("zod");
const Roadmap = require("../models/Roadmap");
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
  getRoadmap,
  listRoadmaps,
  roadmapWithProgress,
  updateRoadmap
};
