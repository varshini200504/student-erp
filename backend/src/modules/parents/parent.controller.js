const service = require("./parent.service");

exports.getAllParents = async (req, res) => {
  try {
    const parents = await service.getAllParents();
    res.json({ success: true, data: parents });
  } catch {
    res.status(500).json({ success: false });
  }
};

exports.createParent = async (req, res) => {
  try {
    await service.createParent(req.body);
    res.json({ success: true });
  } catch {
    res.status(500).json({ success: false });
  }
};

exports.deleteParent = async (req, res) => {
  try {
    const { email } = req.body;
    await service.deleteParent(email);
    res.json({ success: true });
  } catch {
    res.status(500).json({ success: false });
  }
};
