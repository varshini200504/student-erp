const db = require("../../../config/db");

exports.getNotices = async (parentId) => {
  const [rows] = await db.query(
    `
    SELECT 
      n.id,
      n.title,
      n.message,
      n.created_at
    FROM notices n
    ORDER BY n.created_at DESC
    `
  );

  return rows;
};
