const service = require("./teacher.service");

exports.getAllTeachers = async (req, res) => {
  try {
    const teachers = await service.getAllTeachers();
    res.json({ success: true, data: teachers });
  } catch {
    res.status(500).json({ success: false });
  }
};

exports.createTeacher = async (req, res) => {
  try {
    await service.createTeacher(req.body);
    res.json({ success: true });
  } catch {
    res.status(500).json({ success: false });
  }
};

exports.deleteTeacher = async (req, res) => {
  try {
    const { employee_id } = req.body;
    await service.deleteTeacher(employee_id);
    res.json({ success: true });
  } catch {
    res.status(500).json({ success: false });
  }
};
