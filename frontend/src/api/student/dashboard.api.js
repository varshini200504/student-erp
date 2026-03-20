import axios from "../axios";

export const getStudentDashboard = (student_id) => {
  return axios.get(`/api/student/dashboard?student_id=${student_id}`);
};
