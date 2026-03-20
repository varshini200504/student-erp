import axios from "../axios";

export const getParentDashboard = (parentId) =>
  axios.get(`/api/parent/dashboard?parent_id=${parentId}`);
