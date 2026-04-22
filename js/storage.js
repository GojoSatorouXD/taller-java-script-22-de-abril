const STORAGE_KEY = 'contactos';

function obtenerContactos() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function guardarContactos(contactos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contactos));
}

function crearContacto(contacto) {
  const contactos = obtenerContactos();
  const nuevoContacto = {
    id: Date.now().toString(),
    ...contacto
  };
  contactos.push(nuevoContacto);
  guardarContactos(contactos);
  return nuevoContacto;
}

function actualizarContacto(id, datosActualizados) {
  const contactos = obtenerContactos();
  const index = contactos.findIndex(c => c.id === id);
  if (index === -1) return null;
  contactos[index] = { ...contactos[index], ...datosActualizados };
  guardarContactos(contactos);
  return contactos[index];
}

function eliminarContacto(id) {
  const contactos = obtenerContactos();
  const filtrados = contactos.filter(c => c.id !== id);
  if (filtrados.length === contactos.length) return false;
  guardarContactos(filtrados);
  return true;
}

function obtenerContactoPorId(id) {
  return obtenerContactos().find(c => c.id === id) || null;
}
