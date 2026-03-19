const { validationResult } = require('express-validator');
const { Loan, Book, User } = require('../models');
const { Op } = require('sequelize');

exports.getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status;
    const userId = req.query.userId;
    const offset = (page - 1) * limit;
    const where = {};
    if (status) where.status = status;
    if (userId) where.userId = userId;
    const { count, rows } = await Loan.findAndCountAll({
      where,
      include: [{ model: User, as: 'user', attributes: ['id', 'firstName', 'lastName', 'email'] }, { model: Book, as: 'book' }],
      limit, offset, order: [['loanDate', 'DESC']],
    });
    res.json({ total: count, page, totalPages: Math.ceil(count / limit), data: rows });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const loan = await Loan.findByPk(req.params.id, {
      include: [{ model: User, as: 'user', attributes: ['id', 'firstName', 'lastName', 'email'] }, { model: Book, as: 'book' }],
    });
    if (!loan) return res.status(404).json({ message: 'Prêt non trouvé.' });
    res.json(loan);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { userId, bookId, dueDate } = req.body;
    const book = await Book.findByPk(bookId);
    if (!book) return res.status(404).json({ message: 'Livre non trouvé.' });
    if (book.availableCopies < 1) return res.status(400).json({ message: 'Aucune copie disponible.' });
    const loan = await Loan.create({ userId, bookId, dueDate, loanDate: new Date() });
    await book.update({ availableCopies: book.availableCopies - 1 });
    res.status(201).json(loan);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const loan = await Loan.findByPk(req.params.id, { include: [{ model: Book, as: 'book' }] });
    if (!loan) return res.status(404).json({ message: 'Prêt non trouvé.' });
    if (loan.status === 'returned') return res.status(400).json({ message: 'Ce livre a déjà été retourné.' });
    await loan.update({ status: 'returned', returnDate: new Date() });
    await loan.book.update({ availableCopies: loan.book.availableCopies + 1 });
    res.json({ message: 'Retour enregistré avec succès.', loan });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const loan = await Loan.findByPk(req.params.id);
    if (!loan) return res.status(404).json({ message: 'Prêt non trouvé.' });
    await loan.destroy();
    res.json({ message: 'Prêt supprimé.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};