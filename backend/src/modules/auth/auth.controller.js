const service = require("./auth.service");

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await service.login(email, password);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  res.json({
    success: true,
    user,
  });
};
