const db = require("../../config/db");

exports.getAllStudents = async () => {
  const [rows] = await db.query(`
    SELECT 
      s.id,
      u.name,
      u.email,
      s.admission_no,
      s.roll_no,
      c.name AS className,
      s.section
    FROM students s
    JOIN users u ON u.id = s.user_id
    LEFT JOIN classes c ON c.id = s.class_id
    ORDER BY s.created_at DESC
  `);

  return rows;
};

exports.createStudent = async (data) => {
  const {
    name,
    email,
    admission_no,
    roll_no,
    class_id,
    section,
  } = data;

  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    // 1️⃣ Insert into users table
    const [userResult] = await conn.query(
      `INSERT INTO users (name, email, password, role)
       VALUES (?, ?, ?, 'STUDENT')`,
      [name, email, "temp123"]
    );

    const userId = userResult.insertId;

    // 2️⃣ Insert into students table
    await conn.query(
      `INSERT INTO students 
        (user_id, admission_no, roll_no, class_id, section)
       VALUES (?, ?, ?, ?, ?)`,
      [userId, admission_no, roll_no, class_id, section]
    );

    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};

exports.deleteStudent = async (admission_no, section) => {
  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    // 1️⃣ Find student
    const [[student]] = await conn.query(
      `SELECT user_id FROM students 
       WHERE admission_no = ? AND section = ?`,
      [admission_no, section]
    );

    if (!student) {
      throw new Error("Student not found");
    }

    const userId = student.user_id;

    // 2️⃣ Delete from students
    await conn.query(
      `DELETE FROM students 
       WHERE admission_no = ? AND section = ?`,
      [admission_no, section]
    );

    // 3️⃣ Delete from users
    await conn.query(
      `DELETE FROM users WHERE id = ?`,
      [userId]
    );

    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};
