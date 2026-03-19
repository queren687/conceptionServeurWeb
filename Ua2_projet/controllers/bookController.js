const { validationResult } = require('express-validator');
const { Book, Author, Publisher, Category } = require('../models');
const { Op } = require('sequelize');

exports.getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const categoryId = req.query.categoryId;
    const authorId = req.query.authorId;
    const offset = (page - 1) * limit;
    const where = {};
    if (search) where.title = { [Op.like]: `%${search}%` };
    if (categoryId) where.categoryId = categoryId;
    if (authorId) where.authorId = authorId;
    const { count, rows } = await Book.findAndCountAll({
      where,
      include: [{ model: Author, as: 'author' }, { model: Publisher, as: 'publisher' }, { model: Category, as: 'category' }],
      limit, offset, order: [['title', 'ASC']],
    });
    res.json({ total: count, page, totalPages: Math.ceil(count / limit), data: rows });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id, {
      include: [{ model: Author, as: 'author' }, { model: Publisher, as: 'publisher' }, { model: Category, as: 'category' }],
    });
    if (!book) return res.status(404).json({ message: 'Livre non trouvé.' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { title, isbn, publishedYear, totalCopies, description, authorId, publisherId, categoryId } = req.body;
    const book = await Book.create({ title, isbn, publishedYear, totalCopies, availableCopies: totalCopies, description, authorId, publisherId, categoryId });
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.update = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ message: 'Livre non trouvé.' });
    await book.update(req.body);
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ message: 'Livre non trouvé.' });
    await book.destroy();
    res.json({ message: 'Livre supprimé.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};