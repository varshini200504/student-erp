const router = require("express").Router();
const controller = require("./student.controller");

router.get("/", controller.getAllStudents);
router.post("/", controller.createStudent);
router.delete("/", controller.deleteStudent);


module.exports = router;
