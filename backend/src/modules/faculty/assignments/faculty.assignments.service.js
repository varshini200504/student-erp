const db = require("../../../config/db");

exports.getAssignments = async () => {
  const [rows] = await db.query(`
    SELECT 
      a.id,
      a.title,
      a.description,
      a.due_date,
      a.class_id,
      a.subject_id
    FROM assignments a
    ORDER BY a.created_at DESC
  `);

  return rows;
};

exports.createAssignment = async (data) => {
  const { teacher_id, class_id, subject_id, title, description, due_date } = data;

  await db.query(
    `
    INSERT INTO assignments 
    (teacher_id, class_id, subject_id, title, description, due_date)
    VALUES (?, ?, ?, ?, ?, ?)
    `,
    [teacher_id, class_id, subject_id, title, description, due_date]
  );
};
