import axios from "./axios";

export const getStudentReport = () => axios.get("/reports/students");
export const getAttendanceReport = () => axios.get("/reports/attendance");
export const getFeesReport = () => axios.get("/reports/fees");
