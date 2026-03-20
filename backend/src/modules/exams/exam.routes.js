const router = require("express").Router();
const controller = require("./exam.controller");

router.get("/", controller.getAllExams);
router.post("/", controller.createExam);
router.delete("/", controller.deleteExam);

module.exports = router;
