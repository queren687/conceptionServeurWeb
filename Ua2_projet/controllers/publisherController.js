const { validationResult } = require('express-validator');
const { Publisher, Book } = require('../models');
const { Op } = require('sequelize');

exports.getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const offset = (page - 1) * limit;
    const where = search ? { name: { [Op.like]: `%${search}%` } } : {};
    const { count, rows } = await Publisher.findAndCountAll({ where, limit, offset, order: [['name', 'ASC']] });
    res.json({ total: count, page, totalPages: Math.ceil(count / limit), data: rows });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const publisher = await Publisher.findByPk(req.params.id, { include: [{ model: Book, as: 'books' }] });
    if (!publisher) return res.status(404).json({ message: 'Éditeur non trouvé.' });
    res.json(publisher);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const publisher = await Publisher.create(req.body);
    res.status(201).json(publisher);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.update = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const publisher = await Publisher.findByPk(req.params.id);
    if (!publisher) return res.status(404).json({ message: 'Éditeur non trouvé.' });
    await publisher.update(req.body);
    res.json(publisher);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const publisher = await Publisher.findByPk(req.params.id);
    if (!publisher) return res.status(404).json({ message: 'Éditeur non trouvé.' });
    await publisher.destroy();
    res.json({ message: 'Éditeur supprimé.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};