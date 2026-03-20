const db = require("../../../config/db");

exports.getStudentNotices = async () => {
  const [rows] = await db.query(
    `
    SELECT 
      id,
      title,
      message,
      created_at
    FROM notices
    ORDER BY created_at DESC
    `
  );

  return rows;
};