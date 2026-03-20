const service = require("./exam.service");

exports.getAllExams = async (req, res) => {
  const exams = await service.getAllExams();
  res.json({ success: true, data: exams });
};

exports.createExam = async (req, res) => {
  await service.createExam(req.body);
  res.json({ success: true });
};

exports.deleteExam = async (req, res) => {
  const { id } = req.body;
  await service.deleteExam(id);
  res.json({ success: true });
};
