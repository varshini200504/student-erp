import axios from "../axios";

export const getStudentProfile = (studentId) =>
  axios.get(`/api/student/profile?student_id=${studentId}`);

