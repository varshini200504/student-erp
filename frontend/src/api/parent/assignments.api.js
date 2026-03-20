import axios from "../axios";

export const getParentAssignments = (parentId) => {
  return axios.get(`/api/parent/assignments?parent_id=${parentId}`);
};
