const express = require("express");
const router = express.Router();
const controller = require("./parent.profile.controller");

router.get("/", controller.getProfile);

module.exports = router;
