const { validationResult } = require('express-validator');
const { User, Role } = require('../models');
const { Op } = require('sequelize');

exports.getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const offset = (page - 1) * limit;
    const where = search ? { [Op.or]: [{ firstName: { [Op.like]: `%${search}%` } }, { lastName: { [Op.like]: `%${search}%` } }, { email: { [Op.like]: `%${search}%` } }] } : {};
    const { count, rows } = await User.findAndCountAll({ where, include: [{ model: Role, as: 'role' }], attributes: { exclude: ['password'] }, limit, offset, order: [['createdAt', 'DESC']] });
    res.json({ total: count, page, totalPages: Math.ceil(count / limit), data: rows });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, { include: [{ model: Role, as: 'role' }], attributes: { exclude: ['password'] } });
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé.' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.update = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé.' });
    const { firstName, lastName, phone, isActive, roleId } = req.body;
    await user.update({ firstName, lastName, phone, isActive, roleId });
    res.json({ message: 'Utilisateur mis à jour.', user });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé.' });
    await user.destroy();
    res.json({ message: 'Utilisateur supprimé.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};