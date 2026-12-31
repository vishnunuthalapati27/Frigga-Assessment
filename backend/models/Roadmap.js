const mongoose = require("mongoose");

const topicSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    completed: { type: Boolean, default: false },
    completedAt: { type: Date, default: null }
  },
  { _id: true }
);

const stageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    topics: { type: [topicSchema], default: [] }
  },
  { _id: true }
);

const roadmapSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    targetCareer: { type: String, trim: true, maxlength: 100, default: "" },
    description: { type: String, trim: true, maxlength: 500, default: "" },
    stages: { type: [stageSchema], default: [] },
    status: { type: String, enum: ["active", "completed", "paused"], default: "active" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Roadmap", roadmapSchema);
