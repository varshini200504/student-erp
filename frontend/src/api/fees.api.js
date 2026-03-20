import axios from "./axios";

export const getFeeStructure = () => axios.get("/fees/structure");
export const createFeeStructure = (data) => axios.post("/fees/structure", data);

export const getStudentFees = () => axios.get("/fees/students");
export const assignFeeToStudent = (data) => axios.post("/fees/assign", data);
export const deleteStudentFee = (studentId) =>
  axios.delete(`/fees/student/${studentId}`);
