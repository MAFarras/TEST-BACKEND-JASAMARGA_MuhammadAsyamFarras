const { EmployeeProfile } = require('../models');

exports.getAll = async (req, res) => {
  res.json(await EmployeeProfile.findAll());
};

exports.create = async (req, res) => {
  res.json(await EmployeeProfile.create(req.body));
};

exports.update = async (req, res) => {
  await EmployeeProfile.update(req.body, {
    where: { employee_id: req.params.id }
  });
  res.json({ message: 'Updated' });
};

exports.delete = async (req, res) => {
  await EmployeeProfile.destroy({
    where: { id: req.params.id }
  });
  res.json({ message: 'Deleted' });
};