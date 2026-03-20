const router = require("express").Router();
const controller = require("./faculty.notices.controller");

router.get("/", controller.getNotices);
router.post("/", controller.createNotice);

module.exports = router;
