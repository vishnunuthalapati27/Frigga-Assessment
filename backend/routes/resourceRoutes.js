const express = require("express");
const authenticate = require("../middleware/authenticate");
const { listResources, updateResourceProgress } = require("../controllers/resourceController");

const router = express.Router();
router.use(authenticate);
router.get("/", listResources);
router.patch("/:id/progress", updateResourceProgress);

module.exports = router;
