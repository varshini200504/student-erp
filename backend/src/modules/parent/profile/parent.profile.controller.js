const service = require("./parent.profile.service");

exports.getProfile = async (req, res) => {
  try {
    const parentId = req.query.parent_id;

    const data = await service.getProfile(parentId);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
