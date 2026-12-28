/* ---------- Confeti ---------- */
document.body.insertAdjacentHTML("beforeend", `
  <canvas class="confeti" id="confeti" popover="manual" aria-hidden="true"></canvas>`);

const confeti = (() => {
  const lienzo = porId("confeti");
  const contexto = lienzo.getContext("2d");
  let piezas = [];
  let cuadroPendiente = 0;
  let instanteAnterior = 0;

  function ajustarLienzo() {
    const densidad = Math.min(devicePixelRatio || 1, 2);
    lienzo.width = innerWidth * densidad;
    lienzo.height = innerHeight * densidad;
    contexto.setTransform(densidad, 0, 0, densidad, 0, 0);
  }

  function moverPieza(pieza, avance) {
    pieza.velocidadX *= 0.985 ** avance;
    pieza.velocidadY = Math.min(pieza.velocidadY + 0.16 * avance, pieza.caidaMaxima);
    pieza.x += (pieza.velocidadX + Math.sin(pieza.fase) * 0.9) * avance;
    pieza.y += pieza.velocidadY * avance;
    pieza.fase += 0.07 * avance;
    pieza.giro += pieza.velocidadGiro * avance;
  }

  function pintarPieza({ x, y, giro, fase, color, redonda, tamano }) {
    contexto.save();
    contexto.translate(x, y);
    contexto.rotate(giro);
    contexto.scale(1, Math.cos(fase * 1.7)); // efecto de papel girando
    contexto.fillStyle = color;
    if (redonda) {
      contexto.beginPath();
      contexto.arc(0, 0, tamano / 2, 0, 7);
      contexto.fill();
    } else {
      contexto.fillRect(-tamano / 2, -tamano / 3, tamano, tamano / 1.6);
    }
    contexto.restore();
  }

  function dibujar(instante) {
    const avance = Math.min((instante - instanteAnterior) / 16.7, 3);
    instanteAnterior = instante;
    contexto.clearRect(0, 0, innerWidth, innerHeight);
    piezas = piezas.filter((pieza) => pieza.y < innerHeight + 30);
    for (const pieza of piezas) {
      moverPieza(pieza, avance);
      pintarPieza(pieza);
    }
    if (piezas.length) {
      cuadroPendiente = requestAnimationFrame(dibujar);
    } else {
      cuadroPendiente = 0;
      quitarDeEncima(lienzo);
    }
  }

  function crearPieza(salida) {
    const colores = CONFIG.coloresConfeti;
    return {
      tamano: 7 + Math.random() * 7,
      caidaMaxima: 2.2 + Math.random() * 2,
      fase: Math.random() * 6,
      giro: Math.random() * 6,
      velocidadGiro: (Math.random() - 0.5) * 0.2,
      redonda: Math.random() < 0.3,
      color: colores[Math.floor(Math.random() * colores.length)],
      ...salida,
    };
  }

  function salidaDesdeArriba() {
    return {
      x: Math.random() * innerWidth,
      y: -20 - Math.random() * innerHeight * 0.6,
      velocidadX: 0,
      velocidadY: 1,
    };
  }

  function salidaDesdeLados() {
    const desdeIzquierda = Math.random() < 0.5;
    const fuerza = 0.5 + Math.random() * 0.7;
    return {
      x: desdeIzquierda ? 0 : innerWidth,
      y: innerHeight * 0.85,
      velocidadX: (desdeIzquierda ? 1 : -1) * (0.15 + Math.random()) * Math.min(innerWidth / 60, 17),
      velocidadY: -fuerza * Math.sqrt(innerHeight) * 0.52,
    };
  }

  function agregar(cantidad, calcularSalida) {
    if (pocoMovimiento.matches) return;
    ajustarLienzo();
    for (let creadas = 0; creadas < cantidad; creadas++) piezas.push(crearPieza(calcularSalida()));
    ponerEncima(lienzo);
    if (!cuadroPendiente) {
      instanteAnterior = performance.now();
      cuadroPendiente = requestAnimationFrame(dibujar);
    }
  }

  addEventListener("resize", () => { if (cuadroPendiente) ajustarLienzo(); });

  return {
    lluvia: (cantidad = 70) => agregar(cantidad, salidaDesdeArriba),
    explosion: (cantidad = 160) => agregar(cantidad, salidaDesdeLados),
  };
})();
