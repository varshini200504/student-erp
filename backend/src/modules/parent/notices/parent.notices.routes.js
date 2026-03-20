const express = require("express");
const router = express.Router();
const controller = require("./parent.notices.controller");

router.get("/", controller.getNotices);

module.exports = router;
