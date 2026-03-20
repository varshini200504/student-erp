const service = require("./student.attendance.service");

exports.getAttendance = async (req, res) => {
  try {
    const { student_id } = req.query;
    const data = await service.getAttendance(student_id);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
