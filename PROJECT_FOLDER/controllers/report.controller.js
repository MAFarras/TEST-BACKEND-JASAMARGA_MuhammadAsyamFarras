const { sequelize } = require('../models');

exports.getEmployeeReport = async (req, res) => {
  try {
    const result = await sequelize.query(`
      SELECT 
        e.id AS employee_id,
        e.nik,
        e.name,
        e.is_active,
        ep.gender,

        CONCAT(EXTRACT(YEAR FROM AGE(ep.date_of_birth)), ' Years Old') AS age,

        ed.name AS school_name,
        ed.level,

        COALESCE(f.family_data, '-') AS family_data

      FROM employee e

      LEFT JOIN employee_profile ep 
        ON ep.employee_id = e.id

      LEFT JOIN education ed 
        ON ed.employee_id = e.id

      LEFT JOIN (
        SELECT 
          employee_id,
          CONCAT(
            COUNT(CASE WHEN relation_status = 'Suami' THEN 1 END), ' Suami & ',
            COUNT(CASE WHEN relation_status = 'Istri' THEN 1 END), ' Istri & ',
            COUNT(CASE WHEN relation_status IN ('Anak', 'Anak Sambung') THEN 1 END), ' Anak'
          ) AS family_data
        FROM employee_family
        GROUP BY employee_id
      ) f ON f.employee_id = e.id
    `);

    res.json(result[0]);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};