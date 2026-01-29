const express = require("express");
const router = express.Router();
const { getAllAppointments } = require("../controllers/adminController");
const { verifyRole } = require("../middleware/authMiddleware");

router.get("/appointments", verifyRole(["admin"]), getAllAppointments);

module.exports = router;
