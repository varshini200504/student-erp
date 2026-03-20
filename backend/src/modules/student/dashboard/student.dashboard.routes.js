const express = require("express");
const router = express.Router();

const controller = require("./student.dashboard.controller");

router.get("/", controller.getStudentDashboard);

module.exports = router;
