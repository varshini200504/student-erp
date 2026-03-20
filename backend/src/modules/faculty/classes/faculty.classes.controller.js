const service = require("./faculty.classes.service");

exports.getFacultyClasses = async (req, res) => {
  try {
    const data = await service.getFacultyClasses(req.facultyId);
    res.json({ success: true, data });
  } catch (err) {
    console.error("FACULTY CLASSES ERROR:", err.message);
    res.status(500).json({
      success: false,
      message: "Failed to load faculty classes",
    });
  }
};
