const express = require("express");
const router = express.Router();
const { bookAppointment } = require("../controllers/appointmentController");
const { verifyRole } = require("../middleware/authMiddleware");

router.post("/book", verifyRole(["patient"]), bookAppointment);

module.exports = router;
