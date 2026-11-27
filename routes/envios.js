const express = require('express');
const router = express.Router();
const {
  crearEnvio,
  obtenerEnviosActivos,
  obtenerEnvioPorId,
  actualizarEstadoEnvio
} = require('../controllers/enviosController');


router.post('/', crearEnvio);


router.get('/activos', obtenerEnviosActivos);


router.get('/:id', obtenerEnvioPorId);


router.patch('/:id/estado', actualizarEstadoEnvio);

module.exports = router;
