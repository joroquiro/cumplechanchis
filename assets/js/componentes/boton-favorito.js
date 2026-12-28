/* ---------- Easter egg 4: botón juguetón ---------- */
const PAUSA_ENTRE_ESCAPES = 300; // milisegundos

function secretoFavorito() {
  const zona = porId("favorito-zona");
  const boton = porId("favorito-boton");
  const { escapes, botonFinal } = SECRETOS.favorito;
  let intentos = 0;
  let ultimoEscape = 0;
  let lado = 1;

  const seRindio = () => intentos >= escapes.length;
  const acabaDeEscapar = () => performance.now() - ultimoEscape < PAUSA_ENTRE_ESCAPES;

  function moverBoton() {
    lado *= -1; // alterna de lado para que siempre se note el salto
    const maximoX = (zona.clientWidth - boton.offsetWidth) / 2;
    const maximoY = (zona.clientHeight - boton.offsetHeight) / 2;
    const x = lado * maximoX * (0.5 + Math.random() * 0.5);
    const y = (Math.random() < 0.5 ? -1 : 1) * maximoY * (0.55 + Math.random() * 0.45);
    boton.style.setProperty("--lugar", `translate(${x}px, ${y}px) rotate(${lado * 4}deg)`);
  }

  function escapar() {
    if (acabaDeEscapar()) return;
    ultimoEscape = performance.now();
    escribir(boton, escapes[intentos++]);
    if (seRindio() || pocoMovimiento.matches) boton.style.setProperty("--lugar", "none");
    else moverBoton();
  }

  function confesar() {
    if (acabaDeEscapar()) return;
    boton.classList.add("rendido");
    escribir(boton, botonFinal);
    mostrarMensaje(SECRETOS.favorito);
    confeti.explosion();
    descubrir("favorito");
  }

  // Con mouse huye al acercarse; con el dedo o teclado, al tocarlo
  boton.addEventListener("pointerenter", (evento) => {
    if (evento.pointerType === "mouse" && !seRindio()) escapar();
  });
  boton.addEventListener("click", () => {
    if (seRindio()) confesar();
    else escapar();
  });
}
