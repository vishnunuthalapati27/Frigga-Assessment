const mongoose = require("mongoose");

const learningResourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    description: { type: String, required: true, trim: true, maxlength: 500 },
    provider: { type: String, required: true, trim: true, maxlength: 100 },
    skill: { type: String, required: true, trim: true, maxlength: 100, index: true },
    careerTitles: { type: [String], required: true, index: true },
    url: { type: String, required: true, trim: true, match: /^https:\/\/.+/, index: true },
    type: { type: String, required: true, enum: ["Documentation", "Video", "Course", "Tutorial", "Practice"] },
    difficulty: { type: String, required: true, enum: ["Beginner", "Intermediate", "Advanced"] },
    pricing: { type: String, required: true, enum: ["Free", "Paid"] }
  },
  { timestamps: true }
);

learningResourceSchema.index({ careerTitles: 1, skill: 1 });
learningResourceSchema.index({ url: 1, skill: 1 }, { unique: true });

module.exports = mongoose.model("LearningResource", learningResourceSchema);
