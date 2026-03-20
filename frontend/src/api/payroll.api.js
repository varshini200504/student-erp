import axios from "./axios";

export const getSalaryStructures = () =>
  axios.get("/payroll/salary-structure");

export const saveSalaryStructure = (data) =>
  axios.post("/payroll/salary-structure", data);

export const generatePayroll = (month) =>
  axios.get(`/payroll/generate?month=${month}`);

export const getPayroll = () => axios.get("/payroll");

export const paySalary = (data) =>
  axios.post("/payroll/pay", data);

export const deletePayroll = (id) =>
  axios.delete(`/payroll/${id}`);
