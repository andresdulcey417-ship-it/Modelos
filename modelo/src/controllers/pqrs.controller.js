const pqrsModel = require('../models/pqrs.model');

function getAll(req, res) {
  try {
    const pqrs = pqrsModel.getAll();
    res.status(200).json(pqrs);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener las PQRS', error: error.message });
  }
}

function getById(req, res) {
  try {
    const id = parseInt(req.params.id);
    const pqrs = pqrsModel.getById(id);
    if (!pqrs) {
      return res.status(404).json({ mensaje: `PQRS con id ${id} no encontrada` });
    }
    res.status(200).json(pqrs);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener la PQRS', error: error.message });
  }
}

function create(req, res) {
  try {
    const { tipo, descripcion, estado } = req.body;
    if (!tipo || !descripcion) {
      return res.status(400).json({ mensaje: 'Los campos tipo y descripcion son obligatorios' });
    }
    const nuevaPqrs = pqrsModel.create({ tipo, descripcion, estado });
    res.status(201).json({ mensaje: 'PQRS creada exitosamente', pqrs: nuevaPqrs });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear la PQRS', error: error.message });
  }
}

function update(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { tipo, descripcion, estado } = req.body;
    if (!tipo || !descripcion) {
      return res.status(400).json({ mensaje: 'Los campos tipo y descripcion son obligatorios' });
    }
    const pqrsActualizada = pqrsModel.update(id, { tipo, descripcion, estado });
    if (!pqrsActualizada) {
      return res.status(404).json({ mensaje: `PQRS con id ${id} no encontrada` });
    }
    res.status(200).json({ mensaje: 'PQRS actualizada exitosamente', pqrs: pqrsActualizada });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar la PQRS', error: error.message });
  }
}

function remove(req, res) {
  try {
    const id = parseInt(req.params.id);
    const eliminada = pqrsModel.remove(id);
    if (!eliminada) {
      return res.status(404).json({ mensaje: `PQRS con id ${id} no encontrada` });
    }
    res.status(200).json({ mensaje: `PQRS con id ${id} eliminada exitosamente` });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar la PQRS', error: error.message });
  }
}

module.exports = { getAll, getById, create, update, remove };
