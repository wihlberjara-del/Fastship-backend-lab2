const mongoose = require('mongoose');

const ESTADOS_VALIDOS = ['pendiente', 'en tránsito', 'entregado'];

const envioSchema = new mongoose.Schema(
  {
    idPedido: {
      type: String,
      required: [true, 'El ID del pedido es obligatorio'],
      unique: true,
      trim: true
    },
    remitente: {
      type: String,
      required: [true, 'El remitente es obligatorio'],
      trim: true
    },
    destinatario: {
      type: String,
      required: [true, 'El destinatario es obligatorio'],
      trim: true
    },
    direccionEntrega: {
      type: String,
      required: [true, 'La dirección de entrega es obligatoria'],
      trim: true
    },
    estado: {
      type: String,
      enum: {
        values: ESTADOS_VALIDOS,
        message: 'Estado no válido. Use: pendiente, en tránsito o entregado'
      },
      default: 'pendiente'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Envio', envioSchema);
module.exports.ESTADOS_VALIDOS = ESTADOS_VALIDOS;
