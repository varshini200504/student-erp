const db = require("../../config/db");

exports.getAllClasses = async () => {
  const [rows] = await db.query(
    "SELECT * FROM classes ORDER BY created_at DESC"
  );
  return rows;
};

exports.createClass = async ({ name, section }) => {
  await db.query(
    `INSERT INTO classes (name, section)
     VALUES (?, ?)`,
    [name, section]
  );
};

exports.deleteClass = async ({ name, section }) => {
  await db.query(
    `DELETE FROM classes 
     WHERE name = ? AND section = ?`,
    [name, section]
  );
};
