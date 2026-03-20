const service = require("./fees.service");

exports.createFeeStructure = async (req, res) => {
  await service.createFeeStructure(req.body);
  res.json({ success: true });
};

exports.getFeeStructure = async (req, res) => {
  const data = await service.getFeeStructure();
  res.json({ success: true, data });
};

exports.assignFeeToStudent = async (req, res) => {
  await service.assignFeeToStudent(req.body);
  res.json({ success: true });
};

exports.getStudentFees = async (req, res) => {
  const data = await service.getStudentFees();
  res.json({ success: true, data });
};

exports.deleteStudentFee = async (req, res) => {
  try {
    const { studentId } = req.params;
    await service.deleteStudentFee(studentId);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
