module.exports = function checkArticleAccess(req, res, next) {
  const role = req.headers["x-role"]; // например: admin или user

  if (role !== "admin") {
    return res
      .status(403)
      .send("Forbidden. You do not have permission for this article.");
  }

  next();
};
