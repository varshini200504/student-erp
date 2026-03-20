const db = require("../../config/db");

exports.getStudentsByClass = async (class_id) => {
  const [rows] = await db.query(
    `
    SELECT 
      s.id AS student_id,
      u.name
    FROM students s
    JOIN users u ON u.id = s.user_id
    WHERE s.class_id = ?
    `,
    [class_id]
  );
  return rows;
};

exports.markAttendance = async ({ date, records }) => {
  for (const r of records) {
    await db.query(
      `
      INSERT INTO attendance (student_id, date, status)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE status = ?
      `,
      [r.student_id, date, r.status, r.status]
    );
  }
};
