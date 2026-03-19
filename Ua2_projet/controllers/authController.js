const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const { User, Role } = require('../models');

exports.register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { firstName, lastName, email, password, phone } = req.body;
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ message: 'Cet email est déjà utilisé.' });
    let role = await Role.findOne({ where: { name: 'member' } });
    if (!role) role = await Role.create({ name: 'member', description: 'Membre standard' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ firstName, lastName, email, password: hashed, phone, roleId: role.id });
    res.status(201).json({ message: 'Compte créé avec succès.', userId: user.id });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email }, include: [{ model: Role, as: 'role' }] });
    if (!user) return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    if (!user.isActive) return res.status(403).json({ message: 'Compte désactivé.' });
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role.name },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
    res.json({ message: 'Connexion réussie.', token, user: { id: user.id, firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role.name } });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message });
  }
};

exports.me = async (req, res) => {
  res.json({ user: req.user });
};