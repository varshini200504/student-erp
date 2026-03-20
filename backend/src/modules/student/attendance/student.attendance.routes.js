const express = require("express");
const router = express.Router();
const controller = require("./student.attendance.controller");

// GET student attendance
router.get("/", controller.getAttendance);

module.exports = router;
