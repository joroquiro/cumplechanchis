/* ---------- Portada ---------- */
function montarFotosPortada() {
  porId("hero-fotos").append(...CONFIG.portada.fotos.map(
    (archivo) => crearImagen(archivo, { diferida: false, alt: fraseDe(archivo) }),
  ));
}

/* ---------- Easter egg 1: título ---------- */
const ESPERA_TOQUES_TITULO = 1200; // milisegundos

function secretoTitulo() {
  const titulo = porId("titulo");
  let toques = 0;
  let temporizador;

  titulo.addEventListener("click", () => {
    toques++;
    reiniciarAnimacion(titulo, "pique");
    clearTimeout(temporizador);
    temporizador = setTimeout(() => { toques = 0; }, ESPERA_TOQUES_TITULO);
    if (toques >= SECRETOS.titulo.toques) {
      toques = 0;
      mostrarMensaje(SECRETOS.titulo);
      descubrir("titulo");
    }
  });
}
