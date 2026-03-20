const service = require("./class.service");

exports.getAllClasses = async (req, res) => {
  try {
    const classes = await service.getAllClasses();
    res.json({ success: true, data: classes });
  } catch {
    res.status(500).json({ success: false });
  }
};

exports.createClass = async (req, res) => {
  try {
    await service.createClass(req.body);
    res.json({ success: true });
  } catch {
    res.status(500).json({ success: false });
  }
};

exports.deleteClass = async (req, res) => {
  try {
    await service.deleteClass(req.body);
    res.json({ success: true });
  } catch {
    res.status(500).json({ success: false });
  }
};
