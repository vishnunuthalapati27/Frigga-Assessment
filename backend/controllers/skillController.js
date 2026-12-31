const { z } = require("zod");
const Skill = require("../models/Skill");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/response");
const { parseOrThrow } = require("../utils/validation");

const skillSchema = z.object({
  name: z.string().trim().min(1).max(60),
  category: z.enum([
    "Programming Languages",
    "Frontend Development",
    "Backend Development",
    "Databases",
    "Frameworks and Libraries",
    "Tools and Others"
  ]),
  proficiency: z.enum(["Beginner", "Intermediate", "Advanced", "Expert"]),
  description: z.string().trim().max(500).optional().default("")
});

const listSkills = asyncHandler(async (req, res) => {
  const filter = { userId: req.user._id };
  if (req.query.category) filter.category = req.query.category;
  if (req.query.proficiency) filter.proficiency = req.query.proficiency;
  if (req.query.search) filter.name = { $regex: escapeRegex(String(req.query.search).slice(0, 60)), $options: "i" };
  const skills = await Skill.find(filter).sort({ name: 1 });
  return sendSuccess(res, { skills }, "Skills");
});

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const createSkill = asyncHandler(async (req, res) => {
  const input = parseOrThrow(skillSchema, req.body);
  const skill = await Skill.create({
    ...input,
    userId: req.user._id,
    normalizedName: input.name.toLocaleLowerCase()
  });
  return sendSuccess(res, { skill }, "Skill added", 201);
});

const getSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findOne({ _id: req.params.id, userId: req.user._id });
  if (!skill) {
    const error = new Error("Skill not found");
    error.status = 404;
    throw error;
  }
  return sendSuccess(res, { skill }, "Skill");
});

const updateSkill = asyncHandler(async (req, res) => {
  const input = parseOrThrow(skillSchema, req.body);
  const skill = await Skill.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { ...input, normalizedName: input.name.toLocaleLowerCase() },
    { new: true, runValidators: true }
  );
  if (!skill) {
    const error = new Error("Skill not found");
    error.status = 404;
    throw error;
  }
  return sendSuccess(res, { skill }, "Skill updated");
});

const deleteSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!skill) {
    const error = new Error("Skill not found");
    error.status = 404;
    throw error;
  }
  return sendSuccess(res, null, "Skill deleted");
});

module.exports = { createSkill, deleteSkill, getSkill, listSkills, updateSkill };
