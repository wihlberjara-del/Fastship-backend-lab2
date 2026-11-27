const mongoose = require('mongoose');
const Envio = require('../models/Envio');
const { ESTADOS_VALIDOS } = require('../models/Envio');

// 1. Registrar un nuevo envío
const crearEnvio = async (req, res) => {
  try {
    const { idPedido, remitente, destinatario, direccionEntrega, estado } = req.body;

    const nuevoEnvio = new Envio({
      idPedido,
      remitente,
      destinatario,
      direccionEntrega,
      estado
    });

    const envioGuardado = await nuevoEnvio.save();
    return res.status(201).json({
      mensaje: 'Envío registrado correctamente',
      data: envioGuardado
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        mensaje: 'Ya existe un envío registrado con ese idPedido'
      });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        mensaje: 'Error de validación en los datos del envío',
        errores: Object.values(error.errors).map((e) => e.message)
      });
    }
    return res.status(500).json({
      mensaje: 'Error interno del servidor al registrar el envío',
      error: error.message
    });
  }
};

// 2. Consultar envíos activos (pendiente y en tránsito)
const obtenerEnviosActivos = async (req, res) => {
  try {
    const enviosActivos = await Envio.find({
      estado: { $in: ['pendiente', 'en tránsito'] }
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      total: enviosActivos.length,
      data: enviosActivos
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: 'Error al consultar envíos activos',
      error: error.message
    });
  }
};

// 3. Buscar envío por ID (acepta _id de MongoDB o idPedido)
const obtenerEnvioPorId = async (req, res) => {
  try {
    const { id } = req.params;
    let envio = null;

    if (mongoose.Types.ObjectId.isValid(id)) {
      envio = await Envio.findById(id);
    }

    if (!envio) {
      envio = await Envio.findOne({ idPedido: id });
    }

    if (!envio) {
      return res.status(404).json({
        mensaje: 'Envío no encontrado'
      });
    }

    return res.status(200).json({ data: envio });
  } catch (error) {
    return res.status(500).json({
      mensaje: 'Error al buscar el envío',
      error: error.message
    });
  }
};

// 4. Actualizar el estado del envío
const actualizarEstadoEnvio = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;

    if (!estado || !ESTADOS_VALIDOS.includes(estado)) {
      return res.status(400).json({
        mensaje: `Estado inválido. Valores permitidos: ${ESTADOS_VALIDOS.join(', ')}`
      });
    }

    let envioActualizado = null;

    if (mongoose.Types.ObjectId.isValid(id)) {
      envioActualizado = await Envio.findByIdAndUpdate(
        id,
        { estado },
        { new: true, runValidators: true }
      );
    }

    if (!envioActualizado) {
      envioActualizado = await Envio.findOneAndUpdate(
        { idPedido: id },
        { estado },
        { new: true, runValidators: true }
      );
    }

    if (!envioActualizado) {
      return res.status(404).json({
        mensaje: 'Envío no encontrado para actualizar estado'
      });
    }

    return res.status(200).json({
      mensaje: 'Estado del envío actualizado correctamente',
      data: envioActualizado
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        mensaje: 'Error de validación al actualizar estado',
        errores: Object.values(error.errors).map((e) => e.message)
      });
    }
    return res.status(500).json({
      mensaje: 'Error interno al actualizar el estado del envío',
      error: error.message
    });
  }
};

module.exports = {
  crearEnvio,
  obtenerEnviosActivos,
  obtenerEnvioPorId,
  actualizarEstadoEnvio
};
