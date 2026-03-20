import axios from "../axios";

export const getParentNotices = (parentId) => {
  return axios.get(`/api/parent/notices?parent_id=${parentId}`);
};
