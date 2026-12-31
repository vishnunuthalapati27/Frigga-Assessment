const express = require("express");
const authenticate = require("../middleware/authenticate");
const { createGoal, deleteGoal, getGoal, listGoals, updateGoal } = require("../controllers/goalController");

const router = express.Router();
router.use(authenticate);
router.route("/").get(listGoals).post(createGoal);
router.route("/:id").get(getGoal).put(updateGoal).delete(deleteGoal);

module.exports = router;
