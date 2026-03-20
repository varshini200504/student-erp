const service = require("./faculty.notices.service");

exports.getNotices = async (req, res) => {
  try {
    const data = await service.getNotices();
    res.json({ success: true, data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};

exports.createNotice = async (req, res) => {
  try {
    // TEMP: hardcoded faculty user id
    const facultyId = 2;

    await service.createNotice({ ...req.body, created_by: facultyId });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
