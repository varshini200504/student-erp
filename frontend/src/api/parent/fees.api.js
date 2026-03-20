import axios from "../axios";

export const getParentFees = (parentId) => {
  return axios.get(`/api/parent/fees?parent_id=${parentId}`);
};
