const db = require("../../config/db");

exports.getAllTeachers = async () => {
  const [rows] = await db.query(`
    SELECT 
      t.id,
      u.name,
      u.email,
      t.employee_id,
      t.status
    FROM teachers t
    JOIN users u ON u.id = t.user_id
    ORDER BY t.created_at DESC
  `);
  return rows;
};

exports.createTeacher = async (data) => {
  const { name, email, employee_id } = data;
  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    const [userResult] = await conn.query(
      `INSERT INTO users (name, email, password, role)
       VALUES (?, ?, ?, 'TEACHER')`,
      [name, email, "temp123"]
    );

    await conn.query(
      `INSERT INTO teachers (user_id, employee_id)
       VALUES (?, ?)`,
      [userResult.insertId, employee_id]
    );

    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};

exports.deleteTeacher = async (employee_id) => {
  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    const [[teacher]] = await conn.query(
      `SELECT user_id FROM teachers WHERE employee_id = ?`,
      [employee_id]
    );

    if (!teacher) throw new Error("Teacher not found");

    await conn.query(
      `DELETE FROM teachers WHERE employee_id = ?`,
      [employee_id]
    );

    await conn.query(
      `DELETE FROM users WHERE id = ?`,
      [teacher.user_id]
    );

    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};
