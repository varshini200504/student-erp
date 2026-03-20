import axios from "../axios";

export const getFacultyNotices = () =>
  axios.get("/faculty/notices");

export const createFacultyNotice = (data) =>
  axios.post("/faculty/notices", data);
