const router = require("express").Router();
const controller = require("./faculty.assignments.controller");

router.get("/", controller.getAssignments);
router.post("/", controller.createAssignment);

module.exports = router;
