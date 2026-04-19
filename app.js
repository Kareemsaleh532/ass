const express = require('express');
const { sequelize } = require('./models');
const authorRoutes = require('./routes/authorRoutes');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/api/authors', authorRoutes);
app.use('/api/books', bookRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Author & Books API',
    endpoints: {
      authors: '/api/authors',
      books: '/api/books',
    },
  });
});

// Start server & sync database
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

startServer();
