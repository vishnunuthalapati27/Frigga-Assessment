const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    prompt: { type: String, required: true, trim: true },
    options: { type: [String], required: true, validate: (options) => options.length >= 2 },
    correctAnswer: { type: Number, required: true, min: 0 },
    explanation: { type: String, trim: true, default: "" }
  },
  { _id: true }
);

const quizSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, unique: true },
    technology: { type: String, required: true, trim: true, index: true },
    description: { type: String, required: true, trim: true },
    careerTitles: { type: [String], default: [], index: true },
    skills: { type: [String], default: [] },
    topics: { type: [String], default: [] },
    questions: {
      type: [questionSchema],
      validate: [
        (questions) => questions.length >= 5 && questions.length <= 10,
        "Quizzes must contain between 5 and 10 questions"
      ]
    }
  },
  { timestamps: true }
);

quizSchema.path("questions").validate(function validateAnswerOptions(questions) {
  return questions.every((question) => question.correctAnswer < question.options.length);
}, "Each correct answer must refer to an existing option");

module.exports = mongoose.model("Quiz", quizSchema);
