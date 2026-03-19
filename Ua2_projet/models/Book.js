const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Book = sequelize.define('Book', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING(200), allowNull: false },
  isbn: { type: DataTypes.STRING(20), unique: true },
  publishedYear: { type: DataTypes.INTEGER },
  totalCopies: { type: DataTypes.INTEGER, defaultValue: 1 },
  availableCopies: { type: DataTypes.INTEGER, defaultValue: 1 },
  description: { type: DataTypes.TEXT },
}, { timestamps: true });

module.exports = Book;