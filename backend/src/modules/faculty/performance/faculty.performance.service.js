const db = require("../../../config/db");

exports.getPerformance = async () => {
  const [rows] = await db.query(`
    SELECT 
      sm.id,
      sm.marks,
      u.name AS student_name,
      sub.name AS subject_name,
      e.name AS exam_name,
      e.max_marks
    FROM student_marks sm
    JOIN students s ON sm.student_id = s.id
    JOIN users u ON u.id = s.user_id
    JOIN exams e ON sm.exam_id = e.id
    JOIN teacher_subjects ts ON ts.class_id = s.class_id
    JOIN subjects sub ON sub.id = ts.subject_id
    ORDER BY sm.created_at DESC
  `);

  return rows;
};



exports.addMarks = async ({ student_id, exam_id, marks }) => {
  // 🔒 validate student exists
  const [[student]] = await db.query(
    "SELECT id FROM students WHERE id = ?",
    [student_id]
  );

  if (!student) {
    throw new Error("Invalid student");
  }

  await db.query(
    `
    INSERT INTO student_marks (student_id, exam_id, marks)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE marks = ?
    `,
    [student_id, exam_id, marks, marks]
  );
};
