const service = require("./reports.service");

exports.studentReport = async (req, res) => {
  try {
    const data = await service.studentReport();
    res.json({ success: true, data });
  } catch (err) {
    console.error("STUDENT REPORT ERROR:", err);
    res.status(500).json({ success: false });
  }
};

exports.attendanceReport = async (req, res) => {
  try {
    const data = await service.attendanceReport();
    res.json({ success: true, data });
  } catch (err) {
    console.error("ATTENDANCE REPORT ERROR:", err);
    res.status(500).json({ success: false });
  }
};

exports.feesReport = async (req, res) => {
  try {
    const data = await service.feesReport();
    res.json({ success: true, data });
  } catch (err) {
    console.error("FEES REPORT ERROR:", err);
    res.status(500).json({ success: false });
  }
};
