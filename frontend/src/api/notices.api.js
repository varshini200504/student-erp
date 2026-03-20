import axios from "./axios";

export const getNotices = () => axios.get("/notices");

export const createNotice = (data) => axios.post("/notices", data);

export const deleteNotice = (id) => axios.delete(`/notices/${id}`);
