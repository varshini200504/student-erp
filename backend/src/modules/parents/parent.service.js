const db = require("../../config/db");

exports.getAllParents = async () => {
  const [rows] = await db.query(`
    SELECT 
      p.id,
      u.name,
      u.email
    FROM parents p
    JOIN users u ON u.id = p.user_id
    ORDER BY p.created_at DESC
  `);
  return rows;
};

exports.createParent = async (data) => {
  const { name, email } = data;
  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    // create user
    const [userResult] = await conn.query(
      `INSERT INTO users (name, email, password, role)
       VALUES (?, ?, ?, 'PARENT')`,
      [name, email, "temp123"]
    );

    // create parent
    await conn.query(
      `INSERT INTO parents (user_id)
       VALUES (?)`,
      [userResult.insertId]
    );

    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};

exports.deleteParent = async (email) => {
  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    const [[parent]] = await conn.query(
      `SELECT p.user_id 
       FROM parents p
       JOIN users u ON u.id = p.user_id
       WHERE u.email = ?`,
      [email]
    );

    if (!parent) throw new Error("Parent not found");

    await conn.query(
      `DELETE FROM users WHERE id = ?`,
      [parent.user_id]
    );

    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};
