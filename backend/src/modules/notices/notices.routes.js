const router = require("express").Router();
const controller = require("./notices.controller");

router.get("/", controller.getNotices);
router.post("/", controller.createNotice);
router.delete("/:id", controller.deleteNotice);

module.exports = router;

