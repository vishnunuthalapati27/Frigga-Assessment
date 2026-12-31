const express = require("express");
const authenticate = require("../middleware/authenticate");
const {
  createRoadmap,
  deleteRoadmap,
  getRoadmap,
  listRoadmaps,
  updateRoadmap
} = require("../controllers/roadmapController");

const router = express.Router();
router.use(authenticate);
router.route("/").get(listRoadmaps).post(createRoadmap);
router.route("/:id").get(getRoadmap).put(updateRoadmap).delete(deleteRoadmap);

module.exports = router;
