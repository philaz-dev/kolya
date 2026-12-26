/* Accueil Kolya : la même boutique, avant et après.
   La page se fige et le défilement pilote la scène : les papiers décollent,
   tourbillonnent autour de la fleuriste, puis disparaissent dans le carnet.
   La fin de la course est une pause, pour laisser voir la boutique rangée.
   Les papiers sont dessinés en WebGL 2. Sans lui, le désordre s'efface quand même.
   Sans script, ou avec « réduire les animations », seule la photo rangée s'affiche. */
(function () {
  if (!document.documentElement.classList.contains('anime')) return;
  const hero = document.getElementById('accueil');
  const scene = hero.querySelector('.scene');
  const vue = hero.querySelector('.vue');
  const cadre = hero.querySelector('.cadre');
  const photo = hero.querySelector('.apres img');
  const toile = hero.querySelector('.papiers');
  const indice = hero.querySelector('.indice');
  const portrait = matchMedia('(max-width: 980px), (max-aspect-ratio: 7/5)');

  const borne = (v) => Math.min(1, Math.max(0, v));
  const part = (p, a, b) => borne((p - a) / (b - a));
  const doux = (t) => t * t * (3 - 2 * t);
  const mix = (a, b, t) => a + (b - a) * t;

  // Fin de l'action. Au-delà, la page reste figée sur le résultat.
  const FIN = .57;
  const RATIO = 16 / 9;
  // Part de la photo large gardée dans la version portrait : x0, y0, largeur, hauteur.
  const CADRES = { large: [0, 0, 1, 1], portrait: [1270 / 2720, 80 / 1530, 1450 / 2720, 1450 / 1530] };
  // Repères dans la photo : hauteur 1, origine au centre, y vers le haut.
  const lieu = (u, v) => [(u - .5) * RATIO, .5 - v];
  const CENTRE = lieu(.665, .42), CARNET = lieu(.876, .795);

  /* ---------- Les papiers ---------- */
  function hasard(graine) {
    return () => {
      graine = (graine + 0x6D2B79F5) | 0;
      let t = Math.imul(graine ^ (graine >>> 15), 1 | graine);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // Modèles de feuille : largeur et hauteur réelles (part de la hauteur de photo).
  const MODELES = [[.125, .177], [.125, .177], [.125, .177], [.062, .062], [.062, .062], [.05, .15], [.15, .105], [.062, .062]];
  const TIRAGE = [0, 0, 1, 1, 2, 2, 0, 1, 2, 3, 3, 4, 5, 6, 7];

  function dessinerPlanche() {
    const c = document.createElement('canvas');
    c.width = 2048; c.height = 1024;
    const x = c.getContext('2d'), r = hasard(7);
    const FONDS = ['#fbfaf6', '#f6f3ea', '#fdfcfa', '#f3e58c', '#efb3b4', '#fbfaf8', '#c9a77c', '#c5f548'];
    FONDS.forEach((fond, i) => {
      const X = (i % 4) * 512, Y = Math.floor(i / 4) * 512;
      x.save();
      x.beginPath(); x.rect(X, Y, 512, 512); x.clip();
      x.fillStyle = fond; x.fillRect(X, Y, 512, 512);
      // Grain et légères ombres du papier.
      for (let k = 0; k < 900; k++) {
        x.fillStyle = `rgba(${r() < .5 ? '90,80,60' : '255,255,255'},${r() * .06})`;
        x.fillRect(X + r() * 512, Y + r() * 512, 1 + r() * 5, 1 + r() * 3);
      }
      const trait = (a, b, l, h, o) => { x.fillStyle = `rgba(52,54,62,${o})`; x.fillRect(X + a, Y + b, l, h); };
      if (i < 3) {
        trait(48, 40, 120, 15, .7); trait(48, 66, 84, 5, .4); trait(48, 78, 98, 5, .4);
        trait(330, 44, 130, 5, .4); trait(330, 56, 96, 5, .4); trait(330, 68, 112, 5, .4);
        if (i === 1) for (let k = 0; k < 24; k++) trait(48, 130 + k * 14, 300 + r() * 110, 4.5, .42);
        else {
          trait(48, 140, 416, 16, .16);
          for (let k = 0; k < 13; k++) {
            trait(48, 172 + k * 19, 90 + r() * 120, 5, .45); trait(330, 172 + k * 19, 30, 5, .4); trait(412, 172 + k * 19, 50, 5, .45);
            trait(48, 184 + k * 19, 416, 1, .18);
          }
          trait(330, 432, 132, 9, .65);
        }
      } else if (i === 5) {
        trait(150, 24, 212, 14, .6);
        for (let k = 0; k < 30; k++) { trait(60, 60 + k * 14, 120 + r() * 130, 5, .45); trait(390, 60 + k * 14, 60, 5, .45); }
      } else if (i === 6) {
        x.strokeStyle = 'rgba(80,55,25,.35)'; x.lineWidth = 3;
        x.beginPath(); x.moveTo(X, Y); x.lineTo(X + 256, Y + 270); x.lineTo(X + 512, Y); x.stroke();
      } else {
        // Notes manuscrites, volontairement illisibles.
        x.strokeStyle = 'rgba(40,44,70,.62)'; x.lineWidth = 7; x.lineCap = 'round';
        for (let k = 0; k < 4; k++) {
          x.beginPath();
          const fin = 250 + r() * 170;
          for (let a = 70; a < fin; a += 13) x.lineTo(X + a, Y + 130 + k * 72 + (r() - .5) * 34);
          x.stroke();
        }
      }
      x.restore();
    });
    return c;
  }

  const VERT = `#version 300 es
  layout(location=0) in vec2 grille;
  layout(location=1) in vec3 centre;
  layout(location=2) in vec3 tour;
  layout(location=3) in vec4 forme;   // largeur, hauteur, courbure, direction
  layout(location=4) in vec3 aspect;  // modèle, flou, opacité
  uniform vec4 cadrage; uniform vec2 ombre;
  out vec2 q; out vec3 normale; out vec2 lieu; out float prof;
  flat out vec3 infos;
  mat3 rot(vec3 a){ vec3 s=sin(a), c=cos(a);
    return mat3(c.z,s.z,0.,-s.z,c.z,0.,0.,0.,1.)*mat3(c.y,0.,-s.y,0.,1.,0.,s.y,0.,c.y)*mat3(1.,0.,0.,0.,c.x,s.x,0.,-s.x,c.x); }
  void main(){
    q = grille*(1.+2.*aspect.y);
    vec2 d = vec2(cos(forme.w),sin(forme.w));
    float t = dot(q,d), k = forme.z;
    float taille = min(forme.x,forme.y);
    vec3 p = vec3(q*forme.xy, taille*(k*t*t + .22*k*sin(t*5.+forme.w*3.)));
    float pente = 2.*k*t + 1.1*k*cos(t*5.+forme.w*3.);
    mat3 R = rot(tour);
    normale = R*normalize(vec3(-pente*d, 1.));
    vec3 m = centre + R*p;
    m.xy += ombre*(.35+max(m.z,0.));
    prof = m.z;
    m.xy *= 1.7/(1.7-min(m.z,1.5));
    lieu = m.xy;
    infos = aspect;
    gl_Position = vec4(m.xy*cadrage.xy+cadrage.zw, 0., 1.);
  }`;
  const FRAG = `#version 300 es
  precision highp float;
  in vec2 q; in vec3 normale; in vec2 lieu; in float prof; flat in vec3 infos;
  uniform sampler2D planche, silhouette; uniform vec2 ombre;
  out vec4 sortie;
  void main(){
    float portee = ombre.y != 0. ? .22 : 0.;
    vec2 f = max(vec2(infos.y+portee), fwidth(q));
    vec2 bord = smoothstep(-f, f, .5-abs(q));
    float a = bord.x*bord.y*infos.z;
    // Ce qui passe derrière la fleuriste est caché par elle.
    if (prof < 0.) a *= 1.-texture(silhouette, vec2(lieu.x/${RATIO.toFixed(6)}+.5, .5-lieu.y)).r;
    if (ombre.y != 0.) { sortie = vec4(vec3(.10,.08,.06)*a*.2, a*.2); return; }
    vec2 uv = clamp(q+.5, .012, .988); 
    float n = infos.x;
    vec2 cellule = vec2(mod(n,4.), floor(n/4.));
    vec3 c = textureLod(planche, (cellule+vec2(uv.x,1.-uv.y))/vec2(4.,2.), 1.+infos.y*34.).rgb;
    vec3 N = normalize(normale);
    if (!gl_FrontFacing) { N = -N; c = mix(c, textureLod(planche,(cellule+.5)/vec2(4.,2.),8.).rgb*1.03, .88); }
    vec3 L = normalize(vec3(-.72,.42,.55));
    float jour = dot(N,L);
    float lumiere = .74 + .28*max(jour,0.) + .12*max(-jour,0.);
    lumiere += .05*pow(max(reflect(-L,N).z,0.),8.);
    c = pow(c,vec3(1.08))*lumiere*vec3(1.0,.982,.95);
    sortie = vec4(c*a, a);
  }`;

  let gl = null, vao, tampon, prog, lien = {}, feuilles = [], donnees, NB = 0;
  const TRAMES = 14;
  function preparer() {
    gl = toile.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!gl) return;
    prog = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { gl = null; return; }
    gl.useProgram(prog);
    for (const n of ['cadrage', 'ombre', 'planche', 'silhouette']) lien[n] = gl.getUniformLocation(prog, n);

    const pts = [];
    for (let j = 0; j < TRAMES; j++) for (let i = 0; i < TRAMES; i++) {
      const a = i / TRAMES - .5, b = j / TRAMES - .5, s = 1 / TRAMES;
      pts.push(a, b, a + s, b, a, b + s, a, b + s, a + s, b, a + s, b + s);
    }
    vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    tampon = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, tampon);
    [[1, 3, 0], [2, 3, 12], [3, 4, 24], [4, 3, 40]].forEach(([l, n, o]) => {
      gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 52, o); gl.vertexAttribDivisor(l, 1);
    });

    const texture = (unite, source) => {
      gl.activeTexture(gl.TEXTURE0 + unite);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      if (source) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };
    texture(0, dessinerPlanche()); texture(1, null);
    const ombreChinoise = new Image();
    ombreChinoise.onload = () => { if (gl) { texture(1, ombreChinoise); reveiller(); } };
    ombreChinoise.src = toile.dataset.silhouette;
    gl.uniform1i(lien.planche, 0); gl.uniform1i(lien.silhouette, 1);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    semer();
  }
  function semer() {
    const r = hasard(21);
    NB = portrait.matches ? 90 : 150;
    feuilles = Array.from({ length: NB }, (_, i) => {
      const modele = TIRAGE[Math.floor(r() * TIRAGE.length)];
      const mur = r() < .16; // quelques notes partent de l'étagère
      return {
        modele, libre: i < 14,
        x0: mur ? lieu(.53 + r() * .38, 0)[0] : lieu(.44 + r() * .5, 0)[0],
        y0: mur ? lieu(0, .4 + r() * .2)[1] : lieu(0, .77 + r() * .1)[1],
        z0: mur ? -.12 : .02 + r() * .1,
        retard: r() * .13, angle: r() * 6.283, vitesse: 5.2 + r() * 3.6,
        rayon: .34 + Math.pow(r(), 1.3) * .62, haut: (r() - .5) * 1.05, pente: (r() - .5) * .5,
        tours: [r() * 6.28, r() * 6.28, r() * 6.28],
        vrille: [(r() - .5) * 11, (r() - .5) * 13, (r() - .5) * 7],
        courbe: (.25 + r() * .75) * (r() < .5 ? -1 : 1), sens: r() * 6.28, taille: .85 + r() * .35, fuite: r() * .1,
      };
    });
    donnees = new Float32Array(NB * 13);
  }

  let L = 0, H = 0, cadrage = [1, 1, 0, 0];
  function peindre(p, s) {
    if (!gl || !L) return;
    gl.viewport(0, 0, toile.width, toile.height);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const a = p / FIN;
    if (a >= 1) return;
    const liste = feuilles.map((f) => {
      const vol = doux(part(a, .03 + f.retard, .30 + f.retard));
      const aspire = Math.pow(part(a, .60 + f.fuite, .88 + f.fuite), 2.1);
      let x = f.x0, y = f.y0, z = f.z0, op = part(a, .02 + f.retard, .06 + f.retard);
      const souffle = Math.sin(s * 1.1 + f.angle * 3) * .012;
      if (f.libre) {
        // Dès l'arrivée, quelques feuilles tombent déjà devant la scène.
        const chute = (s * .055 + f.angle / 6.283) % 1;
        x = CENTRE[0] + Math.cos(f.angle * 5) * .55 + Math.sin(s * .9 + f.angle) * .05;
        y = .68 - chute * 1.4; z = .15 + f.rayon * .75; op = 1;
      }
      const tour = f.angle + a * f.vitesse + s * .22;
      const r = f.rayon * (1 + .25 * Math.sin(a * 9 + f.angle));
      // Moins large à gauche, pour laisser l'accroche lisible.
      const vx = CENTRE[0] + Math.cos(tour) * r * (Math.cos(tour) < 0 ? .78 : 1.08);
      const vy = CENTRE[1] + f.haut * .8 + Math.sin(tour + f.pente) * .13 + souffle;
      const vz = .22 + Math.sin(tour) * r * .92;
      const gicle = Math.sin(vol * Math.PI) * .32;
      x = mix(x, vx, vol); y = mix(y, vy, vol) + gicle; z = mix(z, vz, vol) + gicle * .5;
      const serre = 1 - aspire, spirale = f.angle + aspire * 7;
      x = mix(x, CARNET[0], aspire) + Math.cos(spirale) * aspire * serre * .3;
      y = mix(y, CARNET[1], aspire) + Math.sin(spirale) * aspire * serre * .34;
      z = mix(z, .06, aspire);
      const e = mix(f.taille, .1, aspire), libre = f.libre ? s * .5 : s * .16 * vol;
      const [w, h] = MODELES[f.modele];
      const tourne = (k) => f.tours[k] * mix(f.libre ? 1 : k === 2 ? 1 : .1, 1, vol) + f.vrille[k] * (vol * .35 + a * vol * .8) + Math.sin(libre * (1 + k * .4) + f.angle) * (f.libre ? .9 : .5 * vol);
      const net = Math.max(0, z - .42), flou = Math.min(.2, net * .22) + (z < -.2 ? .02 : 0);
      return [x, y, z, tourne(0) - (f.libre ? 0 : 1.05 * (1 - vol)), tourne(1), tourne(2), w * e, h * e,
        f.courbe * mix(.35, 1, vol), f.sens, f.modele, flou, op * (1 - part(a, .93, 1)) * (1 - part(z, 1.05, 1.35))];
    }).sort((u, v) => u[2] - v[2]);
    liste.forEach((l, i) => donnees.set(l, i * 13));
    gl.bufferData(gl.ARRAY_BUFFER, donnees, gl.DYNAMIC_DRAW);
    gl.uniform4fv(lien.cadrage, cadrage);
    for (const o of [[.05, -.075], [0, 0]]) {
      gl.uniform2fv(lien.ombre, o);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, TRAMES * TRAMES * 6, NB);
    }
  }

  /* ---------- La scène ---------- */
  function dessiner(p, s) {
    const a = borne(p / FIN);
    vue.style.setProperty('--efface', mix(-20, 130, doux(part(a, .34, .62))) + '%');
    const souffle = Math.sin(a * Math.PI);
    const zoom = 1 + .15 * doux(part(a, .02, .5)) * (1 - doux(part(a, .6, 1))) + .045 * part(p, FIN, 1);
    cadre.style.transform = `translate(${Math.sin(s * 1.7) * .22 * souffle}%, ${Math.cos(s * 1.3) * .22 * souffle}%) scale(${zoom + .006 * souffle})`;
    indice.style.opacity = 1 - part(p, .01, .05);
    peindre(p, s);
  }

  let courant = 0, boucle = 0, avant = 0, visible = true, haut = 0;
  const cible = () => {
    const course = hero.offsetHeight - scene.offsetHeight;
    return course > 0 ? borne((haut - hero.getBoundingClientRect().top) / course) : 1;
  };
  function pas(maintenant) {
    boucle = 0;
    const but = cible();
    const dt = avant ? Math.min(64, maintenant - avant) : 16;
    avant = maintenant;
    // L'image rattrape le défilement sans jamais aller trop vite pour l'œil.
    const envie = (but - courant) * (1 - Math.exp(-dt / 110));
    const limite = dt * .00042;
    courant += Math.max(-limite * 2, Math.min(limite, envie));
    if (Math.abs(but - courant) < .0004) courant = but;
    dessiner(courant, maintenant / 1000);
    // Tant que des papiers volent, ils vivent même sans défilement.
    if (visible && (courant !== but || courant < FIN)) boucle = requestAnimationFrame(pas);
    else avant = 0;
  }
  function reveiller() { if (!boucle && visible) boucle = requestAnimationFrame(pas); }

  function installer() {
    haut = Math.min(0, innerHeight - scene.offsetHeight);
    scene.style.top = haut + 'px';
    L = vue.clientWidth; H = vue.clientHeight;
    const nette = Math.min(devicePixelRatio || 1, 1.75);
    toile.width = L * nette; toile.height = H * nette;
    // Même recadrage que « object-fit: cover » sur la photo.
    const [x0, y0, lx, ly] = portrait.matches ? CADRES.portrait : CADRES.large;
    const rapport = (lx * RATIO) / ly;
    const h = Math.max(H, L / rapport), l = h * rapport;
    const [ox, oy] = getComputedStyle(photo).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
    const gx = (L - l) * ox, gy = (H - h) * oy;
    const ech = h / ly; // pixels pour une hauteur de photo entière
    cadrage = [2 * ech / L, 2 * ech / H,
      2 * (gx + (.5 - x0) * RATIO * ech) / L - 1, 1 - 2 * (gy + (.5 - y0) * ech) / H];
    reveiller();
  }
  preparer();
  installer();
  courant = cible();
  let largeur = innerWidth, hauteur = innerHeight;
  addEventListener('resize', () => {
    // Sur téléphone, la barre d'adresse change la hauteur sans arrêt : on l'ignore.
    if (innerWidth === largeur && Math.abs(innerHeight - hauteur) < 120) return;
    largeur = innerWidth; hauteur = innerHeight;
    if (gl) semer();
    installer();
  });
  addEventListener('load', installer);
  addEventListener('scroll', reveiller, { passive: true });
  new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; reveiller(); }).observe(vue);
  toile.addEventListener('webglcontextlost', () => { gl = null; });
})();
