const express = require("express");
const authenticate = require("../middleware/authenticate");
const {
  analyzeCareer,
  getCareer,
  listCareers,
  listSavedCareers,
  removeSavedCareer,
  saveCareer,
  setTargetCareer
} = require("../controllers/careerController");

const router = express.Router();
router.get("/", listCareers);
router.get("/saved", authenticate, listSavedCareers);
router.put("/target", authenticate, setTargetCareer);
router.post("/:id/save", authenticate, saveCareer);
router.delete("/:id/save", authenticate, removeSavedCareer);
router.post("/:id/analyze", authenticate, analyzeCareer);
router.get("/:id", getCareer);

module.exports = router;
