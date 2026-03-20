const router = require("express").Router();
const controller = require("./attendance.controller");

router.get("/students", controller.getStudentsByClass);
router.post("/", controller.markAttendance);

module.exports = router;
