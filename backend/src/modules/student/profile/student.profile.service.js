const db = require("../../../config/db");

exports.getProfile = async (studentId) => {
  const [rows] = await db.query(
    `
    SELECT 
      s.id,
      s.admission_no,
      s.roll_no,
      s.section,
      s.dob,
      s.status,
      c.name AS class_name,
      u.email
    FROM students s
    JOIN classes c ON s.class_id = c.id
    JOIN users u ON s.user_id = u.id
    WHERE s.id = ?
    `,
    [studentId]
  );

  return rows[0];
};
