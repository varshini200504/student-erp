import axios from "../axios";

export const getFacultyAssignments = () =>
  axios.get("/faculty/assignments");

export const createFacultyAssignment = (data) =>
  axios.post("/faculty/assignments", data);
