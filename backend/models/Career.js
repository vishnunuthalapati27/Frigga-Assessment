const mongoose = require("mongoose");

const requiredSkillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    proficiency: { type: String, required: true, enum: ["Beginner", "Intermediate", "Advanced", "Expert"] }
  },
  { _id: false }
);

const roadmapTopicSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 }
  },
  { _id: false }
);

const roadmapStageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    topics: { type: [roadmapTopicSchema], default: [] }
  },
  { _id: false }
);

const careerSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, unique: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true, index: true },
    requiredSkills: { type: [requiredSkillSchema], validate: (skills) => skills.length > 0 },
    learningTopics: { type: [String], default: [] },
    roadmapTemplate: {
      title: { type: String, trim: true, maxlength: 120 },
      description: { type: String, trim: true, maxlength: 500 },
      stages: { type: [roadmapStageSchema], default: [] }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Career", careerSchema);
