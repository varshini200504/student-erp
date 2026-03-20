const service = require("./parent.children.service");

exports.getChildren = async (req, res) => {
  try {
    const parentId = req.query.parent_id;

    const data = await service.getChildren(parentId);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
