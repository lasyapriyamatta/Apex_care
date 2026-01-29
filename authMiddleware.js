const jwt = require("jsonwebtoken");

exports.verifyRole = (roles) => {
  return (req, res, next) => {
    const token = req.headers.authorization;
    if (!token) return res.status(401).json({ message: "Access denied" });

    try {
      const decoded = jwt.verify(token, "SECRET_KEY");
      if (!roles.includes(decoded.role)) {
        return res.status(403).json({ message: "Unauthorized role" });
      }
      req.user = decoded;
      next();
    } catch {
      res.status(400).json({ message: "Invalid token" });
    }
  };
};
