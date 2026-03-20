const router = require("express").Router();
const controller = require("./class.controller");

router.get("/", controller.getAllClasses);
router.post("/", controller.createClass);
router.delete("/", controller.deleteClass);

module.exports = router;
