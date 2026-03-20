import axios from "../axios";

export const getParentResults = (parentId) => {
  return axios.get(`/api/parent/results?parent_id=${parentId}`);
};
