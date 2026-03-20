import axios from "../axios";

export const getStudentAttendance = (studentId) =>
  axios.get(`/api/student/attendance?student_id=${studentId}`);
