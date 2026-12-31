const express = require("express");
const authenticate = require("../middleware/authenticate");
const {
  createRoadmap,
  deleteRoadmap,
  getRecommendedRoadmap,
  getRoadmap,
  listRoadmaps,
  updateRoadmap,
  useRecommendedRoadmap
} = require("../controllers/roadmapController");

const router = express.Router();
router.use(authenticate);
router.route("/recommended").get(getRecommendedRoadmap).post(useRecommendedRoadmap);
router.route("/").get(listRoadmaps).post(createRoadmap);
router.route("/:id").get(getRoadmap).put(updateRoadmap).delete(deleteRoadmap);

module.exports = router;
