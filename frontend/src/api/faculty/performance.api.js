import axios from "../axios";

export const getFacultyPerformance = () =>
  axios.get("/faculty/performance");

export const addFacultyMarks = (data) =>
  axios.post("/faculty/performance", data);
