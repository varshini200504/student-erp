const express = require("express");
const router = express.Router();
const controller = require("./parent.results.controller");

router.get("/", controller.getResults);

module.exports = router;
