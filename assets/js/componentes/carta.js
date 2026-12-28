/* ---------- Carta ---------- */
function montarCarta() {
  const { foto, parrafos } = CONFIG.carta;
  porId("carta-foto").append(crearImagen(foto, { alt: fraseDe(foto) }));
  porId("carta-parrafos").append(...parrafos.map((parrafo) => escribir(crear("p"), parrafo)));
}
