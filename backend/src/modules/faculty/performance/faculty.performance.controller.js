const service = require("./faculty.performance.service");

exports.getPerformance = async (req, res) => {
  try {
    const data = await service.getPerformance();
    res.json({ success: true, data });
  } catch (err) {
    console.error("PERFORMANCE GET ERROR:", err);
    res.status(500).json({ success: false });
  }
};

exports.addMarks = async (req, res) => {
  try {
    await service.addMarks(req.body); // ✅ FIX
    res.json({ success: true });
  } catch (err) {
    console.error("ADD MARKS ERROR:", err.message);
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

