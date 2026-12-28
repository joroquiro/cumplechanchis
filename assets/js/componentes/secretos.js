/* ---------- Registro de secretos encontrados ---------- */
const SECRETOS = CONFIG.secretos;
const ORDEN_SECRETOS = ["titulo", "foto", "favorito", "vela", "cupon"];
const CLAVE_SECRETOS = "secretos-cumple";

const encontrados = new Set(leerMemoria(CLAVE_SECRETOS).filter((id) => ORDEN_SECRETOS.includes(id)));
const estanTodos = () => encontrados.size === ORDEN_SECRETOS.length;

function pintarContador() {
  escribir(porId("contador"), SECRETOS.contador
    .replace("{n}", encontrados.size)
    .replace("{total}", ORDEN_SECRETOS.length));
}

function descubrir(id) {
  const esNuevo = !encontrados.has(id);
  encontrados.add(id);
  guardarMemoria(CLAVE_SECRETOS, encontrados);
  pintarContador();
  if (esNuevo && estanTodos()) {
    setTimeout(() => {
      confeti.explosion(220);
      avisar(SECRETOS.completo);
    }, 900);
  }
}
