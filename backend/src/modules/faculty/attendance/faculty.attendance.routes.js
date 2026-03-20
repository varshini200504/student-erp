const router = require("express").Router();
const controller = require("./faculty.attendance.controller");
const facultyAuth = require("../../../middlewares/facultyAuth");

router.get("/", facultyAuth, controller.getStudentsForAttendance);
router.post("/", facultyAuth, controller.markAttendance);

module.exports = router;
