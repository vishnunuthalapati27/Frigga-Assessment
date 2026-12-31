const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema(
  {
    questionId: { type: mongoose.Schema.Types.ObjectId, required: true },
    selectedAnswer: { type: Number, required: true },
    correctAnswer: { type: Number, required: true },
    isCorrect: { type: Boolean, required: true },
    explanation: { type: String, default: "" }
  },
  { _id: false }
);

const assessmentResultSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  quizId: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz", required: true },
  score: { type: Number, required: true, min: 0, max: 100 },
  totalQuestions: { type: Number, required: true, min: 1 },
  answers: { type: [answerSchema], required: true },
  completedAt: { type: Date, default: Date.now }
});

assessmentResultSchema.index({ userId: 1, completedAt: -1 });

module.exports = mongoose.model("AssessmentResult", assessmentResultSchema);
