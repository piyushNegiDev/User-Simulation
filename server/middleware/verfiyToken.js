const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
  const userToken = req.cookies.token;

  if (!userToken) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(userToken, process.env.JWT_SECRET);
    req.user = decoded;
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }

  next();
}

module.exports = { verifyToken };
