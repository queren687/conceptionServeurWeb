const sequelize = require('../config/database');
const Role = require('./Role');
const User = require('./User');
const Author = require('./Author');
const Publisher = require('./Publisher');
const Category = require('./Category');
const Book = require('./Book');
const Loan = require('./Loan');
const Reservation = require('./Reservation');

User.belongsTo(Role, { foreignKey: 'roleId', as: 'role' });
Role.hasMany(User, { foreignKey: 'roleId', as: 'users' });

Book.belongsTo(Author, { foreignKey: 'authorId', as: 'author' });
Author.hasMany(Book, { foreignKey: 'authorId', as: 'books' });

Book.belongsTo(Publisher, { foreignKey: 'publisherId', as: 'publisher' });
Publisher.hasMany(Book, { foreignKey: 'publisherId', as: 'books' });

Book.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });
Category.hasMany(Book, { foreignKey: 'categoryId', as: 'books' });

Loan.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Loan, { foreignKey: 'userId', as: 'loans' });
Loan.belongsTo(Book, { foreignKey: 'bookId', as: 'book' });
Book.hasMany(Loan, { foreignKey: 'bookId', as: 'loans' });

Reservation.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Reservation, { foreignKey: 'userId', as: 'reservations' });
Reservation.belongsTo(Book, { foreignKey: 'bookId', as: 'book' });
Book.hasMany(Reservation, { foreignKey: 'bookId', as: 'reservations' });

module.exports = { sequelize, Role, User, Author, Publisher, Category, Book, Loan, Reservation };