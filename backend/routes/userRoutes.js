const express = require("express");
const authenticate = require("../middleware/authenticate");
const { changePassword, updateProfile } = require("../controllers/userController");
const { sendSuccess } = require("../utils/response");

const router = express.Router();

router.use(authenticate);
router.get("/profile", (req, res) => sendSuccess(res, { user: req.user }, "Profile"));
router.put("/profile", updateProfile);
router.put("/change-password", changePassword);

module.exports = router;
