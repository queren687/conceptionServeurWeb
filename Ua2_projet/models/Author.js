const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Author = sequelize.define('Author', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  firstName: { type: DataTypes.STRING(100), allowNull: false },
  lastName: { type: DataTypes.STRING(100), allowNull: false },
  nationality: { type: DataTypes.STRING(100) },
  birthDate: { type: DataTypes.DATEONLY },
  bio: { type: DataTypes.TEXT },
}, { timestamps: true });

module.exports = Author;