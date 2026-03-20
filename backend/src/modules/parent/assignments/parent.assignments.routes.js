const express = require("express");
const router = express.Router();
const controller = require("./parent.assignments.controller");

router.get("/", controller.getAssignments);

module.exports = router;
