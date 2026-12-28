/* ---------- Visor en pantalla completa ---------- */
// Distancias en píxeles
const DISTANCIA_DESLIZAR = 45;
const MARGEN_TOQUE = 12;

const visor = porId("visor") && (() => {
  const dialogo = porId("visor");
  const imagen = porId("visor-img");
  const zona = porId("visor-zona");
  let indiceActual = 0;

  const indiceCircular = (indice) => (indice + FOTOS.length) % FOTOS.length;
  const mover = (paso) => mostrar(indiceActual + paso, paso);

  function mostrar(indice, direccion = 0) {
    indiceActual = indiceCircular(indice);
    const foto = FOTOS[indiceActual];
    imagen.src = RUTA_FOTOS + foto.archivo;
    imagen.alt = completar(foto.frase);
    animarEntrada(direccion);
    escribirDatos(foto);
    precargarVecinas();
  }

  function animarEntrada(direccion) {
    imagen.style.setProperty("--desde", `${direccion * 50}px`);
    reiniciarAnimacion(imagen, "entra");
  }

  function escribirDatos(foto) {
    escribir(porId("visor-frase"), foto.frase);
    escribir(porId("visor-lugar"), foto.lugar);
    escribir(porId("visor-anecdota"), foto.anecdota);
    porId("visor-contador").textContent = `${indiceActual + 1} de ${FOTOS.length}`;
  }

  function precargarVecinas() {
    for (const paso of [1, -1]) {
      new Image().src = RUTA_FOTOS + FOTOS[indiceCircular(indiceActual + paso)].archivo;
    }
  }

  function contarBromaActual() {
    const foto = FOTOS[indiceActual];
    if (foto.broma) contarBroma(foto);
  }

  function activarControles() {
    porId("visor-anterior").addEventListener("click", () => mover(-1));
    porId("visor-siguiente").addEventListener("click", () => mover(1));
    porId("visor-cerrar").addEventListener("click", () => dialogo.close());
    zona.addEventListener("click", (evento) => { if (evento.target === zona) dialogo.close(); });
    dialogo.addEventListener("keydown", (evento) => {
      if (evento.key === "ArrowLeft") mover(-1);
      if (evento.key === "ArrowRight") mover(1);
    });
    imagen.addEventListener("dblclick", contarBromaActual);
  }

  // Se usan eventos touch porque, justo después de deslizar, algunos
  // navegadores se tragan el primer clic.
  function activarGestos() {
    let inicio = null;
    let ultimoToque = 0;

    function detectarDobleToque(evento) {
      if (evento.timeStamp - ultimoToque < ESPERA_DOBLE_TOQUE) {
        evento.preventDefault(); // evita que el clic posterior cierre el mensaje
        ultimoToque = 0;
        contarBromaActual();
      } else {
        ultimoToque = evento.timeStamp;
      }
    }

    zona.addEventListener("touchstart", (evento) => {
      const conZoom = window.visualViewport && visualViewport.scale > 1.05;
      inicio = evento.touches.length === 1 && !conZoom ? evento.touches[0] : null;
    }, { passive: true });

    zona.addEventListener("touchend", (evento) => {
      if (!inicio) return;
      const desplazamientoX = evento.changedTouches[0].clientX - inicio.clientX;
      const desplazamientoY = evento.changedTouches[0].clientY - inicio.clientY;
      inicio = null;

      const distanciaX = Math.abs(desplazamientoX);
      const esDeslizamiento = distanciaX > DISTANCIA_DESLIZAR && distanciaX > Math.abs(desplazamientoY) * 1.4;
      if (esDeslizamiento) return mover(desplazamientoX < 0 ? 1 : -1);

      const seMovio = Math.hypot(desplazamientoX, desplazamientoY) > MARGEN_TOQUE;
      if (evento.target === imagen && !seMovio) detectarDobleToque(evento);
    }, { passive: false });
  }

  activarControles();
  activarGestos();

  return {
    abrir(indice) {
      mostrar(indice);
      dialogo.showModal();
    },
  };
})();
