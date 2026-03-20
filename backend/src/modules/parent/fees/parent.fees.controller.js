const service = require("./parent.fees.service");

exports.getFees = async (req, res) => {
  try {
    const parentId = req.query.parent_id;

    const data = await service.getFees(parentId);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
