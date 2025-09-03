// Agrega la clase 'is-visible' para lanzar animaciones de Tailwind
export function mountReveals() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        // si quieres repetir animación al volver a entrar, comenta la siguiente línea
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  els.forEach(el => io.observe(el));
}

// Efecto "scroll stacking": cada .stack-pane es sticky y apilada por z-index
export function mountStacking() {
  // no necesita JS si usamos position: sticky; pero aquí podríamos
  // ajustar clases dinámicas si hiciera falta.
}

if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', () => {
    mountReveals();
    mountStacking();
  });
}
