const db = require("../../config/db");

exports.getNotices = async () => {
  const [rows] = await db.query(
    `SELECT id, title, message, created_at FROM notices ORDER BY created_at DESC`
  );
  return rows;
};

exports.createNotice = async ({ title, message, userId }) => {
  await db.query(
    `INSERT INTO notices (title, message, created_by) VALUES (?, ?, ?)`,
    [title, message, userId]
  );
};

exports.deleteNotice = async (id) => {
  await db.query(`DELETE FROM notices WHERE id = ?`, [id]);
};
