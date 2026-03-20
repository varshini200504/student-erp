const service = require("./parent.notices.service");

exports.getNotices = async (req, res) => {
  try {
    const parentId = req.query.parent_id; // optional for now

    const data = await service.getNotices(parentId);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
