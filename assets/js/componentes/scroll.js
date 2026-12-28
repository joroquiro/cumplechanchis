/* ---------- Animaciones al hacer scroll ---------- */
function activarScroll() {
  const elementos = document.querySelectorAll(".revelar, .foto");
  if (!("IntersectionObserver" in window)) {
    elementos.forEach((elemento) => elemento.classList.add("visible"));
    return;
  }
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add("visible");
      observador.unobserve(entrada.target);
    });
  }, { rootMargin: "0px 0px -6% 0px" });
  elementos.forEach((elemento) => observador.observe(elemento));
}
