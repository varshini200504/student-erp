import axios from "../axios";

export const getFacultyExams = () =>
  axios.get("/faculty/exams");

export const createFacultyExam = (data) =>
  axios.post("/faculty/exams", data);
