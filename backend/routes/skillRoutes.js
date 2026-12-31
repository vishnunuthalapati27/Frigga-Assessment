const express = require("express");
const authenticate = require("../middleware/authenticate");
const { createSkill, deleteSkill, getSkill, listSkills, updateSkill } = require("../controllers/skillController");

const router = express.Router();
router.use(authenticate);
router.route("/").get(listSkills).post(createSkill);
router.route("/:id").get(getSkill).put(updateSkill).delete(deleteSkill);

module.exports = router;
