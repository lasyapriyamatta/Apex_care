const express = require("express");
const router = express.Router();
const { getDoctors } = require("../controllers/doctorController");
const { verifyRole } = require("../middleware/authMiddleware");

router.get("/", verifyRole(["patient"]), getDoctors);

module.exports = router;
