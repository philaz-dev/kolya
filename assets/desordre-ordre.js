/* Accueil Kolya : « Du désordre à l'ordre ».
   La mise en page CSS est l'état rangé. On ne fait que décaler les boîtes
   (transform) depuis le désordre jusqu'à leur place.
   - Grand écran : la page se fige, le défilement pilote l'animation.
   - Mobile, tablette, écran bas : courte version jouée une fois, sans figer. */
(function () {
  const racine = document.documentElement;
  if (!racine.classList.contains('anime')) return;
  const hero = document.getElementById('accueil');
  const scene = hero.querySelector('.scene');
  const mosaique = hero.querySelector('.mosaique');
  const texte = hero.querySelector('.hero-texte');
  const ligne = hero.querySelector('.ligne');
  const indice = hero.querySelector('.indice');
  const boites = [...hero.querySelectorAll('.carte')];
  const fige = matchMedia('(min-width: 981px) and (min-height: 620px)');

  // Désordre : centre de chaque boîte (part de la scène) et angle.
  // Ordre du HTML : grande photo, deux photos, puis les dix tâches.
  const DESORDRE = [
    [.515, .50, -5], [.106, .175, 8], [.895, .78, -9],
    [.268, .135, -11], [.642, .15, 7], [.905, .20, 12], [.083, .50, -7], [.247, .445, 13],
    [.762, .33, -14], [.318, .775, 6], [.149, .83, -13], [.732, .72, 10], [.605, .795, -6],
  ];

  let mesures = [], vue = null, dernier = -1;
  const borne = (v) => Math.min(1, Math.max(0, v));
  const part = (p, a, b) => borne((p - a) / (b - a));
  const doux = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function mesurer() {
    const L = scene.clientWidth, H = scene.clientHeight;
    const gx = mosaique.offsetLeft, gy = mosaique.offsetTop, gl = mosaique.offsetWidth;
    vue = { L, H, gx, gy, gl, gh: mosaique.offsetHeight, versCentre: fige.matches ? (L - gl) / 2 - gx : 0 };
    mesures = boites.map((el, i) => {
      const w = el.offsetWidth, x = gx + el.offsetLeft, y = gy + el.offsetTop;
      const [cx, cy, angle] = DESORDRE[i];
      return fige.matches
        ? { el, w, x, dx: cx * L - w / 2 - x, dy: cy * H - w / 2 - y, angle }
        : { el, w, x, dx: (cx - .5) * w * .9, dy: (cy - .5) * w * .9, angle: angle * .9 };
    });
    dernier = -1;
  }

  // p va de 0 (désordre) à 1 (rangé, promesse visible).
  function dessiner(p) {
    if (p === dernier) return;
    dernier = p;
    const pin = fige.matches;
    const glisse = pin ? doux(part(p, .74, .92)) : 1;
    const centre = vue.versCentre * (1 - glisse);
    const passage = part(p, .50, .72);
    // La ligne traverse la grille, avec un peu d'élan de chaque côté.
    const xLigne = vue.gx + centre - 40 + passage * (vue.gl + 80);

    mesures.forEach((m, i) => {
      const retard = ((i * 5) % 13) / 13 * .14;
      const t = doux(part(p, .05 + retard, .32 + retard));
      const x = (centre * t) + m.dx * (1 - t), y = m.dy * (1 - t);
      m.el.style.transform = p >= 1 ? '' : `translate3d(${x}px, ${y}px, 0) rotate(${m.angle * (1 - t)}deg)`;
      const haut = 1 - t;
      m.el.style.boxShadow = haut > .002 ? `0 ${24 * haut}px ${46 * haut}px ${-14 * haut}px rgba(0,0,0,.3)` : '';
      m.el.style.zIndex = haut > .002 ? (i === 0 ? 1 : 10) : '';
      const fait = passage >= 1 ? 1 : passage <= 0 ? 0 : borne((xLigne - (m.x + centre)) / m.w);
      m.el.style.setProperty('--passe', fait * 100 + '%');
    });

    ligne.style.top = pin ? '0' : vue.gy + 'px';
    ligne.style.height = (pin ? vue.H : vue.gh) + 'px';
    ligne.style.transform = `translate3d(${xLigne - 2}px, 0, 0)`;
    ligne.style.opacity = Math.min(part(passage, 0, .08), 1 - part(passage, .92, 1));

    if (pin) {
      const t = part(p, .82, .96);
      texte.style.opacity = t;
      texte.style.transform = `translate3d(0, ${(1 - doux(t)) * 28}px, 0)`;
      texte.style.pointerEvents = t > .5 ? '' : 'none';
      indice.style.opacity = 1 - part(p, .01, .06);
    } else {
      texte.style.opacity = texte.style.transform = texte.style.pointerEvents = '';
    }
  }

  // --- Version figée : pilotée par le défilement, légèrement amortie ---
  let courant = null, boucle = 0, avant = 0;
  const cible = () => {
    const nav = parseFloat(getComputedStyle(scene).top) || 0;
    return borne((nav - hero.getBoundingClientRect().top) / (hero.offsetHeight - scene.offsetHeight));
  };
  function pas(maintenant) {
    const but = cible();
    const dt = Math.min(64, maintenant - avant || 16);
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

  // --- Version courte : jouée une fois quand la mosaïque est visible ---
  let jouee = false, avancee = 0;
  const DUREE = 3200;
  function jouer() {
    if (jouee) return;
    jouee = true;
    const debut = performance.now();
    (function image(maintenant) {
      if (fige.matches) { avancee = 1; return; }
      const p = borne((maintenant - debut) / DUREE);
      avancee = p >= .74 ? 1 : p;
      dessiner(avancee);
      if (avancee < 1) requestAnimationFrame(image);
    })(debut);
  }
  const oeil = new IntersectionObserver((e) => {
    if (!fige.matches && e.some((x) => x.isIntersecting)) jouer();
  }, { threshold: .35 });

  function installer() {
    cancelAnimationFrame(boucle);
    boucle = 0;
    mesurer();
    if (fige.matches) dessiner(courant = cible());
    else dessiner(avancee);
  }
  installer();
  oeil.observe(mosaique);
  addEventListener('scroll', defiler, { passive: true });
  addEventListener('resize', installer);
  addEventListener('load', installer);

  // Au clavier, un bouton encore invisible amène directement à l'état rangé.
  texte.addEventListener('focusin', () => {
    if (fige.matches && cible() < .96) {
      scrollTo({ top: scrollY + hero.getBoundingClientRect().bottom - innerHeight, behavior: 'instant' });
    }
  });
})();
