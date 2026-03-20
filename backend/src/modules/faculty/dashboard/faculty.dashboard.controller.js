const service = require("./faculty.dashboard.service");

exports.getDashboard = async (req, res) => {
  try {
    const data = await service.getDashboard(req.facultyId);
    res.json({ success: true, data });
  } catch (err) {
    console.error("FACULTY DASHBOARD ERROR:", err.message);
    res.status(500).json({
      success: false,
      message: "Faculty dashboard failed",
    });
  }
};
