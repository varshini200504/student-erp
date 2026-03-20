const service = require("./subject.service");

exports.getAllSubjects = async (req, res) => {
  try {
    const subjects = await service.getAllSubjects();
    res.json({ success: true, data: subjects });
  } catch {
    res.status(500).json({ success: false });
  }
};

exports.createSubject = async (req, res) => {
  try {
    await service.createSubject(req.body);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteSubject = async (req, res) => {
  try {
    await service.deleteSubject(req.body);
    res.json({ success: true });
  } catch {
    res.status(500).json({ success: false });
  }
};
