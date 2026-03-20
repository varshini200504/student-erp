const express = require("express");
const router = express.Router();
const controller = require("./parent.attendance.controller");

router.get("/", controller.getAttendance);

module.exports = router;
