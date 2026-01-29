const db = require("../config/db");

exports.bookAppointment = (req, res) => {
  const { doctor_id, date } = req.body;
  const patient_id = req.user.id;

  db.query(
    "INSERT INTO appointments (patient_id, doctor_id, date, status) VALUES (?, ?, ?, 'pending')",
    [patient_id, doctor_id, date],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Appointment booked successfully" });
    }
  );
};
