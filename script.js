// Pestañas «Quiero aprender» y «Quiero enseñar»: cambian el texto y la captura.
const pestanas = [...document.querySelectorAll('[role="tab"]')];
const contenidos = [...document.querySelectorAll('[data-captura]')];

function mostrar(pestana) {
  const panel = document.getElementById(pestana.getAttribute('aria-controls'));
  for (const otra of pestanas) {
    const activa = otra === pestana;
    otra.setAttribute('aria-selected', activa);
    otra.tabIndex = activa ? 0 : -1;
  }
  for (const contenido of contenidos) {
    contenido.hidden = contenido.dataset.captura !== panel.dataset.captura;
  }
}

pestanas.forEach((pestana, indice) => {
  pestana.addEventListener('click', () => mostrar(pestana));
  // Con el teclado se cambia de pestaña con las flechas.
  pestana.addEventListener('keydown', (evento) => {
    const paso = { ArrowRight: 1, ArrowLeft: -1 }[evento.key];
    if (!paso) return;
    const siguiente = pestanas[(indice + paso + pestanas.length) % pestanas.length];
    mostrar(siguiente);
    siguiente.focus();
  });
});

mostrar(pestanas[0]);

// El texto debajo del botón avisa qué sigue, o que la aplicación no sirve en ese equipo.
const boton = document.getElementById('descargar');
const aviso = document.getElementById('aviso');

if (!/Windows/i.test(navigator.userAgent)) {
  aviso.textContent =
    'Esta aplicación es para computadoras con Windows 10 u 11. Abre esta página desde una para descargarla.';
}

boton.addEventListener('click', () => {
  const enlace = document.createElement('a');
  enlace.href = '#instalar';
  enlace.textContent = 'Mira cómo abrirla';
  aviso.replaceChildren('Tu descarga está en camino. ', enlace, '.');
});

// Desplazamiento suave con Lenis, también en los enlaces del menú.
// Si la persona pidió menos movimiento en Windows, Lenis lo respeta solo.
new Lenis({ autoRaf: true, anchors: true });
