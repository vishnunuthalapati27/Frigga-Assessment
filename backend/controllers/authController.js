const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { getConfig } = require("../config/env");
const { sendSuccess } = require("../utils/response");
const { emailSchema, parseOrThrow, passwordSchema } = require("../utils/validation");
const asyncHandler = require("../utils/asyncHandler");

const registerSchema = require("zod").z.object({
  name: require("zod").z.string().trim().min(2).max(80),
  email: emailSchema,
  password: passwordSchema
});
const loginSchema = require("zod").z.object({
  email: emailSchema,
  password: require("zod").z.string().min(1).max(128)
});

function cookieOptions() {
  const { nodeEnv } = getConfig();
  return {
    httpOnly: true,
    secure: nodeEnv === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000
  };
}

function issueToken(userId) {
  const { jwtSecret } = getConfig();
  return jwt.sign({ sub: userId.toString() }, jwtSecret, { expiresIn: "7d" });
}

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = parseOrThrow(registerSchema, req.body);
  const existingUser = await User.exists({ email });
  if (existingUser) {
    const error = new Error("An account with this email already exists");
    error.status = 409;
    throw error;
  }
  const user = await User.create({
    name,
    email,
    password: await bcrypt.hash(password, 12)
  });
  res.cookie("skillbridge_token", issueToken(user._id), cookieOptions());
  return sendSuccess(res, { user }, "Account created", 201);
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = parseOrThrow(loginSchema, req.body);
  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    const error = new Error("Email or password is incorrect");
    error.status = 401;
    throw error;
  }
  user.password = undefined;
  res.cookie("skillbridge_token", issueToken(user._id), cookieOptions());
  return sendSuccess(res, { user }, "Signed in");
});

function logout(_req, res) {
  const options = cookieOptions();
  delete options.maxAge;
  res.clearCookie("skillbridge_token", options);
  return sendSuccess(res, null, "Signed out");
}

const currentUser = asyncHandler(async (req, res) => sendSuccess(res, { user: req.user }, "Current user"));

module.exports = { cookieOptions, currentUser, issueToken, login, logout, register };
