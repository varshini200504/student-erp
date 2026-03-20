const db = require("../../../config/db");

exports.getChildren = async (parentId) => {
  const [rows] = await db.query(
    `
    SELECT 
      s.id,
      s.roll_no,
      s.admission_no,
      s.status,
      c.name AS class_name,
      c.section
    FROM parent_students ps
    JOIN students s ON ps.student_id = s.id
    JOIN classes c ON s.class_id = c.id
    WHERE ps.parent_id = ?
    `,
    [parentId]
  );

  return rows;
};
