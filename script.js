const formulario = document.getElementById('form-cotizador');
const selectVidrio = document.getElementById('vidrio');
const bloqueEspecial = document.getElementById('bloque-especial');
const detalleEspecial = document.getElementById('detalle-especial');

// 1. Mostrar u ocultar el cuadro de pedido especial según lo que elija el cliente
selectVidrio.addEventListener('change', function () {
  if (selectVidrio.value === 'Pedido especial / A medida') {
    bloqueEspecial.style.display = 'flex';
    detalleEspecial.required = true;
  } else {
    bloqueEspecial.style.display = 'none';
    detalleEspecial.required = false;
    detalleEspecial.value = ''; // Limpia el texto si cambia de opción
  }
});

// 2. Enviar la cotización ordenada a WhatsApp
formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();

  const tipo = document.getElementById('tipo').value;
  const modelo = document.getElementById('modelo').value;
  const vidrio = selectVidrio.value;
  const modalidad = document.getElementById('modalidad').value;

  const telefono = '56997178555';

  let mensaje = `Hola Parabrisas Melipilla, quiero cotizar un vidrio:%0A` +
    `• *Tipo:* ${encodeURIComponent(tipo)}%0A` +
    `• *Marca/Modelo/Año:* ${encodeURIComponent(modelo)}%0A` +
    `• *Vidrio requerido:* ${encodeURIComponent(vidrio)}%0A`;

  // Si eligió pedido especial, agregamos el detalle al mensaje
  if (vidrio === 'Pedido especial / A medida' && detalleEspecial.value.trim() !== '') {
    mensaje += `• *Detalle especial:* ${encodeURIComponent(detalleEspecial.value.trim())}%0A`;
  }

  mensaje += `• *Modalidad:* ${encodeURIComponent(modalidad)}`;

  const urlWhatsApp = `https://wa.me/${telefono}?text=${mensaje}`;
  window.open(urlWhatsApp, '_blank');
});
// 3. Carrusel automático para las tarjetas de la galería
const carruseles = document.querySelectorAll('.carrusel');

carruseles.forEach(function (carrusel) {
  const imagenes = carrusel.querySelectorAll('img');
  let indiceActual = 0;

  // Solo activa el cambio automático si hay más de 1 imagen
  if (imagenes.length > 1) {
    setInterval(function () {
      // Oculta la imagen actual
      imagenes[indiceActual].classList.remove('activa');
      
      // Pasa a la siguiente (y vuelve a 0 cuando llega al final)
      indiceActual = (indiceActual + 1) % imagenes.length;
      
      // Muestra la nueva imagen
      imagenes[indiceActual].classList.add('activa');
    }, 4000); // 4000 milisegundos = 4 segundos
  }
});