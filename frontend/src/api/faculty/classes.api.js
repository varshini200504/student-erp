import axios from "../axios";

export const getFacultyClasses = () =>
  axios.get("/faculty/classes");
