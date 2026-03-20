const router = require("express").Router();
const controller = require("./payroll.controller");

router.get("/salary-structure", controller.getSalaryStructures);
router.post("/salary-structure", controller.saveSalaryStructure);

router.get("/generate", controller.generatePayroll);
router.get("/", controller.getPayroll);
router.post("/pay", controller.markPaid);
router.delete("/:id", controller.deletePayroll);


module.exports = router;
