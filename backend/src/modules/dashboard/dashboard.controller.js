const service = require("./dashboard.service");

exports.getDashboardStats = async (req, res) => {
  try {
    const data = await service.getStats();
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: "Dashboard error" });
  }
};
