const router = require("express").Router();
const controller = require("./faculty.exams.controller");

router.get("/", controller.getExams);
router.post("/", controller.createExam);

module.exports = router;
