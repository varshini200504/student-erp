import axios from "../axios";

export const getFacultyDashboard = () =>
  axios.get("/faculty/dashboard");
