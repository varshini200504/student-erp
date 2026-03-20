const service = require("./attendance.service");

exports.getStudentsByClass = async (req, res) => {
  const { class_id } = req.query;
  const students = await service.getStudentsByClass(class_id);
  res.json({ success: true, data: students });
};

exports.markAttendance = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body); // 👈 ADD THIS
    await service.markAttendance(req.body);
    res.json({ success: true });
  } catch (err) {
    console.error("ATTENDANCE ERROR:", err); // 👈 ADD THIS
    res.status(500).json({ success: false, message: "DB error" });
  }
};
