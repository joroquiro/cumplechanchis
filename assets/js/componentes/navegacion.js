/* ---------- Navegación ---------- */
function montarMenu() {
  porId("menu").append(...CONFIG.paginas.map((pagina, indice) => {
    const enlace = crearEnlace(pagina, "", pagina.menu);
    if (indice === PAGINA_ACTUAL) enlace.setAttribute("aria-current", "page");
    return enlace;
  }));
}

function crearAcceso(pagina) {
  const enlace = crearEnlace(pagina, "acceso", "");
  enlace.append(
    crearImagen(pagina.foto),
    escribir(crear("span", "acceso__titulo"), pagina.titulo),
    escribir(crear("span", "acceso__texto"), pagina.texto),
  );
  return enlace;
}

function montarAccesos() {
  porId("recorrido")?.append(...CONFIG.paginas.slice(1).map(crearAcceso));
}

function montarPie() {
  const pie = porId("pie");
  if (!pie) return; // la última página tiene su propio cierre

  const siguiente = CONFIG.paginas[PAGINA_ACTUAL + 1];
  if (PAGINA_ACTUAL > 0 && siguiente) {
    pie.append(crearEnlace(siguiente, "boton", `Siguiente: ${siguiente.titulo}`));
  }
  const contador = crearBoton("contador");
  contador.id = "contador";
  pie.append(contador);
}
