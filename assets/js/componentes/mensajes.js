/* ---------- Avisos y mensajes ---------- */
const DURACION_AVISO = 4500; // milisegundos

document.body.insertAdjacentHTML("beforeend", `
  <dialog class="mensaje" id="mensaje" aria-labelledby="mensaje-titulo">
    <div class="mensaje__caja">
      <p class="mensaje__emoji" id="mensaje-emoji" aria-hidden="true"></p>
      <h2 id="mensaje-titulo"></h2>
      <p id="mensaje-texto"></p>
      <p class="mensaje__letra" id="mensaje-letra"></p>
      <button type="button" class="boton" id="mensaje-cerrar"></button>
    </div>
  </dialog>
  <div class="aviso" id="aviso" popover="manual" role="status"></div>`);

let temporizadorAviso;

function avisar(texto) {
  const aviso = escribir(porId("aviso"), texto);
  ponerEncima(aviso);
  reiniciarAnimacion(aviso, "mostrar");
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => quitarDeEncima(aviso), DURACION_AVISO);
}

function mostrarMensaje({ emoji, encabezado, texto, letraChica = "" }, clase = "") {
  const mensaje = porId("mensaje");
  if (mensaje.open) return;
  mensaje.className = `mensaje ${clase}`;
  porId("mensaje-emoji").textContent = emoji;
  escribir(porId("mensaje-titulo"), encabezado);
  escribir(porId("mensaje-texto"), texto);
  escribir(porId("mensaje-letra"), letraChica);
  mensaje.showModal();
}

function activarMensaje() {
  const mensaje = porId("mensaje");
  porId("mensaje-cerrar").addEventListener("click", () => mensaje.close());
  mensaje.addEventListener("click", (evento) => { if (evento.target === mensaje) mensaje.close(); });
}
