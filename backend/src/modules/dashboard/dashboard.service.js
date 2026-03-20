const db = require("../../config/db");

exports.getStats = async () => {
  const [[students]] = await db.query(
    "SELECT COUNT(*) AS total FROM students"
  );

  const [[teachers]] = await db.query(
    "SELECT COUNT(*) AS total FROM teachers"
  );

  const [[parents]] = await db.query(
    "SELECT COUNT(*) AS total FROM parents"
  );

  const [[classes]] = await db.query(
    "SELECT COUNT(*) AS total FROM classes"
  );

  const [[fees]] = await db.query(
    "SELECT IFNULL(SUM(due_amount), 0) AS pendingFees FROM fees"
  );

  return {
    students: students.total,
    teachers: teachers.total,
    parents: parents.total,
    classes: classes.total,
    pendingFees: fees.pendingFees,
  };
};
