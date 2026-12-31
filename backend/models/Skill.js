const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true, minlength: 1, maxlength: 60 },
    normalizedName: { type: String, required: true, lowercase: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Programming Languages",
        "Frontend Development",
        "Backend Development",
        "Databases",
        "Frameworks and Libraries",
        "Tools and Others"
      ]
    },
    proficiency: { type: String, required: true, enum: ["Beginner", "Intermediate", "Advanced", "Expert"] },
    description: { type: String, trim: true, maxlength: 500, default: "" }
  },
  { timestamps: true }
);

skillSchema.index({ userId: 1, normalizedName: 1 }, { unique: true });

module.exports = mongoose.model("Skill", skillSchema);
