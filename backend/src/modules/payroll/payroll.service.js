const db = require("../../config/db");

exports.saveSalaryStructure = async (data) => {
  const { teacher_id, basic_salary, allowances, deductions } = data;

  await db.query(
    `
    INSERT INTO salary_structures (teacher_id, basic_salary, allowances, deductions)
    VALUES (?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      basic_salary = ?, allowances = ?, deductions = ?
    `,
    [
      teacher_id,
      basic_salary,
      allowances,
      deductions,
      basic_salary,
      allowances,
      deductions,
    ]
  );
};

exports.getSalaryStructures = async () => {
  const [rows] = await db.query(`
    SELECT 
      ss.teacher_id,
      u.name,
      ss.basic_salary,
      ss.allowances,
      ss.deductions
    FROM salary_structures ss
    JOIN teachers t ON t.id = ss.teacher_id
    JOIN users u ON u.id = t.user_id
  `);
  return rows;
};

exports.generatePayroll = async (month) => {
  const [structures] = await db.query(`
    SELECT teacher_id, basic_salary, allowances, deductions
    FROM salary_structures
  `);

  for (const s of structures) {
    const net = Number(s.basic_salary) + Number(s.allowances) - Number(s.deductions);

    await db.query(
      `
      INSERT INTO payroll (teacher_id, month, net_salary)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE net_salary = ?
      `,
      [s.teacher_id, month, net, net]
    );
  }
};

exports.getPayroll = async () => {
  const [rows] = await db.query(`
    SELECT 
      p.id,
      u.name,
      p.month,
      p.net_salary,
      p.status
      p.paid_on
    FROM payroll p
    JOIN teachers t ON t.id = p.teacher_id
    JOIN users u ON u.id = t.user_id
    ORDER BY p.month DESC
  `);
  return rows;
};

exports.markPaid = async ({ id }) => {
  await db.query(
    `UPDATE payroll SET status='PAID', paid_on=CURDATE() WHERE id=?`,
    [id]
  );
};

exports.deletePayroll = async (id) => {
  await db.query(
    `DELETE FROM payroll WHERE id = ?`,
    [id]
  );
};
