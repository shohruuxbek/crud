const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        message: "Token not found",
      });
    }

    // "Bearer TOKEN" bo‘lishi kerak
    const [bearer, access_token] = token.split(" ");

    if (bearer !== "Bearer" || !access_token) {
      return res.status(401).json({
        message: "Bearer not found or invalid token",
      });
    }

    const decode = jwt.verify(access_token, process.env.SECRET_KEY);
    req.user = decode;

    if (req.user.role !== "superadmin") {
      return res.status(403).json({
        message: "You are not superadmin",
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};
