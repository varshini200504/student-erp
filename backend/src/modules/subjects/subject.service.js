const db = require("../../config/db");

exports.getAllSubjects = async () => {
  const [rows] = await db.query(
    "SELECT * FROM subjects ORDER BY created_at DESC"
  );
  return rows;
};

exports.createSubject = async ({ name, code }) => {
  await db.query(
    `INSERT INTO subjects (name, code)
     VALUES (?, ?)`,
    [name, code]
  );
};

exports.deleteSubject = async ({ code }) => {
  await db.query(
    `DELETE FROM subjects WHERE code = ?`,
    [code]
  );
};
