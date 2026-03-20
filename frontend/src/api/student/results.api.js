import axios from "../axios";

export const getStudentResults = (studentId) =>
  axios.get(`/student/results?student_id=${studentId}`);
