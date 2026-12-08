const formulario = document.getElementById('form-cotizador');
const selectVidrio = document.getElementById('vidrio');
const bloqueEspecial = document.getElementById('bloque-especial');
const detalleEspecial = document.getElementById('detalle-especial');

// 1. Mostrar u ocultar el cuadro de pedido especial
selectVidrio.addEventListener('change', function () {
  if (selectVidrio.value === 'Pedido especial / A medida') {
    bloqueEspecial.style.display = 'flex';
    detalleEspecial.required = true;
  } else {
    bloqueEspecial.style.display = 'none';
    detalleEspecial.required = false;
    detalleEspecial.value = '';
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
  const medios = carrusel.querySelectorAll('img, video');
  let indiceActual = Array.from(medios).findIndex(function (medio) {
    return medio.classList.contains('activa');
  });

  if (indiceActual === -1) indiceActual = 0;

  function mostrarMedio(indice) {
    medios[indiceActual].classList.remove('activa');
    if (medios[indiceActual].tagName === 'VIDEO') {
      medios[indiceActual].pause();
    }

    indiceActual = indice;
    medios[indiceActual].classList.add('activa');
    if (medios[indiceActual].tagName === 'VIDEO') {
      medios[indiceActual].play();
    }
  }

  if (medios.length > 1) {
    setInterval(function () {
      mostrarMedio((indiceActual + 1) % medios.length);
    }, 3000);
  }
});

// 4. Visor en grande (Lightbox) con navegación adelante / atrás
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxVideo = document.getElementById('lightbox-video');
const lightboxCaption = document.getElementById('lightbox-caption');
const btnCerrar = document.getElementById('lightbox-cerrar');
const btnPrev = document.getElementById('lightbox-prev');
const btnNext = document.getElementById('lightbox-next');

// Recopila todas las fotos y videos de la galería en orden
const elementosGaleria = Array.from(
  document.querySelectorAll('.galeria-grid .galeria-item img, .galeria-grid .galeria-item video')
);
let indiceVisor = 0;

function mostrarEnVisor(indice) {
  indiceVisor = (indice + elementosGaleria.length) % elementosGaleria.length;
  const elemento = elementosGaleria[indiceVisor];

  // Pausar video previo si estaba sonando
  lightboxVideo.pause();

  if (elemento.tagName === 'VIDEO') {
    const fuente = elemento.querySelector('source');
    lightboxImg.style.display = 'none';
    lightboxVideo.style.display = 'block';
    lightboxVideo.src = fuente ? fuente.src : elemento.src;
    lightboxVideo.play();
    lightboxCaption.textContent = `${elemento.dataset.titulo || 'Video del trabajo'} (${indiceVisor + 1} / ${elementosGaleria.length})`;
  } else {
    lightboxVideo.style.display = 'none';
    lightboxImg.style.display = 'block';
    lightboxImg.src = elemento.src;
    lightboxImg.alt = elemento.alt;
    lightboxCaption.textContent = `${elemento.alt} (${indiceVisor + 1} / ${elementosGaleria.length})`;
  }

  lightbox.classList.add('abierto');
  lightbox.setAttribute('aria-hidden', 'false');
}

function cerrarVisor() {
  lightbox.classList.remove('abierto');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxVideo.pause();
}

// Abrir el visor al hacer clic en cualquier tarjeta de la galería
document.querySelectorAll('.galeria-grid .galeria-item').forEach(function (tarjeta) {
  tarjeta.addEventListener('click', function () {
    const activo = tarjeta.querySelector('.activa') || tarjeta.querySelector('img, video');
    const indice = elementosGaleria.indexOf(activo);
    if (indice !== -1) {
      mostrarEnVisor(indice);
    }
  });
});

btnPrev.addEventListener('click', function () {
  mostrarEnVisor(indiceVisor - 1);
});

btnNext.addEventListener('click', function () {
  mostrarEnVisor(indiceVisor + 1);
});

btnCerrar.addEventListener('click', cerrarVisor);

// Cerrar al hacer clic en el fondo oscuro
lightbox.addEventListener('click', function (evento) {
  if (evento.target === lightbox) {
    cerrarVisor();
  }
});

// Control con teclado (flechas izquierda/derecha y Escape)
document.addEventListener('keydown', function (evento) {
  if (!lightbox.classList.contains('abierto')) return;
  if (evento.key === 'ArrowRight') mostrarEnVisor(indiceVisor + 1);
  if (evento.key === 'ArrowLeft') mostrarEnVisor(indiceVisor - 1);
  if (evento.key === 'Escape') cerrarVisor();
});