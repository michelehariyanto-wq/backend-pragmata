const express = require('express');
const cors = require('cors');
const movieRoutes = require('./routes/movie');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/movies', movieRoutes);

// Base route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Movie API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: err.message 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`API Documentation:`);
  console.log(`GET    /api/movies              - Get all movies`);
  console.log(`GET    /api/movies/search       - Search by judul or sutradara`);
  console.log(`GET    /api/movies/:id          - Get movie by ID`);
  console.log(`POST   /api/movies              - Create new movie`);
  console.log(`PUT    /api/movies/:id          - Update movie by ID`);
  console.log(`DELETE /api/movies/:id          - Delete movie by ID`);
});
