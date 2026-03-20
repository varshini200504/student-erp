import axios from "./axios";

export const getExams = () => axios.get("/exams");
export const createExam = (data) => axios.post("/exams", data);
export const deleteExam = (data) =>
  axios.delete("/exams", { data });
