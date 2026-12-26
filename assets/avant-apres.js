/* Accueil Kolya : la même boutique, avant et après.
   Deux photos superposées, cadrées à l'identique. Une ligne traverse l'image et
   découvre la version rangée. Sans script, c'est la photo rangée qui s'affiche.
   - Grand écran : la page se fige, le défilement pilote la ligne.
   - Mobile, tablette, écran bas : jouée une fois, sans figer la page. */
(function () {
  if (!document.documentElement.classList.contains('anime')) return;
  const hero = document.getElementById('accueil');
  const scene = hero.querySelector('.scene');
  const vue = hero.querySelector('.vue');
  const indice = hero.querySelector('.indice');
  // Même condition que dans kolya-carre.css (page figée).
  const fige = matchMedia('(min-width: 981px) and (min-height: 600px) and (min-aspect-ratio: 7/5)');

  const borne = (v) => Math.min(1, Math.max(0, v));
  const doux = (t) => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  // p va de 0 (désordre) à 1 (rangé).
  function dessiner(p) {
    vue.style.setProperty('--passe', p * 100 + '%');
    vue.style.setProperty('--trace', Math.min(borne(p / .03), borne((1 - p) / .03)));
    indice.style.opacity = 1 - borne(p / .08);
  }

  let courant = 0, boucle = 0, avant = 0;
  const cible = () => {
    const course = hero.offsetHeight - scene.offsetHeight;
    // Le dernier dixième laisse voir la boutique rangée avant de repartir.
    return course > 0 ? borne(-hero.getBoundingClientRect().top / course / .9) : 1;
  };
  function pas(maintenant) {
    const but = cible();
    const dt = avant ? Math.min(64, maintenant - avant) : 16;
    avant = maintenant;
    courant += (but - courant) * (1 - Math.exp(-dt / 90));
    if (Math.abs(but - courant) < .0005) courant = but;
    dessiner(courant);
    boucle = courant === but ? 0 : requestAnimationFrame(pas);
  }
  function defiler() {
    if (!fige.matches || boucle) return;
    avant = 0;
    boucle = requestAnimationFrame(pas);
  }

  let jouee = false, avancee = 0;
  const DUREE = 2800;
  function jouer() {
    if (jouee) return;
    jouee = true;
    const debut = performance.now() + 500;
    (function image(maintenant) {
      if (fige.matches) { avancee = 1; return; }
      const t = borne((maintenant - debut) / DUREE);
      dessiner(avancee = doux(t));
      if (t < 1) requestAnimationFrame(image);
    })(performance.now());
  }
  const oeil = new IntersectionObserver((e) => {
    if (!fige.matches && e.some((x) => x.isIntersecting)) jouer();
  }, { threshold: .5 });

  function installer() {
    cancelAnimationFrame(boucle);
    boucle = 0;
    dessiner(fige.matches ? (courant = cible()) : avancee);
  }
  installer();
  oeil.observe(vue);
  addEventListener('scroll', defiler, { passive: true });
  addEventListener('resize', installer);
  addEventListener('load', installer);
})();
