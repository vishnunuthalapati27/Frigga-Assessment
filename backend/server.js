const { createApp } = require("./app");
const { connectDatabase } = require("./config/database");
const { getConfig } = require("./config/env");

async function startServer() {
  const config = getConfig();
  await connectDatabase(config.mongoUri);
  const app = createApp({ clientUrl: config.clientUrl });
  return app.listen(config.port, () => {
    console.log(`SkillBridge API listening on port ${config.port}`);
  });
}

if (require.main === module) {
  startServer().catch(() => {
    console.error("Unable to start SkillBridge API. Check MongoDB configuration and database availability.");
    process.exitCode = 1;
  });
}

module.exports = { startServer };
