const mongoose = require("mongoose");

const resourceProgressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    resourceId: { type: mongoose.Schema.Types.ObjectId, ref: "LearningResource", required: true },
    bookmarkedAt: { type: Date, default: null },
    completedAt: { type: Date, default: null }
  },
  { timestamps: true }
);

resourceProgressSchema.index({ userId: 1, resourceId: 1 }, { unique: true });

module.exports = mongoose.model("ResourceProgress", resourceProgressSchema);
