const service = require("./faculty.attendance.service");

exports.getStudentsForAttendance = async (req, res) => {
  const facultyId = req.facultyId;

  const data = await service.getStudents(facultyId);
  res.json({ success: true, data });
};

exports.markAttendance = async (req, res) => {
  await service.markAttendance(req.body.attendance);
  res.json({ success: true, message: "Attendance saved" });
};
