const router = require("express").Router();
const controller = require("./reports.controller");

router.get("/students", controller.studentReport);
router.get("/attendance", controller.attendanceReport);
router.get("/fees", controller.feesReport);

module.exports = router;
