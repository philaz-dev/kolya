// Lecture des clips à l'écran seulement, avec un bouton pause. Immobiles si « réduire les animations ».
(function () {
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const arretes = new WeakSet();
  const voir = new IntersectionObserver((l) => l.forEach(({ target: v, isIntersecting }) => {
    if (!isIntersecting) v.pause();
    else if (!arretes.has(v)) v.play().catch(() => {});
  }), { threshold: 0.25 });
  document.querySelectorAll('.clip video').forEach((v) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'clip-bouton';
    const etat = () => { b.setAttribute('aria-pressed', String(!v.paused)); b.setAttribute('aria-label', v.paused ? 'Lire la vidéo' : 'Mettre la vidéo en pause'); };
    b.addEventListener('click', () => { if (v.paused) { arretes.delete(v); v.play().catch(() => {}); } else { arretes.add(v); v.pause(); } });
    v.addEventListener('play', etat); v.addEventListener('pause', etat); etat();
    v.parentElement.append(b);
    if (calme) arretes.add(v);
    voir.observe(v);
  });
})();
