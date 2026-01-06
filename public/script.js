function soloNumeros(input) {
  input.value = input.value.replace(/[^0-9]/g, '');
}

function guardar() {
  const remito = document.getElementById('remito').value.trim();
  const dni = document.getElementById('dni').value.trim();

  if (!/^\d{12}$/.test(remito)) {
    alert("El remito debe tener 12 números");
    return;
  }

  if (!/^\d{7,8}$/.test(dni)) {
    alert("DNI inválido");
    return;
  }

  if (!confirm("¿Estás seguro de guardar este remito?")) {
    return;
  }

  fetch('/guardar', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ remito, dni })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.mensaje || data.error);
    document.getElementById('remito').value = '';
    document.getElementById('dni').value = '';
  })
  .catch(err => {
    console.error(err);
    alert("Error al guardar");
  });
}

function exportar() {
  const desde = document.getElementById('desde').value;
  const hasta = document.getElementById('hasta').value;

  if (!desde || !hasta) {
    alert("Seleccioná ambas fechas");
    return;
  }

  window.location.href = `/exportar?desde=${desde}&hasta=${hasta}`;
}
