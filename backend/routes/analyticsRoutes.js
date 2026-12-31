const express = require("express");
const authenticate = require("../middleware/authenticate");
const { getDashboard, getProgress } = require("../controllers/analyticsController");

const router = express.Router();
router.use(authenticate);
router.get("/dashboard", getDashboard);
router.get("/progress", getProgress);

module.exports = router;
