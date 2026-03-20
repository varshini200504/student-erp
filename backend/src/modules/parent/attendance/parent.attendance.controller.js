const service = require("./parent.attendance.service");

exports.getAttendance = async (req, res) => {
  try {
    const parentId = req.query.parent_id;

    const data = await service.getAttendance(parentId);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
