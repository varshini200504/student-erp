const service = require("./student.profile.service");

exports.getProfile = async (req, res) => {
  try {
    // TEMP: from query (later from JWT)
    const studentId = req.query.student_id;

    const data = await service.getProfile(studentId);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
