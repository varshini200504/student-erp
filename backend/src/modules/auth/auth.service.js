const db = require("../../config/db");

exports.login = async (email, password) => {
  const [rows] = await db.query(
    "SELECT id, name, role FROM users WHERE email = ? AND password = ?",
    [email, password]
  );

  return rows[0];
};
