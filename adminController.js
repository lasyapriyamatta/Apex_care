const db = require("../config/db");

exports.getAppointments = (req, res) => {
  db.query(
    "SELECT * FROM appointments",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};
