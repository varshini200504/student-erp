const router = require("express").Router();

router.use("/dashboard", require("../src/modules/dashboard/dashboard.routes"));
router.use("/students", require("../src/modules/students/student.routes"));
router.use("/teachers", require("../src/modules/teachers/teacher.routes"));
router.use("/parents", require("../src/modules/parents/parent.routes"));
router.use("/classes", require("../src/modules/classes/class.routes"));
router.use("/subjects", require("../src/modules/subjects/subject.routes"));
router.use("/attendance", require("../src/modules/attendance/attendance.routes"));
router.use("/exams", require("../src/modules/exams/exam.routes"));
router.use("/fees", require("../src/modules/fees/fees.routes"));
router.use("/payroll", require("../src/modules/payroll/payroll.routes"));
router.use("/notices", require("../src/modules/notices/notices.routes"));
router.use("/reports", require("../src/modules/reports/reports.routes"));


router.use("/faculty", require("../src/modules/faculty/dashboard/faculty.dashboard.routes"));
router.use("/faculty/classes",require("../src/modules/faculty/classes/faculty.classes.routes"));
router.use("/faculty/attendance",require("../src/modules/faculty/attendance/faculty.attendance.routes"));
router.use("/faculty/assignments",require("../src/modules/faculty/assignments/faculty.assignments.routes")
);
router.use(
  "/faculty/exams",
  require("../src/modules/faculty/exams/faculty.exams.routes")
);
router.use(
  "/faculty/notices",
  require("../src/modules/faculty/notices/faculty.notices.routes")
);
router.use("/faculty/performance", require("../src/modules/faculty/performance/faculty.performance.routes"));

router.use("/api/student/dashboard", require("../src/modules/student/dashboard/student.dashboard.routes"));
router.use(
  "/api/student/profile",
  require("../src/modules/student/profile/student.profile.routes")
);
router.use(
  "/api/student/attendance",
  require("../src/modules/student/attendance/student.attendance.routes")
);
router.use("/student/results", require("../src/modules/student/results/student.results.routes"));
const studentAssignmentsRoutes = require("../src/modules/student/assignments/student.assignments.routes");
router.use("/student/assignments", studentAssignmentsRoutes);
const studentFeesRoutes = require("../src/modules/student/fees/student.fees.routes");

router.use("/student/fees", require("../src/modules/student/fees"));
router.use(
  "/student/notices",
  require("../src/modules/student/notices/student.notices.routes")
);

router.use("/api/parent/dashboard", require("../src/modules/parent/dashboard/parent.dashboard.routes"));
router.use(
  "/api/parent/profile",
  require("../src/modules/parent/profile/parent.profile.routes")
);
router.use(
  "/api/parent/children",
  require("../src/modules/parent/children/parent.children.routes")
);
router.use(
  "/api/parent/attendance",
  require("../src/modules/parent/attendance/parent.attendance.routes")
);
router.use(
  "/api/parent/fees",
  require("../src/modules/parent/fees/parent.fees.routes")
);


router.use(
  "/api/parent/results",
  require("../src/modules/parent/results/parent.results.routes")
);

router.use(
  "/api/parent/notices",
  require("../src/modules/parent/notices/parent.notices.routes")
);
router.use(
  "/api/parent/assignments",
  require("../src/modules/parent/assignments/parent.assignments.routes")
);

router.use("/auth", require("../src/modules/auth/auth.routes"));





module.exports = router;
