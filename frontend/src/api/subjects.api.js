import axios from "./axios";

export const getSubjects = () => axios.get("/subjects");
export const createSubject = (data) => axios.post("/subjects", data);
export const deleteSubject = (data) =>
  axios.delete("/subjects", { data });
