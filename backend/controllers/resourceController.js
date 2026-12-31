const { z } = require("zod");
const Career = require("../models/Career");
const LearningResource = require("../models/LearningResource");
const ResourceProgress = require("../models/ResourceProgress");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/response");
const { parseOrThrow } = require("../utils/validation");

const progressSchema = z.object({
  bookmarked: z.boolean().optional(),
  completed: z.boolean().optional()
}).refine((value) => value.bookmarked !== undefined || value.completed !== undefined, {
  message: "Set bookmarked, completed, or both"
});

function resourceWithProgress(resource, progress) {
  const value = resource.toObject();
  value.progress = {
    bookmarked: Boolean(progress?.bookmarkedAt),
    completed: Boolean(progress?.completedAt),
    bookmarkedAt: progress?.bookmarkedAt || null,
    completedAt: progress?.completedAt || null
  };
  return value;
}

const listResources = asyncHandler(async (req, res) => {
  const career = req.user.targetCareer ? await Career.findById(req.user.targetCareer) : null;
  const progress = await ResourceProgress.find({
    userId: req.user._id,
    $or: [{ bookmarkedAt: { $ne: null } }, { completedAt: { $ne: null } }]
  });
  const trackedIds = progress.map((item) => item.resourceId);
  const careerFilter = career ? { careerTitles: career.title } : { _id: { $in: [] } };
  const resources = await LearningResource.find({
    $or: [careerFilter, { _id: { $in: trackedIds } }]
  }).sort({ skill: 1, title: 1 });
  const progressByResource = new Map(progress.map((item) => [item.resourceId.toString(), item]));
  return sendSuccess(res, {
    career: career ? { _id: career._id, title: career.title } : null,
    resources: resources.map((resource) => resourceWithProgress(
      resource,
      progressByResource.get(resource._id.toString())
    ))
  }, "Learning resources");
});

const updateResourceProgress = asyncHandler(async (req, res) => {
  const { bookmarked, completed } = parseOrThrow(progressSchema, req.body);
  if (!/^[a-f\d]{24}$/i.test(req.params.id)) {
    const error = new Error("Invalid learning resource");
    error.status = 400;
    throw error;
  }
  const resource = await LearningResource.findById(req.params.id);
  if (!resource) {
    const error = new Error("Learning resource not found");
    error.status = 404;
    throw error;
  }

  const updates = {};
  if (bookmarked !== undefined) updates.bookmarkedAt = bookmarked ? new Date() : null;
  if (completed !== undefined) updates.completedAt = completed ? new Date() : null;
  const identity = { userId: req.user._id, resourceId: resource._id };
  let progress;
  try {
    progress = await ResourceProgress.findOneAndUpdate(
      identity,
      { $set: updates },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
    );
  } catch (error) {
    if (error.code !== 11000) throw error;
    progress = await ResourceProgress.findOneAndUpdate(
      identity,
      { $set: updates },
      { new: true, runValidators: true }
    );
    if (!progress) throw error;
  }
  return sendSuccess(res, {
    resource: resourceWithProgress(resource, progress)
  }, "Learning resource progress updated");
});

module.exports = { listResources, progressSchema, resourceWithProgress, updateResourceProgress };
