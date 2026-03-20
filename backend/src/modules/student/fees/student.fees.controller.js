const service = require("./student.fees.service");

exports.getStudentFees = async (req, res) => {
  try {
    const { student_id } = req.query;

    if (!student_id) {
      return res.status(400).json({
        success: false,
        message: "student_id is required",
      });
    }

    const fees = await service.getStudentFees(student_id);

    res.json({
      success: true,
      data: fees,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};
