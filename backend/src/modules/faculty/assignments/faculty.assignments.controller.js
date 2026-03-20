const service = require("./faculty.assignments.service");

exports.getAssignments = async (req, res) => {
  const data = await service.getAssignments();
  res.json(data);
};

exports.createAssignment = async (req, res) => {
  await service.createAssignment(req.body);
  res.json({ success: true });
};

