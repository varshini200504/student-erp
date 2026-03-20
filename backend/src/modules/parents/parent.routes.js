const router = require("express").Router();
const controller = require("./parent.controller");

router.get("/", controller.getAllParents);
router.post("/", controller.createParent);
router.delete("/", controller.deleteParent);

module.exports = router;
