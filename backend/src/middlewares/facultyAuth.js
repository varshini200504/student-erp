module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  // TEMP: must match teachers.id = 2
  req.facultyId = 2;

  next();
};
