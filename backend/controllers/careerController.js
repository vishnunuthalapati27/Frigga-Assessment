const { z } = require("zod");
const Career = require("../models/Career");
const Skill = require("../models/Skill");
const asyncHandler = require("../utils/asyncHandler");
const { analyzeSkillGap } = require("../services/skillGapService");
const { sendSuccess } = require("../utils/response");
const { parseOrThrow } = require("../utils/validation");

const targetSchema = z.object({ careerId: z.string().regex(/^[a-f\d]{24}$/i) });

const listCareers = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  if (req.query.search) filter.title = { $regex: escapeRegex(String(req.query.search).slice(0, 100)), $options: "i" };
  const careers = await Career.find(filter).sort({ title: 1 });
  return sendSuccess(res, { careers }, "Careers");
});

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const getCareer = asyncHandler(async (req, res) => {
  const career = await Career.findById(req.params.id);
  if (!career) {
    const error = new Error("Career not found");
    error.status = 404;
    throw error;
  }
  return sendSuccess(res, { career }, "Career");
});

const setTargetCareer = asyncHandler(async (req, res) => {
  const { careerId } = parseOrThrow(targetSchema, req.body);
  const career = await Career.findById(careerId);
  if (!career) {
    const error = new Error("Career not found");
    error.status = 404;
    throw error;
  }
  req.user.targetCareer = career._id;
  await req.user.save();
  return sendSuccess(res, { career }, "Target career updated");
});

const listSavedCareers = asyncHandler(async (req, res) => {
  const careers = await Career.find({ _id: { $in: req.user.savedCareers } }).sort({ title: 1 });
  return sendSuccess(res, { careers }, "Saved careers");
});

const saveCareer = asyncHandler(async (req, res) => {
  const career = await Career.findById(req.params.id);
  if (!career) {
    const error = new Error("Career not found");
    error.status = 404;
    throw error;
  }
  await req.user.updateOne({ $addToSet: { savedCareers: career._id } });
  return sendSuccess(res, { career }, "Career saved");
});

const removeSavedCareer = asyncHandler(async (req, res) => {
  await req.user.updateOne({ $pull: { savedCareers: req.params.id } });
  return sendSuccess(res, null, "Career removed from saved list");
});

const analyzeCareer = asyncHandler(async (req, res) => {
  const career = await Career.findById(req.params.id);
  if (!career) {
    const error = new Error("Career not found");
    error.status = 404;
    throw error;
  }
  const skills = await Skill.find({ userId: req.user._id });
  return sendSuccess(
    res,
    { career: { id: career._id, title: career.title }, analysis: analyzeSkillGap(career.requiredSkills, skills) },
    "Career readiness analysis"
  );
});

module.exports = {
  analyzeCareer,
  getCareer,
  listCareers,
  listSavedCareers,
  removeSavedCareer,
  saveCareer,
  setTargetCareer
};
