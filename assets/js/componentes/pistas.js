/* ---------- Pistas con pregunta (popups de SweetAlert2) ---------- */
const CLAVE_PISTAS = "pistas-cumple";

const pistas = (() => {
  const TEXTOS_PISTAS = CONFIG.pistas;
  const RESPUESTA_CORRECTA = "0"; // posición en «opciones»: la primera
  const abiertas = new Set(leerMemoria(CLAVE_PISTAS));

  const estaDisponible = (id) => encontrados.has(id) || abiertas.has(id);
  const crearParrafo = (texto) => escribir(crear("p"), texto);

  const mezclar = (lista) => lista
    .map((valor) => ({ valor, posicion: Math.random() }))
    .sort((primero, segundo) => primero.posicion - segundo.posicion)
    .map(({ valor }) => valor);

  const mostrarPopup = (opciones) => Swal.fire({
    buttonsStyling: false,
    reverseButtons: true,
    heightAuto: false,
    ...opciones,
    customClass: { popup: "pop", confirmButton: "boton", cancelButton: "boton boton--suave", ...opciones.customClass },
  });

  function estadoDePista(id) {
    if (encontrados.has(id)) return { icono: "✅", estado: "Secreto encontrado" };
    if (abiertas.has(id)) return { icono: "💡", estado: "Pista abierta" };
    return { icono: "🔒", estado: "Responde para abrirla" };
  }

  function crearBotonPista(id, indice) {
    const { icono, estado } = estadoDePista(id);
    const simbolo = crear("span", "", icono);
    simbolo.setAttribute("aria-hidden", "true");

    const boton = crearBoton("pistas__item");
    boton.append(simbolo, crear("strong", "", `Pista ${indice + 1}`), crear("span", "pistas__estado", estado));
    boton.addEventListener("click", () => {
      if (estaDisponible(id)) mostrar(id, TEXTOS_PISTAS.repetida);
      else preguntar(id);
    });
    return boton;
  }

  function abrir() {
    const lista = crear("div", "pistas");
    lista.append(...ORDEN_SECRETOS.map(crearBotonPista));
    const contenido = crear("div");
    contenido.append(crearParrafo(estanTodos() ? SECRETOS.completo : TEXTOS_PISTAS.texto), lista);
    mostrarPopup({ titleText: TEXTOS_PISTAS.titulo, html: contenido, confirmButtonText: TEXTOS_PISTAS.botonCerrar });
  }

  function prepararOpciones(opciones) {
    const numeradas = opciones.map((texto, posicion) => [String(posicion), crearParrafo(texto).innerHTML]);
    return new Map(mezclar(numeradas));
  }

  function crearValidador() {
    let fallos = 0;
    return (respuesta) => {
      if (!respuesta) return TEXTOS_PISTAS.sinMarcar;
      if (respuesta !== RESPUESTA_CORRECTA) return TEXTOS_PISTAS.fallos[fallos++ % TEXTOS_PISTAS.fallos.length];
    };
  }

  async function preguntar(id) {
    const { pregunta, opciones } = SECRETOS[id];
    const { isConfirmed, dismiss } = await mostrarPopup({
      titleText: completar(pregunta),
      input: "radio",
      inputOptions: prepararOpciones(opciones),
      inputValidator: crearValidador(),
      confirmButtonText: TEXTOS_PISTAS.botonResponder,
      showCancelButton: true,
      cancelButtonText: TEXTOS_PISTAS.botonVolver,
    });
    if (dismiss === Swal.DismissReason.cancel) return abrir();
    if (isConfirmed) desbloquear(id);
  }

  function desbloquear(id) {
    abiertas.add(id);
    guardarMemoria(CLAVE_PISTAS, abiertas);
    confeti.explosion(90);
    mostrar(id, TEXTOS_PISTAS.acierto);
  }

  async function mostrar(id, titulo) {
    const { dismiss } = await mostrarPopup({
      titleText: titulo,
      html: crearParrafo(SECRETOS[id].pista),
      customClass: { popup: "pop pop--pista" },
      confirmButtonText: TEXTOS_PISTAS.botonBuscar,
      showCancelButton: true,
      cancelButtonText: TEXTOS_PISTAS.botonVolver,
    });
    if (dismiss === Swal.DismissReason.cancel) abrir();
  }

  function montarBoton() {
    const boton = crearBoton("boton boton-pistas", `💡 ${TEXTOS_PISTAS.boton}`);
    boton.id = "boton-pistas";
    boton.addEventListener("click", abrir);
    document.body.append(boton);
  }

  return { abrir, montarBoton };
})();
