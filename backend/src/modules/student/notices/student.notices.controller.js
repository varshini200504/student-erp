const service = require("./student.notices.service");

exports.getStudentNotices = async (req, res) => {
  try {
    const { student_id } = req.query;

    if (!student_id) {
      return res.status(400).json({
        success: false,
        message: "student_id is required",
      });
    }

    const data = await service.getStudentNotices(student_id);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error("Student Notices Error:", err);
    res.status(500).json({ success: false });
  }
};
