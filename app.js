require('dotenv').config();
const express = require('express');
const conectarDB = require('./config/db');
const enviosRoutes = require('./routes/envios');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());


conectarDB();


app.get('/', (req, res) => {
  res.json({ mensaje: 'API FastShip operativa' });
});


app.use('/api/envios', enviosRoutes);


app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ mensaje: 'Error interno del servidor' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
