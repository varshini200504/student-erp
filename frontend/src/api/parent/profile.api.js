import axios from "../axios";

export const getParentProfile = (parentId) =>
  axios.get(`/api/parent/profile?parent_id=${parentId}`);
