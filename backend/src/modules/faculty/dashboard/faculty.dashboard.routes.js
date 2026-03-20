const router = require("express").Router();
const controller = require("./faculty.dashboard.controller");
const facultyAuth = require("../../../middlewares/facultyAuth");

router.get("/dashboard", facultyAuth, controller.getDashboard);

module.exports = router;
