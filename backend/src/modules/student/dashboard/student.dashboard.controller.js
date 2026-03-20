const service = require("./student.dashboard.service");

exports.getStudentDashboard = async (req, res) => {
  try {
    // later replace with JWT → req.user.id
    const student_id = req.query.student_id;

    const data = await service.getStudentDashboard(student_id);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Failed to load student dashboard",
    });
  }
};
