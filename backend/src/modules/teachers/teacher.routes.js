const router = require("express").Router();
const controller = require("./teacher.controller");

router.get("/", controller.getAllTeachers);
router.post("/", controller.createTeacher);
router.delete("/", controller.deleteTeacher);

module.exports = router;
