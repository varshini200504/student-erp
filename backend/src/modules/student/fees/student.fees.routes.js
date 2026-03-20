const express = require("express");
const router = express.Router();
const controller = require("./student.fees.controller");

// GET student fees
router.get("/", controller.getStudentFees);

module.exports = router;
