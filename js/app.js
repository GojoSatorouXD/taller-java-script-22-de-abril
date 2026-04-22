function init() {
  const contactos = obtenerContactos();
  renderizarContactos(contactos);
}

function validarCampos(data, prefijo = '') {
  let valido = true;

  const mapaErrores = {
    nombre:    { errId: prefijo ? 'editErrorName'     : 'errorName',     etiqueta: 'Nombre'    },
    apellido:  { errId: prefijo ? 'editErrorLastname' : 'errorLastname', etiqueta: 'Apellido'  },
    telefono:  { errId: prefijo ? 'editErrorPhone'    : 'errorPhone',    etiqueta: 'Teléfono'  },
    ciudad:    { errId: prefijo ? 'editErrorCity'     : 'errorCity',     etiqueta: 'Ciudad'    },
    direccion: { errId: prefijo ? 'editErrorAddress'  : 'errorAddress',  etiqueta: 'Dirección' },
  };

  prefijo ? limpiarErroresEdicion() : limpiarErroresFormulario();

  Object.keys(mapaErrores).forEach(key => {
    const valor = data[key]?.trim();
    if (!valor) {
      mostrarError(mapaErrores[key].errId, `${mapaErrores[key].etiqueta} es requerido.`);
      valido = false;
    }
  });

  if (data.telefono?.trim() && !/^\+?[\d\s\-()]{6,}$/.test(data.telefono.trim())) {
    mostrarError(mapaErrores.telefono.errId, 'Ingresa un número de teléfono válido.');
    valido = false;
  }

  return valido;
}

function handleAdd() {
  const data = {
    nombre:    document.getElementById('inputName').value,
    apellido:  document.getElementById('inputLastname').value,
    telefono:  document.getElementById('inputPhone').value,
    ciudad:    document.getElementById('inputCity').value,
    direccion: document.getElementById('inputAddress').value,
    genero:    document.querySelector('input[name="gender"]:checked').value,
  };

  if (!validarCampos(data)) return;

  toggleSpinner(true);
  document.getElementById('btnAdd').disabled = true;

  setTimeout(() => {
    crearContacto(data);
    limpiarFormulario();
    renderizarContactos(obtenerContactos());
    toggleSpinner(false);
    document.getElementById('btnAdd').disabled = false;
  }, 800);
}

function confirmarEliminacion(id) {
  const contacto = obtenerContactoPorId(id);
  if (!contacto) return;

  if (confirm(`¿Estás seguro de que deseas eliminar a ${contacto.nombre} ${contacto.apellido}?`)) {
    toggleSpinner(true);

    setTimeout(() => {
      eliminarContacto(id);
      renderizarContactos(obtenerContactos());
      toggleSpinner(false);
    }, 500);
  }
}

function saveEdit() {
  const id = document.getElementById('editModal').dataset.editId;
  if (!id) return;

  const data = {
    nombre:    document.getElementById('editName').value,
    apellido:  document.getElementById('editLastname').value,
    telefono:  document.getElementById('editPhone').value,
    ciudad:    document.getElementById('editCity').value,
    direccion: document.getElementById('editAddress').value,
    genero:    document.querySelector('input[name="editGender"]:checked').value,
  };

  if (!validarCampos(data, 'edit')) return;

  toggleSpinner(true);
  cerrarModal();

  setTimeout(() => {
    actualizarContacto(id, data);
    renderizarContactos(obtenerContactos());
    toggleSpinner(false);
  }, 600);
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    const modal = document.getElementById('editModal');
    if (!modal.classList.contains('hidden')) {
      saveEdit();
    } else {
      handleAdd();
    }
  }
  if (e.key === 'Escape') {
    cerrarModal();
  }
});

init();
