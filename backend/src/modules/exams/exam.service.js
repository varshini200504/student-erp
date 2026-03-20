const db = require("../../config/db");

exports.getAllExams = async () => {
  const [rows] = await db.query(`
    SELECT 
      e.id,
      e.name,
      e.exam_date,
      e.max_marks,
      c.name AS class_name,
      c.section,
      s.name AS subject_name
    FROM exams e
    JOIN classes c ON c.id = e.class_id
    JOIN subjects s ON s.id = e.subject_id
    ORDER BY e.exam_date DESC
  `);
  return rows;
};

exports.createExam = async (data) => {
  const { name, class_id, subject_id, exam_date, max_marks } = data;

  await db.query(
    `
    INSERT INTO exams (name, class_id, subject_id, exam_date, max_marks)
    VALUES (?, ?, ?, ?, ?)
    `,
    [name, class_id, subject_id, exam_date, max_marks]
  );
};

exports.deleteExam = async (id) => {
  await db.query(`DELETE FROM exams WHERE id = ?`, [id]);
};
