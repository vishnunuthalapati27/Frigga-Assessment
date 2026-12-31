const jwt = require("jsonwebtoken");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const { getConfig } = require("../config/env");

const authenticate = asyncHandler(async (req, _res, next) => {
  const token = req.cookies?.skillbridge_token;
  if (!token) {
    const error = new Error("Authentication required");
    error.status = 401;
    throw error;
  }

  let payload;
  try {
    payload = jwt.verify(token, getConfig().jwtSecret);
  } catch {
    const error = new Error("Invalid or expired authentication");
    error.status = 401;
    throw error;
  }

  const user = await User.findById(payload.sub);
  if (!user) {
    const error = new Error("Authentication required");
    error.status = 401;
    throw error;
  }

  req.user = user;
  next();
});

module.exports = authenticate;
