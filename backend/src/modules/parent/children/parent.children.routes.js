const express = require("express");
const router = express.Router();
const controller = require("./parent.children.controller");

router.get("/", controller.getChildren);

module.exports = router;
