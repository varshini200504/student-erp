const db = require("../../../config/db");

exports.getFacultyClasses = async (teacherId) => {
  const [rows] = await db.query(`
    SELECT 
      c.id AS class_id,
      c.name AS class_name,
      c.section,
      s.id AS subject_id,
      s.name AS subject_name
    FROM teacher_subjects ts
    JOIN classes c ON c.id = ts.class_id
    JOIN subjects s ON s.id = ts.subject_id
    WHERE ts.teacher_id = ?
  `, [teacherId]);

  return rows;
};
