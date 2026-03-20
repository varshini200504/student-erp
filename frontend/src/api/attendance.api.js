import axios from "./axios";

export const getStudentsByClass = (classId) =>
  axios.get(`/attendance/students?class_id=${classId}`);

export const markAttendance = (data) =>
  axios.post("/attendance", data);
