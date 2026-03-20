const db = require("../../../config/db");

exports.getNotices = async () => {
  const [rows] = await db.query(`
    SELECT id, title, message, created_at
    FROM notices
    ORDER BY created_at DESC
  `);

  return rows;
};

exports.createNotice = async (data) => {
  const { title, message, created_by } = data;

  await db.query(
    `
    INSERT INTO notices (title, message, created_by)
    VALUES (?, ?, ?)
    `,
    [title, message, created_by]
  );
};
