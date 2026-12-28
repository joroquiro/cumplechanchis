/* ---------- Tarjetas de razones ---------- */
function crearCaraFrontal(tarjeta) {
  const cara = crear("span", "tarjeta__cara tarjeta__frente");
  const emoji = crear("span", "tarjeta__emoji", tarjeta.emoji);
  emoji.setAttribute("aria-hidden", "true");
  cara.append(emoji, escribir(crear("span"), tarjeta.frente));
  return cara;
}

function crearCaraTrasera(tarjeta) {
  const cara = crear("span", "tarjeta__cara tarjeta__dorso");
  cara.append(escribir(crear("span"), tarjeta.dorso));
  cara.setAttribute("aria-hidden", "true");
  return cara;
}

function voltearTarjeta(boton, frente, dorso) {
  const abierta = boton.getAttribute("aria-expanded") !== "true";
  boton.setAttribute("aria-expanded", abierta);
  dorso.setAttribute("aria-hidden", !abierta);
  frente.setAttribute("aria-hidden", abierta);
}

function crearTarjeta(tarjeta) {
  const frente = crearCaraFrontal(tarjeta);
  const dorso = crearCaraTrasera(tarjeta);
  const giro = crear("span", "tarjeta__giro");
  giro.append(frente, dorso);

  const boton = crearBoton("tarjeta");
  boton.setAttribute("aria-expanded", "false");
  boton.append(giro);
  boton.addEventListener("click", () => voltearTarjeta(boton, frente, dorso));
  return boton;
}

function montarTarjetas() {
  porId("tarjetas").append(...CONFIG.razones.tarjetas.map(crearTarjeta));
}
