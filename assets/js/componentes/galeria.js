/* ---------- Galería ---------- */
function contarBroma(foto) {
  mostrarMensaje({ ...SECRETOS.foto, texto: foto.broma });
  descubrir("foto");
}

function distinguirToques(elemento, alTocarUnaVez, alTocarDosVeces) {
  let temporizador = 0;
  elemento.addEventListener("click", (evento) => {
    const esTeclado = evento.detail === 0;
    if (esTeclado) return alTocarUnaVez();
    if (temporizador) {
      clearTimeout(temporizador);
      temporizador = 0;
      return alTocarDosVeces();
    }
    temporizador = setTimeout(() => {
      temporizador = 0;
      alTocarUnaVez();
    }, ESPERA_DOBLE_TOQUE);
  });
}

function crearFoto(foto) {
  const [ancho, alto] = MEDIDAS[foto.archivo] || [4, 3];
  const boton = crearBoton("foto");
  // Las fotos demasiado angostas se recortan un poco solo en la cuadrícula
  boton.style.setProperty("--proporcion", Math.max(ancho / alto, 0.64).toFixed(3));

  const imagen = crearImagen(foto.archivo);
  if (foto.enfoque) imagen.style.objectPosition = foto.enfoque;
  boton.append(imagen, escribir(crear("span", "foto__frase"), foto.frase));
  if (foto.lugar) boton.append(escribir(crear("span", "foto__lugar"), foto.lugar));

  const abrir = () => visor.abrir(FOTOS.indexOf(foto));
  if (foto.broma) distinguirToques(boton, abrir, () => contarBroma(foto));
  else boton.addEventListener("click", abrir);
  return boton;
}

function crearCapitulo(capitulo, id) {
  const seccion = crear("section", "capitulo");
  seccion.id = id;
  const fotos = crear("div", "fotos");
  fotos.append(...capitulo.fotos.map(crearFoto));
  seccion.append(escribir(crear("h3"), capitulo.titulo), escribir(crear("p"), capitulo.texto), fotos);
  return seccion;
}

function crearEnlaceCapitulo(capitulo, id) {
  const enlace = escribir(crear("a"), capitulo.titulo);
  enlace.href = `#${id}`;
  return enlace;
}

function montarGaleria() {
  CAPITULOS.forEach((capitulo, indice) => {
    const id = `capitulo-${indice + 1}`;
    porId("capitulos").append(crearCapitulo(capitulo, id));
    porId("indice").append(crearEnlaceCapitulo(capitulo, id));
  });
}
