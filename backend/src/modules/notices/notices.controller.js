const service = require("./notices.service");

exports.getNotices = async (req, res) => {
  try {
    const data = await service.getNotices();
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createNotice = async (req, res) => {
  try {
    const { title, message } = req.body;

    if (!title || !message)
      return res.status(400).json({ message: "All fields required" });

    await service.createNotice({
      title,
      message,
      userId: null, // admin
    });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteNotice = async (req, res) => {
  try {
    await service.deleteNotice(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
