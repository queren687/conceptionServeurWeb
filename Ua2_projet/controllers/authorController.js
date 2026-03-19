const { validationResult } = require('express-validator');
const { Author, Book } = require('../models');
const { Op } = require('sequelize');

exports.getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const offset = (page - 1) * limit;
    const where = search ? { [Op.or]: [{ firstName: { [Op.like]: `%${search}%` } }, { lastName: { [Op.like]: `%${search}%` } }] } : {};
    const { count, rows } = await Author.findAndCountAll({ where, limit, offset, order: [['lastName', 'ASC']] });
    res.json({ total: count, page, totalPages: Math.ceil(count / limit), data: rows });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const author = await Author.findByPk(req.params.id, { include: [{ model: Book, as: 'books' }] });
    if (!author) return res.status(404).json({ message: 'Auteur non trouvé.' });
    res.json(author);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const author = await Author.create(req.body);
    res.status(201).json(author);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.update = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const author = await Author.findByPk(req.params.id);
    if (!author) return res.status(404).json({ message: 'Auteur non trouvé.' });
    await author.update(req.body);
    res.json(author);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const author = await Author.findByPk(req.params.id);
    if (!author) return res.status(404).json({ message: 'Auteur non trouvé.' });
    await author.destroy();
    res.json({ message: 'Auteur supprimé.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};