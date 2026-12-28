/* ---------- Arranque ---------- */
function celebrar() {
  confeti.explosion(220);
  avisar(CONFIG.cierre.aviso);
}

function iniciar() {
  montarMenu();
  montarAccesos();
  montarPie();
  ponerTituloDocumento();
  escribirTextos();
  pintarContador();
  pistas.montarBoton();

  // Cada función se activa solo en la página donde existe su elemento
  if (porId("hero-fotos")) montarFotosPortada();
  if (porId("carta-foto")) montarCarta();
  if (porId("titulo")) secretoTitulo();
  if (porId("capitulos")) montarGaleria();
  if (porId("tarjetas")) montarTarjetas();
  if (porId("favorito-boton")) secretoFavorito();
  if (porId("pastel")) secretoVela();
  if (porId("corona")) secretoCupon();
  activarScroll();
  activarMensaje();

  porId("celebrar")?.addEventListener("click", celebrar);
  porId("contador").addEventListener("click", pistas.abrir);
  if (PAGINA_ACTUAL === 0 && CONFIG.confetiAlCargar) setTimeout(() => confeti.lluvia(), 700);
}

iniciar();
