const db = require("../../../config/db");

/* 1️⃣ Get students under this faculty */
exports.getStudents = async (facultyId) => {
  const [rows] = await db.query(
    `
    SELECT 
      s.id,
      u.name,
      s.roll_no,
      c.name AS class_name,
      c.section,
      sub.name AS subject
    FROM teacher_subjects ts
    JOIN classes c ON c.id = ts.class_id
    JOIN subjects sub ON sub.id = ts.subject_id
    JOIN students s ON s.class_id = c.id
    JOIN users u ON u.id = s.user_id
    WHERE ts.teacher_id = ?
    `,
    [facultyId]
  );

  return rows;
};


/* 2️⃣ Save attendance */
exports.markAttendance = async (attendanceList) => {
  const values = attendanceList.map((a) => [
    a.student_id,
    a.date,
    a.status,
  ]);

  await db.query(
    `
    INSERT INTO attendance (student_id, date, status)
    VALUES ?
    ON DUPLICATE KEY UPDATE
      status = VALUES(status)
    `,
    [values]
  );
};

