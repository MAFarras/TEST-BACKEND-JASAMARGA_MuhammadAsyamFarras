const { Education } = require('../models');

exports.getAll = async (req, res) => {
  res.json(await Education.findAll());
};

exports.create = async (req, res) => {
  res.json(await Education.create(req.body));
};

exports.update = async (req, res) => {
  await Education.update(req.body, {
    where: { id: req.params.id }
  });
  res.json({ message: 'Updated' });
};

exports.delete = async (req, res) => {
  await Education.destroy({
    where: { id: req.params.id }
  });
  res.json({ message: 'Deleted' });
};