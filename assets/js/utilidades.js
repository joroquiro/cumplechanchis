/* ---------- Datos comunes ---------- */
const URL_RAIZ = new URL("../../", document.currentScript.src).href;
const RUTA_FOTOS = URL_RAIZ + CONFIG.carpetaFotos;
const PAGINA_ACTUAL = Number(document.body.dataset.pagina);
const FOTOS = CAPITULOS.flatMap((capitulo) => capitulo.fotos);
const ESPERA_DOBLE_TOQUE = 350; // milisegundos

/* ---------- Utilidades ---------- */
const porId = (id) => document.getElementById(id);
const pocoMovimiento = matchMedia("(prefers-reduced-motion: reduce)");

const completar = (texto = "") => texto
  .replaceAll("{nombre}", CONFIG.nombre)
  .replaceAll("{firma}", CONFIG.firma)
  .replaceAll("{años}", CONFIG.cierre.años);

const fraseDe = (archivo) => completar(FOTOS.find((foto) => foto.archivo === archivo)?.frase);

function escribir(elemento, texto) {
  elemento.textContent = completar(texto);
  return elemento;
}

function crear(etiqueta, clase = "", texto = "") {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto) elemento.textContent = texto;
  return elemento;
}

function crearBoton(clase, texto) {
  const boton = crear("button", clase, texto);
  boton.type = "button";
  return boton;
}

function crearEnlace(pagina, clase, texto) {
  const enlace = escribir(crear("a", clase), texto);
  enlace.href = URL_RAIZ + pagina.archivo;
  return enlace;
}

function crearImagen(archivo, { diferida = true, alt = "" } = {}) {
  const imagen = new Image();
  const [ancho, alto] = MEDIDAS[archivo] || [];
  if (ancho) {
    imagen.width = ancho;
    imagen.height = alto;
  }
  if (diferida) imagen.loading = "lazy"; // debe ir antes del src
  imagen.decoding = "async";
  imagen.alt = alt;
  imagen.src = RUTA_FOTOS + archivo;
  return imagen;
}

function reiniciarAnimacion(elemento, clase) {
  elemento.classList.remove(clase);
  void elemento.offsetWidth; // sin esta lectura el navegador no repite la animación
  elemento.classList.add(clase);
}

/** Muestra un elemento por encima de todo, incluso de un <dialog> abierto. */
function ponerEncima(elemento) {
  if (!elemento.showPopover) return;
  if (elemento.matches(":popover-open")) elemento.hidePopover();
  elemento.showPopover();
}

function quitarDeEncima(elemento) {
  if (elemento.hidePopover && elemento.matches(":popover-open")) elemento.hidePopover();
}

function leerMemoria(clave) {
  try {
    const guardado = JSON.parse(localStorage.getItem(clave) || "[]");
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    return [];
  }
}

function guardarMemoria(clave, conjunto) {
  try {
    localStorage.setItem(clave, JSON.stringify([...conjunto]));
  } catch { /* el modo privado puede bloquear localStorage */ }
}
