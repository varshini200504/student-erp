const db = require("../../config/db");

/* 1️⃣ Student count per class */
exports.studentReport = async () => {
  const [rows] = await db.query(`
    SELECT 
      c.name,
      c.section,
      COUNT(s.id) AS total_students
    FROM classes c
    LEFT JOIN students s ON s.class_id = c.id
    GROUP BY c.id
  `);
  return rows;
};

/* 2️⃣ Attendance % per class */
exports.attendanceReport = async () => {
  const [rows] = await db.query(`
    SELECT 
      c.id,
      c.name,
      c.section,
      IFNULL(
        ROUND(
          (SUM(CASE WHEN a.status = 'PRESENT' THEN 1 ELSE 0 END) * 100.0)
          / NULLIF(COUNT(a.id), 0),
          2
        ),
        0
      ) AS attendance_percentage
    FROM classes c
    LEFT JOIN students s ON s.class_id = c.id
    LEFT JOIN attendance a ON a.student_id = s.id
    GROUP BY c.id, c.name, c.section
  `);
  return rows;
};


/* 3️⃣ Fees summary */
exports.feesReport = async () => {
  const [rows] = await db.query(`
    SELECT 
      COUNT(*) AS total_students,
      SUM(CASE WHEN status='PAID' THEN 1 ELSE 0 END) AS paid,
      SUM(CASE WHEN status!='PAID' THEN 1 ELSE 0 END) AS pending
    FROM student_fees
  `);
  return rows;
};
