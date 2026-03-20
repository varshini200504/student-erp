const db = require("../../../config/db");

exports.getStudentDashboard = async (student_id) => {
  /* 1️⃣ Attendance summary */
  const [attendance] = await db.query(`
    SELECT 
      COUNT(*) AS total_days,
      SUM(status = 'PRESENT') AS present_days,
      ROUND((SUM(status = 'PRESENT') / COUNT(*)) * 100, 2) AS percentage
    FROM attendance
    WHERE student_id = ?
  `, [student_id]);

  /* 2️⃣ Assignments (latest 5) */
  const [assignments] = await db.query(`
    SELECT 
      a.id,
      a.title,
      a.due_date,
      s.name AS subject
    FROM assignments a
    JOIN subjects s ON a.subject_id = s.id
    WHERE a.class_id = (
      SELECT class_id FROM students WHERE id = ?
    )
    ORDER BY a.due_date ASC
    LIMIT 5
  `, [student_id]);

  /* 3️⃣ Notices (latest 5) */
  const [notices] = await db.query(`
    SELECT id, title, message, created_at
    FROM notices
    ORDER BY created_at DESC
    LIMIT 5
  `);

  return {
    attendance: attendance[0] || {},
    assignments,
    notices,
  };
};
