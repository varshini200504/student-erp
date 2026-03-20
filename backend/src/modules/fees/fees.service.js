const db = require("../../config/db");

exports.getFeeStructure = async () => {
  const [rows] = await db.query(`
    SELECT fs.id, fs.total_fee, c.name, c.section
    FROM fee_structures fs
    JOIN classes c ON c.id = fs.class_id
  `);
  return rows;
};

exports.assignFeeToStudent = async ({ student_id, total_fee }) => {
  await db.query(
    `
    INSERT INTO student_fees (student_id, total_fee)
    VALUES (?, ?)
    `,
    [student_id, total_fee]
  );
};

exports.getStudentFees = async () => {
  const [rows] = await db.query(`
    SELECT 
      sf.student_id,
      u.name,
      sf.total_fee,
      sf.paid_amount,
      sf.status
    FROM student_fees sf
    JOIN students s ON s.id = sf.student_id
    JOIN users u ON u.id = s.user_id
  `);
  return rows;
};


exports.createFeeStructure = async ({ class_id, total_fee }) => {
  // Save / update fee structure
  await db.query(
    `
    INSERT INTO fee_structures (class_id, total_fee)
    VALUES (?, ?)
    ON DUPLICATE KEY UPDATE total_fee = ?
    `,
    [class_id, total_fee, total_fee]
  );

  // Assign fee to all students of that class
  const [students] = await db.query(
    `SELECT id FROM students WHERE class_id = ?`,
    [class_id]
  );

  for (const s of students) {
    await db.query(
      `
      INSERT INTO student_fees (student_id, total_fee)
      VALUES (?, ?)
      ON DUPLICATE KEY UPDATE total_fee = ?
      `,
      [s.id, total_fee, total_fee]
    );
  }
};

exports.deleteStudentFee = async (studentId) => {
  await db.query(
    `DELETE FROM student_fees WHERE student_id = ?`,
    [studentId]
  );
};
