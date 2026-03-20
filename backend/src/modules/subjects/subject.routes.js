const router = require("express").Router();
const controller = require("./subject.controller");

router.get("/", controller.getAllSubjects);
router.post("/", controller.createSubject);
router.delete("/", controller.deleteSubject);

module.exports = router;
