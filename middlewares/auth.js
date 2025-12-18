module.exports = function basicAuth(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    console.log("❌ Access denied. No Authorization header provided.");
    return res
      .status(401)
      .send("Access denied. No Authorization header provided.");
  }

  next();
};
