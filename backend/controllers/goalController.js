const { z } = require("zod");
const Goal = require("../models/Goal");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/response");
const { parseOrThrow } = require("../utils/validation");

const dateSchema = z.union([
  z.string().date(),
  z.string().datetime({ offset: true })
]).refine((value) => {
  const datePart = value.slice(0, 10);
  const parsedDate = new Date(`${datePart}T00:00:00.000Z`);
  return !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === datePart;
}, "Enter a valid date");

const goalSchema = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(500).optional().default(""),
  targetDate: dateSchema,
  status: z.enum(["Pending", "In Progress", "Completed"]).optional().default("Pending"),
  progress: z.number().int().min(0).max(100).optional().default(0)
}).superRefine((goal, context) => {
  if (goal.status === "Completed" && goal.progress !== 100) {
    context.addIssue({ code: "custom", path: ["progress"], message: "Completed goals must have 100% progress" });
  }
  if (goal.progress === 100 && goal.status !== "Completed") {
    context.addIssue({ code: "custom", path: ["status"], message: "Goals at 100% progress must be completed" });
  }
});

const listGoals = asyncHandler(async (req, res) => {
  const goals = await Goal.find({ userId: req.user._id }).sort({ targetDate: 1 });
  return sendSuccess(res, { goals }, "Goals");
});

const createGoal = asyncHandler(async (req, res) => {
  const input = parseOrThrow(goalSchema, req.body);
  const goal = await Goal.create({ ...input, targetDate: new Date(input.targetDate), userId: req.user._id });
  return sendSuccess(res, { goal }, "Goal created", 201);
});

const getGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.findOne({ _id: req.params.id, userId: req.user._id });
  if (!goal) {
    const error = new Error("Goal not found");
    error.status = 404;
    throw error;
  }
  return sendSuccess(res, { goal }, "Goal");
});

const updateGoal = asyncHandler(async (req, res) => {
  const input = parseOrThrow(goalSchema, req.body);
  const goal = await Goal.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { ...input, targetDate: new Date(input.targetDate) },
    { new: true, runValidators: true }
  );
  if (!goal) {
    const error = new Error("Goal not found");
    error.status = 404;
    throw error;
  }
  return sendSuccess(res, { goal }, "Goal updated");
});

const deleteGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!goal) {
    const error = new Error("Goal not found");
    error.status = 404;
    throw error;
  }
  return sendSuccess(res, null, "Goal deleted");
});

module.exports = { createGoal, deleteGoal, getGoal, goalSchema, listGoals, updateGoal };
