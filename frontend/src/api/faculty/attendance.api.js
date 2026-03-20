import axios from "../axios";

export const getFacultyStudents = () =>
  axios.get("/faculty/attendance");

export const submitAttendance = (attendance) =>
  axios.post("/faculty/attendance", { attendance });
