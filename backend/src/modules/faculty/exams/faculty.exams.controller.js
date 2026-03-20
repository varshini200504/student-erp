const service = require("./faculty.exams.service");

exports.getExams = async (req, res) => {
  try {
    const data = await service.getExams();
    res.json({ success: true, data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};

exports.createExam = async (req, res) => {
  try {
    await service.createExam(req.body);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
