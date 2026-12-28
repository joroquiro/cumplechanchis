/* ---------- Textos de cada página ---------- */
function ponerTituloDocumento() {
  const tituloSitio = completar(CONFIG.portada.titulo);
  document.title = PAGINA_ACTUAL ? `${CONFIG.paginas[PAGINA_ACTUAL].titulo} | ${tituloSitio}` : tituloSitio;
}

function escribirTextos() {
  const { portada, carta, galeria, razones, cierre } = CONFIG;
  const textosPorId = {
    "titulo": portada.titulo,
    "subtitulo": portada.subtitulo,
    "empezar": portada.boton,
    "recorrido-titulo": CONFIG.tituloRecorrido,
    "carta-titulo": carta.titulo,
    "carta-despedida": carta.despedida,
    "galeria-titulo": galeria.titulo,
    "galeria-texto": galeria.texto,
    "razones-titulo": razones.titulo,
    "razones-texto": razones.texto,
    "favorito-titulo": SECRETOS.favorito.tituloSeccion,
    "favorito-boton": SECRETOS.favorito.boton,
    "deseo-titulo": SECRETOS.vela.tituloSeccion,
    "deseo-texto": SECRETOS.vela.texto,
    "cierre-titulo": cierre.titulo,
    "cierre-firma": cierre.firma,
    "celebrar": cierre.boton,
    "mensaje-cerrar": SECRETOS.botonCerrar,
  };
  for (const [id, texto] of Object.entries(textosPorId)) {
    const elemento = porId(id); // cada página solo tiene algunos
    if (elemento) escribir(elemento, texto);
  }
}
