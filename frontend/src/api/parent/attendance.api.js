import axios from "../axios";

export const getParentAttendance = (parentId) => {
  return axios.get(`/api/parent/attendance?parent_id=${parentId}`);
};
