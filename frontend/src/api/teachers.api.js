import axios from "./axios";

export const getTeachers = () => axios.get("/teachers");
export const createTeacher = (data) => axios.post("/teachers", data);
export const deleteTeacher = (data) =>
  axios.delete("/teachers", { data });
