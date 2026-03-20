import axios from "../axios";

export const getParentChildren = (parentId) => {
  return axios.get(`/api/parent/children?parent_id=${parentId}`);
};
