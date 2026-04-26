const { EmployeeFamily } = require('../models');

exports.getAll = async (req, res) => {
  res.json(await EmployeeFamily.findAll());
};

exports.create = async (req, res) => {
  res.json(await EmployeeFamily.create(req.body));
};

exports.update = async (req, res) => {
  await EmployeeFamily.update(req.body, {
    where: { id: req.params.id }
  });
  res.json({ message: 'Updated' });
};

exports.delete = async (req, res) => {
  await EmployeeFamily.destroy({
    where: { id: req.params.id }
  });
  res.json({ message: 'Deleted' });
};