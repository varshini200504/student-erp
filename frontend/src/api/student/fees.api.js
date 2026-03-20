import axios from "../axios";

export const getStudentFees = (studentId) =>
  axios.get(`/student/fees?student_id=${studentId}`);
