const router = require("express").Router();
const controller = require("./dashboard.controller");

router.get("/", controller.getDashboardStats);

module.exports = router;
