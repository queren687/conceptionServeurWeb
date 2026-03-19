const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Publisher = sequelize.define('Publisher', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(150), allowNull: false },
  address: { type: DataTypes.STRING(255) },
  email: { type: DataTypes.STRING(150) },
  phone: { type: DataTypes.STRING(20) },
  website: { type: DataTypes.STRING(200) },
}, { timestamps: true });

module.exports = Publisher;