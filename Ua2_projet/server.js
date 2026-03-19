require('dotenv').config();
const express = require('express');
const { sequelize } = require('./models');

const app = express();
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/roles', require('./routes/roles'));
app.use('/api/authors', require('./routes/authors'));
app.use('/api/publishers', require('./routes/publishers'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/books', require('./routes/books'));
app.use('/api/loans', require('./routes/loans'));
app.use('/api/reservations', require('./routes/reservations'));

app.get('/', (req, res) => {
  res.json({ message: 'Bienvenue sur l\'API Bibliothèque 📚', version: '1.0.0' });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route non trouvée.' });
});

const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true })
  .then(() => {
    console.log('✅ Base de données synchronisée.');
    app.listen(PORT, () => console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`));
  })
  .catch((err) => console.error('❌ Erreur de connexion à la BD:', err));