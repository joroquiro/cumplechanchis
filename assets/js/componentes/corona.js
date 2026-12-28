/* ---------- Easter egg 2: corona ---------- */
function secretoCupon() {
  porId("corona").addEventListener("click", () => {
    mostrarMensaje(SECRETOS.cupon, "cupon");
    descubrir("cupon");
  });
}
