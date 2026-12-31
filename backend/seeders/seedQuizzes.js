require("dotenv").config();
const mongoose = require("mongoose");
const Quiz = require("../models/Quiz");
const { connectDatabase } = require("../config/database");
const quizzes = require("./quizData");

async function seedQuizzes() {
  await connectDatabase(process.env.MONGO_URI);
  for (const quiz of quizzes) {
    await Quiz.findOneAndUpdate(
      { title: quiz.title },
      { $set: quiz },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
    );
  }
}

seedQuizzes()
  .then(async () => {
    console.log(`Seeded ${quizzes.length} quizzes`);
    await mongoose.disconnect();
  })
  .catch(async () => {
    console.error("Quiz seeding failed. Check MongoDB configuration and database availability.");
    await mongoose.disconnect();
    process.exitCode = 1;
  });
