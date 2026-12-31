const express = require("express");
const authenticate = require("../middleware/authenticate");
const { getHistory, getQuiz, listQuizzes, submitQuiz } = require("../controllers/assessmentController");

const router = express.Router();
router.use(authenticate);
router.get("/", listQuizzes);
router.get("/history", getHistory);
router.post("/submit", submitQuiz);
router.get("/:id", getQuiz);

module.exports = router;
