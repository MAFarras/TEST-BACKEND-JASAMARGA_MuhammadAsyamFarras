const { Employee, EmployeeProfile, Education, EmployeeFamily } = require('../models');

exports.getAll = async (req, res) => {
  const data = await Employee.findAll();
  res.json(data);
};

exports.getById = async (req, res) => {
  const data = await Employee.findByPk(req.params.id);
  res.json(data);
};

exports.getDetail = async (req, res) => {
  try {
    const data = await Employee.findOne({
      where: { id: req.params.id },
      include: [
        {
          model: EmployeeProfile
        },
        {
          model: Education
        },
        {
          model: EmployeeFamily
        }
      ]
    });

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

exports.create = async (req, res) => {
  const data = await Employee.create(req.body);
  res.json(data);
};

exports.update = async (req, res) => {
  await Employee.update(req.body, {
    where: { id: req.params.id }
  });
  res.json({ message: 'Updated' });
};

exports.delete = async (req, res) => {
  try {
    const deleted = await Employee.destroy({
      where: { id: req.params.id }
    });

    if (!deleted) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json({ message: 'Employee dan semua relasi berhasil dihapus' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};