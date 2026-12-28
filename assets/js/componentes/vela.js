/* ---------- Easter egg 5: mantener presionada la vela ---------- */
function secretoVela() {
  const pastel = porId("pastel");
  const salida = porId("deseo-mensaje");
  const { segundos, mensaje } = SECRETOS.vela;
  let temporizador = 0;
  let recienApagada = false;

  const estaApagada = () => pastel.classList.contains("apagada");

  function empezar() {
    recienApagada = false;
    if (temporizador || estaApagada()) return;
    pastel.classList.add("soplando");
    temporizador = setTimeout(apagar, segundos * 1000);
  }

  function soltar() {
    clearTimeout(temporizador);
    temporizador = 0;
    pastel.classList.remove("soplando");
  }

  function apagar() {
    soltar();
    recienApagada = true;
    pastel.classList.add("apagada");
    pastel.setAttribute("aria-label", "Pastel con la vela apagada. Toca para encenderla otra vez");
    mostrarDeseo();
    confeti.lluvia(90);
    navigator.vibrate?.(60);
    descubrir("vela");
  }

  function encender() {
    if (!estaApagada()) return;
    pastel.classList.remove("apagada");
    pastel.setAttribute("aria-label", "Pastel con una vela encendida");
    salida.replaceChildren();
  }

  function mostrarDeseo() {
    salida.replaceChildren(...completar(mensaje).split(" ").map((palabra, orden) => {
      const elemento = crear("span", "", `${palabra} `);
      elemento.style.setProperty("--orden", orden);
      return elemento;
    }));
  }

  function activarPuntero() {
    pastel.addEventListener("pointerdown", (evento) => { if (evento.button === 0) empezar(); });
    for (const tipo of ["pointerup", "pointerleave", "pointercancel", "blur"]) pastel.addEventListener(tipo, soltar);
    pastel.addEventListener("contextmenu", (evento) => evento.preventDefault());
    pastel.addEventListener("click", () => {
      // El clic con el que termina el toque largo no debe volver a encenderla
      if (recienApagada) recienApagada = false;
      else encender();
    });
  }

  function activarTeclado() {
    pastel.addEventListener("keydown", (evento) => {
      const esEnter = evento.key === "Enter";
      if ((esEnter || evento.key === " ") && !evento.repeat) empezar();
      // Evita que Enter sostenido dispare muchos clics
      if (evento.repeat || (esEnter && !estaApagada())) evento.preventDefault();
    });
    pastel.addEventListener("keyup", soltar);
  }

  pastel.style.setProperty("--sopla", `${segundos}s`);
  activarPuntero();
  activarTeclado();
}
