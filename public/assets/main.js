const $ = (s) => document.querySelector(s);

// Video: arranca solo salvo que la persona prefiera menos movimiento
const video = $('#video'), pausa = $('#pausa');
if (video) {
  const pintar = () => {
    pausa.classList.toggle('parado', video.paused);
    pausa.setAttribute('aria-label', video.paused ? pausa.dataset.play : pausa.dataset.pausa);
  };
  video.addEventListener('play', pintar);
  video.addEventListener('pause', pintar);
  pausa.addEventListener('click', () => (video.paused ? video.play() : video.pause()));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(pintar);
  pintar();
}

// Barra: aparece al pasar la portada
const hero = $('.hero'), barra = $('.barra');
if (hero) new IntersectionObserver(([e]) => barra.classList.toggle('visible', !e.isIntersecting), { rootMargin: '-80px 0px 0px' }).observe(hero);

// Galería
const tira = $('#tira');
document.querySelectorAll('[data-mover]').forEach((b) => b.addEventListener('click', () =>
  tira.scrollBy({ left: b.dataset.mover * tira.clientWidth * 0.7, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })));

// Reserva: arma el mensaje y abre WhatsApp
const form = $('#form');
if (form) {
  const fecha = $('#fecha');
  const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Montevideo' }).format(new Date());
  fecha.min = hoy;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const [a, m, d] = fecha.value.split('-').map(Number);
    const datos = {
      nombre: $('#nombre').value.trim(),
      personas: $('#personas').value,
      hora: $('#hora').value,
      fecha: new Date(a, m - 1, d).toLocaleDateString(form.dataset.lang, { weekday: 'long', day: 'numeric', month: 'long' }),
    };
    const msg = form.dataset.msg.replace(/\{(\w+)\}/g, (_, k) => datos[k]);
    window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
}
