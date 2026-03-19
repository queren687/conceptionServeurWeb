const { validationResult } = require('express-validator');
const { Category, Book } = require('../models');
const { Op } = require('sequelize');

exports.getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const offset = (page - 1) * limit;
    const where = search ? { name: { [Op.like]: `%${search}%` } } : {};
    const { count, rows } = await Category.findAndCountAll({ where, limit, offset, order: [['name', 'ASC']] });
    res.json({ total: count, page, totalPages: Math.ceil(count / limit), data: rows });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id, { include: [{ model: Book, as: 'books' }] });
    if (!category) return res.status(404).json({ message: 'Catégorie non trouvée.' });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { name, description } = req.body;
    const existing = await Category.findOne({ where: { name } });
    if (existing) return res.status(409).json({ message: 'Cette catégorie existe déjà.' });
    const category = await Category.create({ name, description });
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.update = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ message: 'Catégorie non trouvée.' });
    await category.update(req.body);
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ message: 'Catégorie non trouvée.' });
    await category.destroy();
    res.json({ message: 'Catégorie supprimée.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};