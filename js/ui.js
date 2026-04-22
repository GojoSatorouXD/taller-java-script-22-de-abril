function renderizarContactos(contactos) {
  const lista = document.getElementById('contactList');
  lista.innerHTML = '';

  if (contactos.length === 0) {
    lista.innerHTML = '<p style="text-align:center; color:#fff; opacity:0.7; padding:16px;">Aún no hay contactos. ¡Agrega uno arriba!</p>';
    return;
  }

  contactos.forEach(contacto => {
    const card = document.createElement('div');
    card.classList.add('contact-card');
    card.dataset.id = contacto.id;

    const iconoGenero = contacto.genero === 'female' ? '👩' : '👨';

    card.innerHTML = `
      <div class="contact-info">
        <span class="gender-icon">${iconoGenero}</span>
        <span>${contacto.nombre} ${contacto.apellido} – ${contacto.ciudad}</span>
      </div>
      <div class="contact-actions">
        <button class="btn-edit-contact" title="Editar" onclick="abrirModalEdicion('${contacto.id}')">
          <i class="fa-solid fa-file-pen"></i>
        </button>
        <button class="btn-delete-contact" title="Eliminar" onclick="confirmarEliminacion('${contacto.id}')">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;

    lista.appendChild(card);
  });
}

function toggleSpinner(mostrar) {
  const spinner = document.getElementById('spinner');
  if (mostrar) {
    spinner.classList.remove('hidden');
  } else {
    spinner.classList.add('hidden');
  }
}

function limpiarFormulario() {
  document.getElementById('inputName').value = '';
  document.getElementById('inputLastname').value = '';
  document.getElementById('inputPhone').value = '';
  document.getElementById('inputCity').value = '';
  document.getElementById('inputAddress').value = '';
  document.querySelector('input[name="gender"][value="female"]').checked = true;
  limpiarErroresFormulario();
}

function limpiarErroresFormulario() {
  ['errorName', 'errorLastname', 'errorPhone', 'errorCity', 'errorAddress'].forEach(id => {
    document.getElementById(id).textContent = '';
  });
}

function mostrarError(fieldId, mensaje) {
  document.getElementById(fieldId).textContent = mensaje;
}

function abrirModalEdicion(id) {
  const contacto = obtenerContactoPorId(id);
  if (!contacto) return;

  document.getElementById('editName').value = contacto.nombre;
  document.getElementById('editLastname').value = contacto.apellido;
  document.getElementById('editPhone').value = contacto.telefono;
  document.getElementById('editCity').value = contacto.ciudad;
  document.getElementById('editAddress').value = contacto.direccion;

  const radios = document.querySelectorAll('input[name="editGender"]');
  radios.forEach(r => { r.checked = r.value === contacto.genero; });

  document.getElementById('editModal').dataset.editId = id;

  limpiarErroresEdicion();
  document.getElementById('editModal').classList.remove('hidden');
}

function cerrarModal() {
  document.getElementById('editModal').classList.add('hidden');
}

function limpiarErroresEdicion() {
  ['editErrorName', 'editErrorLastname', 'editErrorPhone', 'editErrorCity', 'editErrorAddress'].forEach(id => {
    document.getElementById(id).textContent = '';
  });
}

document.getElementById('editModal').addEventListener('click', function(e) {
  if (e.target === this) cerrarModal();
});
