const { validationResult } = require('express-validator');
const { Reservation, Book, User } = require('../models');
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
    const { count, rows } = await Reservation.findAndCountAll({
      where,
      include: [{ model: User, as: 'user', attributes: ['id', 'firstName', 'lastName', 'email'] }, { model: Book, as: 'book' }],
      limit, offset, order: [['reservationDate', 'DESC']],
    });
    res.json({ total: count, page, totalPages: Math.ceil(count / limit), data: rows });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const reservation = await Reservation.findByPk(req.params.id, {
      include: [{ model: User, as: 'user', attributes: ['id', 'firstName', 'lastName', 'email'] }, { model: Book, as: 'book' }],
    });
    if (!reservation) return res.status(404).json({ message: 'Réservation non trouvée.' });
    res.json(reservation);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { bookId, expiryDate } = req.body;
    const userId = req.user.id;
    const book = await Book.findByPk(bookId);
    if (!book) return res.status(404).json({ message: 'Livre non trouvé.' });
    const existing = await Reservation.findOne({ where: { userId, bookId, status: { [Op.in]: ['pending', 'confirmed'] } } });
    if (existing) return res.status(409).json({ message: 'Vous avez déjà une réservation active pour ce livre.' });
    const reservation = await Reservation.create({ userId, bookId, expiryDate, reservationDate: new Date() });
    res.status(201).json(reservation);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const reservation = await Reservation.findByPk(req.params.id);
    if (!reservation) return res.status(404).json({ message: 'Réservation non trouvée.' });
    await reservation.update({ status: req.body.status });
    res.json(reservation);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const reservation = await Reservation.findByPk(req.params.id);
    if (!reservation) return res.status(404).json({ message: 'Réservation non trouvée.' });
    await reservation.destroy();
    res.json({ message: 'Réservation supprimée.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};