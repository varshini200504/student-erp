const service = require("./payroll.service");

exports.saveSalaryStructure = async (req, res) => {
  await service.saveSalaryStructure(req.body);
  res.json({ success: true });
};

exports.getSalaryStructures = async (req, res) => {
  const data = await service.getSalaryStructures();
  res.json({ success: true, data });
};

exports.generatePayroll = async (req, res) => {
  const { month } = req.query;
  await service.generatePayroll(month);
  res.json({ success: true });
};

exports.getPayroll = async (req, res) => {
  const data = await service.getPayroll();   // ✅ CALL SERVICE
  res.json({ success: true, data });
};

exports.markPaid = async (req, res) => {
  await service.markPaid(req.body);
  res.json({ success: true });
};

exports.deletePayroll = async (req, res) => {
  try {
    const { id } = req.params;
    await service.deletePayroll(id);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
