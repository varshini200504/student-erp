const service = require("./parent.assignments.service");

exports.getAssignments = async (req, res) => {
  try {
    const parentId = req.query.parent_id;

    const data = await service.getAssignments(parentId);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
