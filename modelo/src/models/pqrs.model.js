const pqrsList = [
  { id: 1, tipo: 'Petición', descripcion: 'Solicitud de certificado laboral', estado: 'Pendiente' },
  { id: 2, tipo: 'Queja', descripcion: 'Mala atención en la oficina de servicios', estado: 'En revisión' },
  { id: 3, tipo: 'Reclamo', descripcion: 'Cobro duplicado en factura', estado: 'Resuelto' }
];

let nextId = 4;

function getAll() {
  return pqrsList;
}

function getById(id) {
  return pqrsList.find(item => item.id === id) || null;
}

function create(data) {
  const newPqrs = { id: nextId++, ...data, estado: data.estado || 'Pendiente' };
  pqrsList.push(newPqrs);
  return newPqrs;
}

function update(id, data) {
  const index = pqrsList.findIndex(item => item.id === id);
  if (index === -1) return null;
  pqrsList[index] = { ...pqrsList[index], ...data, id };
  return pqrsList[index];
}

function remove(id) {
  const index = pqrsList.findIndex(item => item.id === id);
  if (index === -1) return false;
  pqrsList.splice(index, 1);
  return true;
}

module.exports = { getAll, getById, create, update, remove };
