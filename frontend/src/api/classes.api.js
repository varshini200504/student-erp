import axios from "./axios";

export const getClasses = () => axios.get("/classes");
export const createClass = (data) => axios.post("/classes", data);
export const deleteClass = (data) =>
  axios.delete("/classes", { data });
