const bcrypt = require("bcryptjs");
const { z } = require("zod");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/response");
const { emailSchema, parseOrThrow, passwordSchema } = require("../utils/validation");

const profileSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: emailSchema
});

const updateProfile = asyncHandler(async (req, res) => {
  const profile = parseOrThrow(profileSchema, req.body);
  const duplicate = await User.exists({ email: profile.email, _id: { $ne: req.user._id } });
  if (duplicate) {
    const error = new Error("An account with this email already exists");
    error.status = 409;
    throw error;
  }
  req.user.name = profile.name;
  req.user.email = profile.email;
  await req.user.save();
  return sendSuccess(res, { user: req.user }, "Profile updated");
});

const changePassword = asyncHandler(async (req, res) => {
  const schema = z.object({
    currentPassword: z.string().min(1).max(128),
    newPassword: passwordSchema
  });
  const { currentPassword, newPassword } = parseOrThrow(schema, req.body);
  const user = await User.findById(req.user._id).select("+password");
  if (!(await bcrypt.compare(currentPassword, user.password))) {
    const error = new Error("Current password is incorrect");
    error.status = 400;
    throw error;
  }
  user.password = await bcrypt.hash(newPassword, 12);
  await user.save();
  return sendSuccess(res, null, "Password changed");
});

module.exports = { changePassword, updateProfile };
