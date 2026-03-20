const service = require("./student.assignments.service");

exports.getAssignments = async (req, res) => {
  try {
    const { student_id } = req.query;

    if (!student_id) {
      return res.status(400).json({
        success: false,
        message: "student_id is required",
      });
    }

    const data = await service.getAssignments(student_id);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error("Student Assignments Error:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
