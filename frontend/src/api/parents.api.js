import axios from "./axios";

export const getParents = () => axios.get("/parents");
export const createParent = (data) => axios.post("/parents", data);
export const deleteParent = (data) =>
  axios.delete("/parents", { data });
