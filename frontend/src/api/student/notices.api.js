import axios from "../axios";

export const getStudentNotices = (studentId) =>
  axios.get(`/student/notices?student_id=${studentId}`);
