const express = require("express");
const router = express.Router();

const controller = require("./student.assignments.controller");

// GET assignments for logged-in student
router.get("/", controller.getAssignments);

module.exports = router;
