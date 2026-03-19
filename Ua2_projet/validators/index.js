const { body } = require('express-validator');

exports.registerValidator = [
  body('firstName').notEmpty().withMessage('Le prénom est requis.'),
  body('lastName').notEmpty().withMessage('Le nom est requis.'),
  body('email').isEmail().withMessage('Email invalide.'),
  body('password').isLength({ min: 6 }).withMessage('Le mot de passe doit avoir au moins 6 caractères.'),
];

exports.loginValidator = [
  body('email').isEmail().withMessage('Email invalide.'),
  body('password').notEmpty().withMessage('Le mot de passe est requis.'),
];

exports.roleValidator = [
  body('name').notEmpty().withMessage('Le nom du rôle est requis.'),
];

exports.userUpdateValidator = [
  body('firstName').optional().notEmpty().withMessage('Le prénom ne peut pas être vide.'),
  body('lastName').optional().notEmpty().withMessage('Le nom ne peut pas être vide.'),
  body('email').optional().isEmail().withMessage('Email invalide.'),
];

exports.authorValidator = [
  body('firstName').notEmpty().withMessage('Le prénom est requis.'),
  body('lastName').notEmpty().withMessage('Le nom est requis.'),
  body('birthDate').optional().isDate().withMessage('Date de naissance invalide.'),
];

exports.publisherValidator = [
  body('name').notEmpty().withMessage('Le nom de l\'éditeur est requis.'),
  body('email').optional().isEmail().withMessage('Email invalide.'),
];

exports.categoryValidator = [
  body('name').notEmpty().withMessage('Le nom de la catégorie est requis.'),
];

exports.bookValidator = [
  body('title').notEmpty().withMessage('Le titre est requis.'),
  body('isbn').optional().isLength({ min: 10, max: 20 }).withMessage('ISBN invalide.'),
  body('totalCopies').optional().isInt({ min: 1 }).withMessage('Le nombre de copies doit être >= 1.'),
  body('authorId').notEmpty().withMessage('L\'auteur est requis.'),
  body('categoryId').notEmpty().withMessage('La catégorie est requise.'),
];

exports.loanValidator = [
  body('userId').notEmpty().withMessage('L\'utilisateur est requis.'),
  body('bookId').notEmpty().withMessage('Le livre est requis.'),
  body('dueDate').isDate().withMessage('La date de retour prévue est requise.'),
];

exports.reservationValidator = [
  body('bookId').notEmpty().withMessage('Le livre est requis.'),
  body('expiryDate').isDate().withMessage('La date d\'expiration est requise.'),
];

exports.reservationStatusValidator = [
  body('status').isIn(['pending', 'confirmed', 'cancelled', 'completed']).withMessage('Statut invalide.'),
];