const db = require("../../../config/db");

exports.getExams = async () => {
  const [rows] = await db.query(`
    SELECT
      id,
      name,
      class_id,
      subject_id,
      exam_date,
      max_marks
    FROM exams
    ORDER BY exam_date DESC
  `);

  return rows;
};

exports.createExam = async (data) => {
  const { name, class_id, subject_id, exam_date, max_marks } = data;

  await db.query(
    `
    INSERT INTO exams
    (name, class_id, subject_id, exam_date, max_marks)
    VALUES (?, ?, ?, ?, ?)
    `,
    [name, class_id, subject_id, exam_date, max_marks]
  );
};
