const db = require("../../../config/db");

exports.getDashboard = async (parentId) => {
  // 1️⃣ Children count
  const [children] = await db.query(
    `
    SELECT s.id
    FROM parent_students ps
    JOIN students s ON ps.student_id = s.id
    WHERE ps.parent_id = ?
    `,
    [parentId]
  );

  // 2️⃣ Attendance %
  const [attendance] = await db.query(
    `
    SELECT 
      ROUND(
        SUM(CASE WHEN a.status = 'PRESENT' THEN 1 ELSE 0 END) 
        / COUNT(*) * 100, 2
      ) AS attendance_percentage
    FROM attendance a
    WHERE a.student_id IN (
      SELECT student_id FROM parent_students WHERE parent_id = ?
    )
    `,
    [parentId]
  );

  // 3️⃣ Latest result
  const [results] = await db.query(
    `
    SELECT 
      e.name AS exam,
      ROUND((sm.marks / e.max_marks) * 100, 2) AS percentage
    FROM student_marks sm
    JOIN exams e ON sm.exam_id = e.id
    WHERE sm.student_id IN (
      SELECT student_id FROM parent_students WHERE parent_id = ?
    )
    ORDER BY e.exam_date DESC
    LIMIT 1
    `,
    [parentId]
  );

  return {
    children_count: children.length,
    attendance_percentage: attendance[0]?.attendance_percentage || 0,
    latest_result: results[0] || null,
  };
};
