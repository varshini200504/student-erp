const service = require("./parent.dashboard.service");

exports.getDashboard = async (req, res) => {
  try {
    const parentId = req.query.parent_id;

    const data = await service.getDashboard(parentId);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
