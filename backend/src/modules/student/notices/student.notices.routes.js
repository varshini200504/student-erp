const express = require("express");
const router = express.Router();
const controller = require("./student.notices.controller");

router.get("/", controller.getStudentNotices);

module.exports = router;
