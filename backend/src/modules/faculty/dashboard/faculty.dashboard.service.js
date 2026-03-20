const db = require("../../../config/db");

exports.getDashboard = async (teacherId) => {
  /* Classes + Subjects */
  const [classSubject] = await db.query(`
    SELECT 
      COUNT(DISTINCT class_id) AS total_classes,
      COUNT(DISTINCT subject_id) AS total_subjects
    FROM teacher_subjects
    WHERE teacher_id = ?
  `, [teacherId]);

  /* Students */
  const [students] = await db.query(`
    SELECT COUNT(DISTINCT s.id) AS total_students
    FROM students s
    JOIN teacher_subjects ts ON ts.class_id = s.class_id
    WHERE ts.teacher_id = ?
  `, [teacherId]);

  return {
    classes: classSubject[0] || { total_classes: 0, total_subjects: 0 },
    students: students[0] || { total_students: 0 },
  };
};
