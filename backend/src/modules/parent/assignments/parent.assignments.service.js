const db = require("../../../config/db");

exports.getAssignments = async (parentId) => {
  const [rows] = await db.query(
    `
    SELECT 
      s.roll_no,
      sub.name AS subject_name,
      a.title,
      a.description,
      a.due_date
    FROM parent_students ps
    JOIN students s ON ps.student_id = s.id
    JOIN assignments a ON a.class_id = s.class_id
    JOIN subjects sub ON a.subject_id = sub.id
    WHERE ps.parent_id = ?
    ORDER BY a.due_date DESC
    `,
    [parentId]
  );

  return rows;
};
