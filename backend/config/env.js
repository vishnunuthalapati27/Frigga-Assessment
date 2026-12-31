const dotenv = require("dotenv");

dotenv.config();

function getEnv(name, fallback) {
  const value = process.env[name] || fallback;
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function getConfig() {
  return {
    port: Number(process.env.PORT) || 5000,
    mongoUri: process.env.MONGO_URI,
    jwtSecret: getEnv("JWT_SECRET", process.env.NODE_ENV === "test" ? "test-secret-not-for-production" : undefined),
    nodeEnv: process.env.NODE_ENV || "development",
    clientUrl: process.env.CLIENT_URL || "http://localhost:5173"
  };
}

module.exports = { getConfig };
