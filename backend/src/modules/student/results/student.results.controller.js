const service = require("./student.results.service");

exports.getResults = async (req, res) => {
  try {
    const parentId = req.query.parent_id;

    const data = await service.getResults(parentId);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
