const express = require("express");
const router = express.Router();
const controller = require("./student.results.controller");

router.get("/", controller.getResults);

module.exports = router;
