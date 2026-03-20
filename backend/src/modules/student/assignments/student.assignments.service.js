const db = require("../../../config/db");

exports.getAssignments = async (studentId) => {
  const [rows] = await db.query(
    `
    SELECT 
      a.id,
      a.title,
      a.description,
      a.due_date,
      s.name AS subject_name
    FROM assignments a
    JOIN students st ON st.class_id = a.class_id
    JOIN subjects s ON s.id = a.subject_id
    WHERE st.id = ?
    ORDER BY a.due_date ASC
    `,
    [studentId]
  );

  return rows;
};
