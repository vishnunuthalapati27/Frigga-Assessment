require("dotenv").config();
const mongoose = require("mongoose");
const Career = require("../models/Career");
const { connectDatabase } = require("../config/database");
const careers = require("./careerData");

async function seedCareers() {
  await connectDatabase(process.env.MONGO_URI);
  for (const career of careers) {
    await Career.findOneAndUpdate(
      { title: career.title },
      { $set: career },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
    );
  }
}

seedCareers()
  .then(async () => {
    console.log(`Seeded ${careers.length} career paths`);
    await mongoose.disconnect();
  })
  .catch(async (error) => {
  console.error("Career seeding failed:", error);
  await mongoose.disconnect();
  process.exitCode = 1;
});
