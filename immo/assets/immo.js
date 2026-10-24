(function () {
  'use strict';

  /* Navigation : état au défilement */
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 16); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Navigation : pastille noire sur la section visible */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function spy() {
    var y = window.scrollY + window.innerHeight * 0.35, cur = -1;
    targets.forEach(function (t, i) { if (t && t.offsetTop <= y) cur = i; });
    var contact = document.getElementById('contact');
    if (contact && contact.offsetTop <= y) cur = -1;
    links.forEach(function (a, i) {
      a.classList.toggle('on', i === cur);
      if (i === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', spy, { passive: true });
  spy();

  /* Révélation à l'entrée */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px 120px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* Parcours : onglets accessibles (flèches, Home, End) */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.flow-tab'));
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t, false); });
    t.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') n = tabs[0];
      else if (e.key === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); select(n, true); }
    });
  });

  /* Coach de visite : échanges d'exemple par profil */
  var scenes = {
    prudent: {
      label: 'Prudent',
      lines: [
        ['b', 'On aime bien, mais c’est un gros engagement. On veut être sûrs de ne pas se tromper.'],
        ['a', 'Je comprends. Qu’est-ce qui vous rassurerait le plus pour avancer sereinement ?'],
        ['b', 'Les diagnostics, et savoir s’il y a des travaux prévus dans l’immeuble.'],
        ['coach', 'Bien joué : question ouverte, pas de pression. Prochaine étape à proposer : envoyer le dossier complet le jour même.']
      ]
    },
    sceptique: {
      label: 'Sceptique',
      lines: [
        ['b', 'Le séjour est un peu sombre, non ? Et la cuisine est petite.'],
        ['a', 'Vous avez raison, elle est orientée nord. En contrepartie, les deux chambres reçoivent le soleil du matin.'],
        ['b', 'Hum. Et le prix est comparable à quoi ?'],
        ['coach', 'Bien joué : le point faible est reconnu, pas défendu. Appuyez maintenant la réponse sur des ventes comparables vérifiables.']
      ]
    },
    presse: {
      label: 'Pressé',
      lines: [
        ['b', 'On visite quatre biens aujourd’hui. Dites-moi l’essentiel, on décide vite.'],
        ['a', 'Trois points : calme, lumière, charges basses. Je peux vous remettre le dossier chiffré dès la fin de la visite.'],
        ['b', 'Parfait. Si ça colle, on fait une offre ce soir.'],
        ['coach', 'Bien joué : synthèse courte, dossier prêt. Préparez le modèle d’offre avant de quitter les lieux.']
      ]
    },
    investisseur: {
      label: 'Investisseur',
      lines: [
        ['b', 'Quel loyer pour ce type de bien dans le secteur, et quelle fiscalité ?'],
        ['a', 'Je vous prépare les loyers constatés sur les dernières locations du quartier, et je vous oriente vers votre conseil pour la fiscalité.'],
        ['b', 'Bien. Et la tendance du quartier ?'],
        ['coach', 'Bien joué : chiffres sourcés, et limite assumée sur le conseil fiscal. Parlez rendement, pas coup de cœur.']
      ]
    }
  };
  var body = document.getElementById('chat-body');
  var tag = document.getElementById('chat-tag');
  function render(key) {
    var s = scenes[key];
    if (!s || !body) return;
    tag.textContent = s.label;
    body.innerHTML = '';
    s.lines.forEach(function (l) {
      var d = document.createElement('div');
      d.className = 'bubble ' + l[0];
      if (l[0] === 'coach') {
        var b = document.createElement('b');
        b.textContent = 'Coach';
        d.appendChild(b);
      }
      d.appendChild(document.createTextNode(l[1]));
      body.appendChild(d);
    });
    body.classList.remove('swap');
    void body.offsetWidth;
    body.classList.add('swap');
  }
  var pbtns = document.querySelectorAll('.profiles button');
  pbtns.forEach(function (b) {
    b.addEventListener('click', function () {
      pbtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      render(b.getAttribute('data-p'));
    });
  });
  render('prudent');

  /* Calculateur : arithmétique pure sur les valeurs saisies */
  var $ = function (id) { return document.getElementById(id); };
  var fmt = new Intl.NumberFormat('fr-FR');
  function paint(r) {
    var p = ((r.value - r.min) / (r.max - r.min)) * 100;
    r.style.setProperty('--p', p + '%');
  }
  function calc() {
    var n = +$('c-n').value, h = +$('c-h').value, p = +$('c-p').value, c = +$('c-c').value;
    var hours = n * h * (p / 100) * 4.33;
    $('o-n').textContent = n;
    $('o-h').textContent = h + ' h';
    $('o-p').textContent = p + ' %';
    $('o-c').textContent = c + ' €';
    $('r-h').textContent = fmt.format(Math.round(hours));
    $('r-e').textContent = fmt.format(Math.round(hours * c)) + ' €';
    $('r-v').textContent = '≈ ' + fmt.format(Math.round(hours * 2));
    ['c-n', 'c-h', 'c-p', 'c-c'].forEach(function (id) { paint($(id)); });
  }
  ['c-n', 'c-h', 'c-p', 'c-c'].forEach(function (id) { $(id).addEventListener('input', calc); });
  calc();

  /* Formulaire : retour de contact.php (?sent=1 / ?sent=0) et contrôle minimal */
  var flash = $('flash');
  var qs = new URLSearchParams(window.location.search);
  function say(kind, msg) {
    flash.innerHTML = '';
    var d = document.createElement('div');
    d.className = 'flash ' + kind;
    d.textContent = msg;
    flash.appendChild(d);
  }
  if (qs.get('sent') === '1') {
    say('ok', 'Merci, votre demande est bien partie. Nous vous répondons sous un jour ouvré.');
    document.getElementById('contact').scrollIntoView();
  } else if (qs.get('sent') === '0') {
    say('ko', 'L’envoi n’a pas abouti. Vérifiez vos informations et réessayez.');
    document.getElementById('contact').scrollIntoView();
  }
  var form = $('form');
  if (form) {
    form.addEventListener('submit', function (e) {
      var bad = ['f-name', 'f-email', 'f-message'].filter(function (id) { return !$(id).value.trim(); });
      if (bad.length) {
        e.preventDefault();
        say('ko', 'Merci de renseigner votre nom, votre email et quelques lignes sur votre agence.');
        $(bad[0]).focus();
      }
    });
  }
})();
