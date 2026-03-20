const db = require("../../../config/db");

exports.getResults = async (parentId) => {
  const [rows] = await db.query(
    `
    SELECT
      s.roll_no,
      e.name AS exam_name,
      sm.marks,
      e.max_marks,
      ROUND((sm.marks / e.max_marks) * 100, 2) AS percentage
    FROM parent_students ps
    JOIN students s ON ps.student_id = s.id
    JOIN student_marks sm ON sm.student_id = s.id
    JOIN exams e ON sm.exam_id = e.id
    WHERE ps.parent_id = ?
    ORDER BY e.exam_date DESC
    `,
    [parentId]
  );

  return rows;
};
