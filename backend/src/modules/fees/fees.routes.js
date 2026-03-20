const express = require("express");
const router = express.Router();

const controller = require("./fees.controller");

/**
 * SAFETY CHECK — prevents "argument handler must be a function"
 */
if (typeof controller.deleteStudentFee !== "function") {
  console.error("❌ deleteStudentFee is NOT a function");
  console.error(controller);
}

/* ROUTES */
router.get("/structure", controller.getFeeStructure);
router.post("/structure", controller.createFeeStructure);

router.get("/students", controller.getStudentFees);
router.post("/assign", controller.assignFeeToStudent);

/**
 * DELETE — wrapped to guarantee a function
 */
router.delete("/student/:studentId", (req, res, next) => {
  return controller.deleteStudentFee(req, res, next);
});

module.exports = router;
