const db = require("../../../config/db");

exports.getProfile = async (parentId) => {
  const [rows] = await db.query(
    `
    SELECT 
      u.id,
      u.name,
      u.email,
      u.role,
      u.status,
      p.created_at
    FROM parents p
    JOIN users u ON p.user_id = u.id
    WHERE p.id = ?
    `,
    [parentId]
  );

  return rows[0];
};
