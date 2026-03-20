const router = require("express").Router();
const controller = require("./faculty.performance.controller");

router.get("/", controller.getPerformance);
router.post("/", controller.addMarks);

module.exports = router;
