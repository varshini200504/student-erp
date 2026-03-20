const router = require("express").Router();
const controller = require("./faculty.classes.controller");
const facultyAuth = require("../../../middlewares/facultyAuth");

router.get("/", facultyAuth, controller.getFacultyClasses);

module.exports = router;
