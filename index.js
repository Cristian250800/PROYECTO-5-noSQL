const express = require('express');
const { connectDB } = require('./utils/db');
const movieRoutes = require('./routes/movie.routes');

const server = express();
const PORT = 3000;

connectDB();

server.use(express.json());

// Rutas
server.use('/movies', movieRoutes);


server.get('/', (req, res) => {
  res.send('Bienvenido a la API de Movies 🚀');
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
