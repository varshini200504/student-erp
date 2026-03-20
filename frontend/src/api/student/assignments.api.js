import axios from "../axios";

export const getStudentAssignments = (studentId) =>
  axios.get(`/student/assignments?student_id=${studentId}`);
