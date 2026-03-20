const service = require("./student.service");

exports.getAllStudents = async (req, res) => {
  try {
    const students = await service.getAllStudents();
    res.json({ success: true, data: students });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};

exports.createStudent = async (req, res) => {
  try {
    console.log("Incoming student data:", req.body);

    await service.createStudent(req.body);

    res.json({
      success: true,
      message: "Student added successfully",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Failed to add student",
    });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const { admission_no, section } = req.body;

    if (!admission_no || !section) {
      return res.status(400).json({
        success: false,
        message: "Admission number and section required",
      });
    }

    await service.deleteStudent(admission_no, section);

    res.json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Failed to delete student",
    });
  }
};
