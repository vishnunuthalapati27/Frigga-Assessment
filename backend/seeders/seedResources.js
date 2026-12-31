require("dotenv").config();
const mongoose = require("mongoose");
const LearningResource = require("../models/LearningResource");
const { connectDatabase } = require("../config/database");
const resources = require("./resourceData");

async function seedResources() {
  await connectDatabase(process.env.MONGO_URI);
  for (const resource of resources) {
    await LearningResource.findOneAndUpdate(
      { url: resource.url, skill: resource.skill },
      { $set: resource },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
    );
  }
}

seedResources()
  .then(async () => {
    console.log(`Seeded ${resources.length} learning resources`);
    await mongoose.disconnect();
  })
  .catch(async (error) => {
    console.error("Learning resource seeding failed:", error.name);
    await mongoose.disconnect();
    process.exitCode = 1;
  });
