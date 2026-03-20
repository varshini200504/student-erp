import axios from "./axios";

export const getStudents = () => axios.get("/students");
export const createStudent = (data) => axios.post("/students", data);
export const deleteStudent = (data) =>
axios.delete("/students", { data });
