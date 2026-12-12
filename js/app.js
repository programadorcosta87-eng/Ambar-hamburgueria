(() => {
'use strict';

/* ============ 1. CONFIGURAÇÃO (edite aqui) ============ */
const CONFIG = Object.freeze({
  // Número do WhatsApp só com dígitos, com DDI e DDD (ex.: '5571999999999'). Vazio = não configurado.
  whatsappNumber: '',
  // Redes sociais: use URLs https:// completas. Vazio = não configurado.
  social: Object.freeze({ instagram: '', facebook: '', youtube: '' }),
  deliveryFeeCents: 800,   // taxa de entrega demonstrativa
  maxQty: 20               // limite por item
});

/* ============ 2. DADOS ============ */
const CATEGORIES = [
  { id: 'todos', label: 'Todos' }, { id: 'hamburgueres', label: 'Hambúrgueres' },
  { id: 'combos', label: 'Combos' }, { id: 'batatas', label: 'Batatas' },
  { id: 'bebidas', label: 'Bebidas' }, { id: 'sobremesas', label: 'Sobremesas' }
];
const CAT_LABEL = Object.fromEntries(CATEGORIES.map(c => [c.id, c.label]));
const P = (id, cat, name, price, art, variant, desc, ingredients, badge, badgeKind) =>
  ({ id, cat, name, price, art, variant, desc, ingredients, badge, badgeKind });
const PRODUCTS = Object.freeze([
  P('ambar-classico','hamburgueres','Âmbar Clássico',3890,'burger','v-ambar','Blend de 180 g na brasa, cheddar maturado, alface, tomate e o molho da casa no brioche tostado.',['Blend bovino 180 g','Cheddar maturado','Alface','Tomate','Molho da casa','Pão brioche'],'Mais pedido'),
  P('brasa-bacon','hamburgueres','Brasa Bacon',4490,'burger','v-bacon','Bacon defumado crocante, cheddar derretido e maionese de páprica sobre o blend de 180 g.',['Blend bovino 180 g','Bacon defumado','Cheddar','Maionese de páprica','Pão brioche'],'Assinatura','gold'),
  P('smash-cebola','hamburgueres','Smash Cebola Caramelizada',4290,'burger','v-smash','Dois smashes de 90 g com crosta dourada, cebola caramelizada lentamente e queijo branco.',['2 smashes de 90 g','Cebola caramelizada','Queijo branco','Picles','Pão brioche']),
  P('blue-nobre','hamburgueres','Blue Nobre',4690,'burger','v-blue','Gorgonzola cremoso, geleia de cebola roxa e rúcula fresca sobre blend de 180 g.',['Blend bovino 180 g','Gorgonzola','Geleia de cebola roxa','Rúcula','Pão brioche']),
  P('veggie-jardim','hamburgueres','Veggie Jardim',3690,'burger','v-veggie','Hambúrguer de grão-de-bico e cogumelos, creme de abacate, tomate e folhas frescas.',['Grão-de-bico','Cogumelos','Creme de abacate','Tomate','Folhas frescas','Pão brioche'],'Vegetariano','veg'),
  P('frango-crocante','hamburgueres','Frango Crocante',3790,'burger','v-frango','Sobrecoxa empanada e crocante, queijo prato, alface e maionese de mostarda e mel.',['Sobrecoxa empanada','Queijo prato','Alface','Maionese de mostarda e mel','Pão brioche'],'Novo','gold'),
  P('combo-classico','combos','Combo Clássico',5290,'combo','v-ambar','Âmbar Clássico + Batata Rústica + Cola Artesanal 350 ml.',['Âmbar Clássico','Batata Rústica','Cola Artesanal 350 ml']),
  P('combo-bacon','combos','Combo Brasa Bacon',6490,'combo','v-combo2','Brasa Bacon + Batata Cheddar & Bacon + Cola Artesanal 350 ml.',['Brasa Bacon','Batata Cheddar & Bacon','Cola Artesanal 350 ml'],'Assinatura','gold'),
  P('combo-dupla','combos','Combo Dupla',10990,'combo','v-limonada','Dois Âmbar Clássico, batata rústica para dividir e duas limonadas da casa.',['2x Âmbar Clássico','Batata Rústica grande','2x Limonada da Casa 400 ml'],'Para dividir'),
  P('batata-rustica','batatas','Batata Rústica',1890,'fries','v-ambar','Cortes rústicos com casca, fritura dupla e sal defumado.',['Batata com casca','Sal defumado','Fritura dupla']),
  P('batata-cheddar','batatas','Batata Cheddar & Bacon',2790,'fries','v-cheddar','Batata coberta com creme de cheddar e farofa de bacon crocante.',['Batata','Creme de cheddar','Farofa de bacon'],'Mais pedido'),
  P('aneis-cebola','batatas','Anéis de Cebola',2490,'rings','v-ambar','Empanados na hora, crocantes por fora e macios por dentro, com molho barbecue defumado.',['Cebola','Empanado crocante','Molho barbecue']),
  P('cola-artesanal','bebidas','Cola Artesanal 350 ml',900,'glass','v-cola','Refrigerante de cola bem gelado, servido com gelo.',['Cola artesanal','Gelo']),
  P('limonada-casa','bebidas','Limonada da Casa 400 ml',1200,'glass','v-limonada','Limão siciliano, hortelã e um toque de açúcar demerara.',['Limão siciliano','Hortelã','Açúcar demerara']),
  P('ipa-artesanal','bebidas','Cerveja Artesanal IPA 355 ml',2100,'glass','v-ipa','Amargor equilibrado e notas cítricas. Bebida alcoólica: venda apenas para maiores de 18 anos.',['Malte','Lúpulo','Água'],'+18','gold'),
  P('brownie-sorvete','sobremesas','Brownie com Sorvete',2200,'brownie','v-ambar','Brownie de chocolate meio amargo com sorvete de creme e calda quente.',['Chocolate meio amargo','Sorvete de creme','Calda de chocolate']),
  P('milkshake-chocolate','sobremesas','Milkshake de Chocolate',2400,'shake','v-choco','Cremoso, com chantilly, calda de chocolate e cereja.',['Sorvete','Leite','Chocolate','Chantilly','Cereja'],'Novo','gold'),
  P('cheesecake-vermelhas','sobremesas','Cheesecake de Frutas Vermelhas',2300,'cake','v-ambar','Base crocante de biscoito e cobertura de geleia de frutas vermelhas.',['Cream cheese','Biscoito','Geleia de frutas vermelhas'])
]);
const BY_ID = new Map(PRODUCTS.map(p => [p.id, p]));

/* ============ 3. UTILITÁRIOS ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const SVG_NS = 'http://www.w3.org/2000/svg';
const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const money = cents => BRL.format(cents / 100);
const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const reduced = () => mqReduce.matches;
/* addEventListener em MediaQueryList não existe em Safari ≤13 */
const onMq = (mq, fn) => { if (mq.addEventListener) mq.addEventListener('change', fn); else if (mq.addListener) mq.addListener(fn); };

function h(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function svgUse(id, cls, label) {
  const s = document.createElementNS(SVG_NS, 'svg');
  if (cls) s.setAttribute('class', cls);
  s.setAttribute('focusable', 'false');
  if (label) { s.setAttribute('role', 'img'); s.setAttribute('aria-label', label); }
  else s.setAttribute('aria-hidden', 'true');
  const u = document.createElementNS(SVG_NS, 'use');
  u.setAttribute('href', '#' + id);
  u.setAttribute('width', '100%'); u.setAttribute('height', '100%');
  s.append(u);
  return s;
}
const icon = id => svgUse(id, 'icon');
const productArt = (p, label) => svgUse('art-' + p.art, 'art ' + p.variant, label);

/* ============ MÍDIA: fotos (Unsplash) e vídeo (Pexels) — hospedados fora; dependem de internet ============ */
const PHOTO = Object.freeze({
  'ambar-classico': '1534790566855-4cb788d389ec', 'brasa-bacon': '1639020715395-487e2d63b927',
  'smash-cebola': '1553979459-d2229ba7433b', 'blue-nobre': '1542574271-7f3b92e6c821',
  'veggie-jardim': '1788601405384-c749fb2147f9', 'frango-crocante': '1481070555726-e2fe8357725c',
  'combo-classico': '1633633514457-1a49f9a82389', 'combo-bacon': '1561758033-d89a9ad46330', 'combo-dupla': '1768933227584-f9be340e7f1a',
  'batata-rustica': '1598679253544-2c97992403ea', 'batata-cheddar': '1579235813766-7950716249b3', 'aneis-cebola': '1639024471283-03518883512d',
  'cola-artesanal': '1574706226623-e5cc0da928c6', 'limonada-casa': '1573624658129-3f7856192f19', 'ipa-artesanal': '1663060435381-7a3d91a59836',
  'brownie-sorvete': '1566855833528-35bcc17ae9ce',
  /* Fotos reais de sobremesas — autores e páginas de origem listados no README. */
  'milkshake-chocolate': '1761637592257-3c5911ae5a3a',
  'cheesecake-vermelhas': '1744421460450-80702774eb9e'
});
const VIDEO = Object.freeze({
  src: 'https://videos.pexels.com/video-files/4131833/4131833-hd_1920_1080_24fps.mp4',
  poster: 'https://images.pexels.com/videos/4131833/pexels-photo-4131833.jpeg?auto=compress&w=1260&h=750&dpr=1'
});
const unsplash = (key, w, ht) => 'https://images.unsplash.com/photo-' + key + '?auto=format&fit=crop&q=70&w=' + w + '&h=' + ht;
/* Coloca a foto sobre a ilustração. Se falhar (offline, bloqueio, 404), a foto é descartada e a ilustração continua. */
function attachPhoto(host, key, o) {
  if (!key || !/^\d+-[0-9a-f]+$/.test(key)) return;
  const img = new Image();
  img.className = 'photo'; img.alt = o.alt || '';
  img.decoding = 'async'; img.loading = o.eager ? 'eager' : 'lazy';
  if (o.eager) img.fetchPriority = 'high';
  img.referrerPolicy = 'no-referrer';
  img.width = o.w; img.height = o.h; img.sizes = o.sizes;
  img.srcset = unsplash(key, o.w, o.h) + ' ' + o.w + 'w, ' + unsplash(key, o.w * 2, o.h * 2) + ' ' + (o.w * 2) + 'w';
  img.src = unsplash(key, o.w, o.h);
  img.addEventListener('load', () => {
    if (!img.isConnected) return;   /* foto atrasada de um painel já substituído */
    host.classList.add('is-photo');
    const s = host.querySelector('svg[role="img"]'); if (s) s.setAttribute('aria-hidden', 'true');
  }, { once: true });
  img.addEventListener('error', () => img.remove(), { once: true });
  host.append(img);
}

/* Avisos: toast visual (popover, fica acima dos diálogos) + região viva para leitores de tela */
const toastEl = $('#toast'), pageLive = $('#page-live'), cartLive = $('#cart-live');
const cartDialog = $('#cart-dialog'), detailDialog = $('#detail-dialog');
let toastTimer = 0;
function announce(msg) {
  const target = cartDialog.open ? cartLive : pageLive;
  target.textContent = '';
  setTimeout(() => { target.textContent = msg; }, 40);
}
function toast(msg) {
  toastEl.textContent = msg;
  try { if (!toastEl.matches(':popover-open')) toastEl.showPopover(); } catch (_) { toastEl.style.setProperty('display', 'block'); }
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    try { toastEl.hidePopover(); } catch (_) { toastEl.style.removeProperty('display'); toastEl.textContent = ''; }
  }, 2600);
  announce(msg);
}
function bump(el) { if (!reduced()) el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'ease-out' }); }

/* ============ 4. INTERFACE: cabeçalho, menu, rolagem ============ */
const header = $('.site-header'), nav = $('#site-nav'), toggle = $('#menu-toggle');
const mqDesktop = window.matchMedia('(min-width: 960px)');
function setMenu(open, refocus) {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  if (!open && refocus) toggle.focus();
}
const menuOpen = () => nav.classList.contains('is-open');
toggle.addEventListener('click', () => setMenu(!menuOpen()));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuOpen()) setMenu(false, true); });
document.addEventListener('click', e => { if (menuOpen() && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false); });
onMq(mqDesktop, () => setMenu(false));
$('.nav-cta').addEventListener('click', () => setMenu(false));

const hero = $('#inicio'), heroArt = $('#hero-art');
const sectionIds = ['inicio', 'cardapio', 'sobre', 'diferenciais', 'depoimentos', 'contato'];
const sections = sectionIds.map(id => $('#' + id));
const navLinks = new Map($$('.nav a').map(a => [a.getAttribute('href').slice(1), a]));
let heroVisible = true, ticking = false, activeId = '';
function frame() {
  ticking = false;
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 8);
  if (heroVisible && !reduced()) heroArt.style.setProperty('--sy', String(Math.min(y, 900)));
  let cur = sectionIds[0];
  const line = window.innerHeight * 0.35;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) cur = sectionIds[i]; });
  if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) cur = sectionIds[sectionIds.length - 1];
  if (cur !== activeId) {
    activeId = cur;
    navLinks.forEach((a, id) => {
      const on = id === cur;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
}
function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });

if ('IntersectionObserver' in window) {
  new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; hero.classList.toggle('is-offscreen', !en.isIntersecting); }).observe(hero);
}
/* Parallax com ponteiro (apenas ponteiro fino e sem redução de movimento) */
if (window.matchMedia('(pointer: fine)').matches) {
  let raf = 0;
  hero.addEventListener('pointermove', e => {
    if (reduced() || raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const r = heroArt.getBoundingClientRect();
      heroArt.style.setProperty('--mx', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
      heroArt.style.setProperty('--my', (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
    });
  });
  hero.addEventListener('pointerleave', () => { heroArt.style.setProperty('--mx', '0'); heroArt.style.setProperty('--my', '0'); });
}
/* Brasas decorativas e marquee */
(function decorate() {
  const box = $('#embers');
  for (let i = 0; i < 12; i++) {
    const s = h('span', 'ember');
    s.style.setProperty('--x', (14 + ((i * 53) % 72)) + '%');
    s.style.setProperty('--s', (4 + (i % 4) * 2) + 'px');
    s.style.setProperty('--d', (5 + (i % 5)) + 's');
    s.style.setProperty('--dl', (-(i * 0.9)).toFixed(1) + 's');
    s.style.setProperty('--dx', (((i % 5) - 2) * 18) + 'px');
    box.append(s);
  }
  const track = $('#marquee-track');
  const clone = track.firstElementChild.cloneNode(true);
  clone.setAttribute('aria-hidden', 'true');
  track.append(clone);
})();
/* Revelação ao rolar (também usada pelos cartões, criados depois) */
const revealIO = ('IntersectionObserver' in window && !reduced())
  ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); revealIO.unobserve(en.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
  : null;
function observeReveals(root) {
  $$('.reveal:not(.is-in)', root || document).forEach(el => { if (revealIO) revealIO.observe(el); else el.classList.add('is-in'); });
}
$$('.feature-grid').forEach(g => $$('.reveal', g).forEach((el, i) => el.style.setProperty('--d', i * 90 + 'ms')));
/* Destaque de luz nos diferenciais */
$$('.feature').forEach(el => el.addEventListener('pointermove', e => {
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
  el.style.setProperty('--my', (e.clientY - r.top) + 'px');
}));
/* Carrossel de depoimentos */
(function testimonials() {
  const track = $('#testi-track'), bar = $('#testi-bar'), prev = $('#testi-prev'), next = $('#testi-next');
  const max = () => track.scrollWidth - track.clientWidth;
  function update() {
    bar.hidden = max() <= 2;
    prev.setAttribute('aria-disabled', String(track.scrollLeft <= 2));
    next.setAttribute('aria-disabled', String(track.scrollLeft >= max() - 2));
  }
  const go = dir => {
    const first = track.firstElementChild;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = first ? first.getBoundingClientRect().width + gap : track.clientWidth;
    track.scrollBy({ left: dir * step, behavior: reduced() ? 'auto' : 'smooth' });
  };
  prev.addEventListener('click', () => { if (prev.getAttribute('aria-disabled') !== 'true') go(-1); });
  next.addEventListener('click', () => { if (next.getAttribute('aria-disabled') !== 'true') go(1); });
  track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(track); else window.addEventListener('resize', update);
  update();
})();
/* Foto do hero */
attachPhoto($('#hero-host'), PHOTO['brasa-bacon'], { w: 640, h: 640, sizes: '(max-width: 960px) 90vw, 480px', eager: true, alt: 'Foto ilustrativa de um hambúrguer artesanal com bacon e queijo' });
/* Vídeo ambiente (só carrega perto da tela, sem economia de dados/rede lenta/movimento reduzido) */
(function aboutVideo() {
  const fig = $('#about-video-fig'), v = $('#about-video'), btn = $('#vid-toggle');
  const conn = navigator.connection || {};
  const wide = window.matchMedia('(min-width: 720px)');   /* vídeo de 1080p só em telas maiores */
  const allowed = () => !reduced() && wide.matches && !conn.saveData && !/^(slow-2g|2g|3g)$/.test(conn.effectiveType || '');
  let requested = false, ready = false, visible = false, userPaused = false;
  const label = () => { const on = !v.paused; btn.dataset.playing = String(on); btn.setAttribute('aria-label', on ? 'Pausar vídeo' : 'Reproduzir vídeo'); };
  const sync = () => {
    if (!ready) return;
    if (visible && !userPaused && allowed()) v.play().catch(() => {}).then(label); else { v.pause(); label(); }
  };
  v.muted = true;
  v.addEventListener('canplay', () => { ready = true; fig.hidden = false; label(); sync(); }, { once: true });
  v.addEventListener('error', () => { ready = false; fig.hidden = true; });
  v.addEventListener('play', label); v.addEventListener('pause', label);
  btn.addEventListener('click', () => { userPaused = v.paused ? false : true; if (v.paused) sync(); else v.pause(); label(); });
  onMq(mqReduce, sync);
  onMq(wide, () => { if (visible && !requested && allowed()) { requested = true; v.poster = VIDEO.poster; v.src = VIDEO.src; v.load(); } sync(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !requested && allowed()) { requested = true; v.poster = VIDEO.poster; v.src = VIDEO.src; v.load(); }
      sync();
    }, { rootMargin: '200px' }).observe($('.about-card'));
  }
})();
$('#year').textContent = String(new Date().getFullYear());

/* ============ 5. CARDÁPIO E FILTROS ============ */
const grid = $('#menu-grid'), filtersBox = $('#filters'), countEl = $('#menu-count');
const cells = new Map();   // id -> { li, pill }
let activeCat = 'todos', filterToken = 0;

function buildCard(p, i) {
  const li = h('li', 'cell reveal'); li.dataset.cat = p.cat;
  li.style.setProperty('--i', String(i));
  const card = h('article', 'card');
  const media = h('button', 'card-media tint-' + p.cat); media.type = 'button';
  media.dataset.action = 'details'; media.dataset.id = p.id;
  media.setAttribute('aria-label', 'Ver detalhes: ' + p.name);
  media.append(productArt(p));
  attachPhoto(media, PHOTO[p.id], { w: 480, h: 384, sizes: '(max-width: 600px) 90vw, 300px' });
  if (p.badge) media.append(h('span', 'badge-tag' + (p.badgeKind === 'veg' ? ' is-veg' : p.badgeKind === 'gold' ? ' is-gold' : ''), p.badge));
  const pill = h('span', 'in-cart'); pill.hidden = true; media.append(pill);
  const body = h('div', 'card-body');
  const foot = h('div', 'card-foot');
  const add = h('button', 'btn btn-add'); add.type = 'button';
  add.dataset.action = 'add'; add.dataset.id = p.id;
  add.setAttribute('aria-label', 'Adicionar ' + p.name + ' ao pedido');
  add.append(icon('i-plus'), h('span', 'lbl', 'Adicionar'));
  foot.append(h('p', 'price', money(p.price)), add);
  body.append(h('h3', 'card-title', p.name), h('p', 'card-desc', p.desc), foot);
  card.append(media, body); li.append(card);
  cells.set(p.id, { li, pill });
  return li;
}
function renderMenu() {
  const frag = document.createDocumentFragment();
  PRODUCTS.forEach((p, i) => frag.append(buildCard(p, i)));
  grid.append(frag);
  CATEGORIES.forEach(c => {
    const n = c.id === 'todos' ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === c.id).length;
    const b = h('button', 'filter'); b.type = 'button'; b.dataset.cat = c.id;
    b.setAttribute('aria-pressed', String(c.id === activeCat));
    b.append(h('span', null, c.label), h('span', 'n', String(n)));
    filtersBox.append(b);
  });
  updateCount();
}
function updateCount() {
  const n = PRODUCTS.filter(p => activeCat === 'todos' || p.cat === activeCat).length;
  countEl.textContent = 'Mostrando ' + n + (n === 1 ? ' item' : ' itens') + ' — ' + CAT_LABEL[activeCat];
}
function applyFilter(cat) {
  if (cat === activeCat || !CAT_LABEL[cat]) return;
  activeCat = cat;
  $$('.filter', filtersBox).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cat === cat)));
  const token = ++filterToken;
  const run = () => {
    let i = 0;
    PRODUCTS.forEach(p => {
      const { li } = cells.get(p.id), show = cat === 'todos' || p.cat === cat;
      li.hidden = !show;
      if (show) { li.classList.add('is-in'); li.style.setProperty('--i', String(i++)); }
    });
    updateCount();
    grid.classList.add('is-entering');
    grid.classList.remove('is-switching');
  };
  if (reduced()) { run(); return; }
  grid.classList.remove('is-entering');
  grid.classList.add('is-switching');
  setTimeout(() => { if (token === filterToken) run(); }, 200);
}
filtersBox.addEventListener('click', e => { const b = e.target.closest('.filter'); if (b) applyFilter(b.dataset.cat); });
grid.addEventListener('click', e => {
  const b = e.target.closest('[data-action]');
  if (!b || !BY_ID.has(b.dataset.id)) return;
  if (b.dataset.action === 'details') openDetail(b.dataset.id);
  else if (b.dataset.action === 'add' && addToCart(b.dataset.id)) flashAdded(b);
});
function flashAdded(btn) {
  const lbl = $('.lbl', btn);
  btn.classList.add('is-added'); lbl.textContent = 'Adicionado';
  clearTimeout(btn._t);
  btn._t = setTimeout(() => { btn.classList.remove('is-added'); lbl.textContent = 'Adicionar'; }, 1200);
}

/* ============ 6. DIÁLOGOS ============ */
function syncLock() { document.documentElement.classList.toggle('lock', !!document.querySelector('dialog[open]')); }
function openDialog(d) {
  if (d.open) return;
  if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');   /* sem <dialog>: abre sem modal nativo */
  syncLock();
}
[cartDialog, detailDialog].forEach(d => {
  d.addEventListener('close', syncLock);
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
});
let detailId = null;
function openDetail(id) {
  const p = BY_ID.get(id); if (!p) return;
  detailId = id;
  const art = $('#detail-art');
  art.className = 'modal-art tint-' + p.cat;
  art.replaceChildren(productArt(p, 'Ilustração: ' + p.name));
  attachPhoto(art, PHOTO[p.id], { w: 720, h: 720, sizes: '(max-width: 760px) 90vw, 440px', alt: 'Foto ilustrativa: ' + p.name, eager: true });
  $('#detail-cat').textContent = CAT_LABEL[p.cat];
  $('#detail-title').textContent = p.name;
  $('#detail-desc').textContent = p.desc;
  $('#detail-price').textContent = money(p.price);
  $('#detail-ingredients').replaceChildren(...p.ingredients.map(t => h('li', null, t)));
  $('#detail-note').textContent = 'Item e preço demonstrativos. A foto é ilustrativa e pode não representar exatamente o item.';
  openDialog(detailDialog);
}
$('#detail-add').addEventListener('click', () => { if (detailId && addToCart(detailId)) detailDialog.close(); });

/* ============ 7. CARRINHO ============ */
const STORE_KEY = 'ambar.cart.v1';
const cart = new Map();            // id -> quantidade (inteiro)
const rows = new Map();            // id -> elementos da linha
const listEl = $('#cart-list'), emptyEl = $('#cart-empty'), extraEl = $('#cart-extra');
const badgeEl = $('#cart-badge'), cartBtn = $('#cart-open'), statusEl = $('#cart-status');
const btnWa = $('#btn-wa'), btnCopy = $('#btn-copy'), btnClear = $('#btn-clear'), clearLbl = $('#btn-clear-lbl');
const notesEl = $('#cart-notes'), fallbackEl = $('#cart-fallback');
const fulfil = () => ($('input[name="fulfil"]:checked') || {}).value === 'entrega' ? 'entrega' : 'retirada';

function loadCart() {
  try {
    const data = JSON.parse(sessionStorage.getItem(STORE_KEY) || '[]');
    if (!Array.isArray(data)) return;
    data.slice(0, 60).forEach(r => {
      if (!Array.isArray(r)) return;
      const [id, q] = r;
      if (typeof id === 'string' && BY_ID.has(id) && Number.isInteger(q) && q >= 1 && q <= CONFIG.maxQty && !cart.has(id)) cart.set(id, q);
    });
  } catch (_) { /* armazenamento indisponível ou corrompido: começa vazio */ }
}
function saveCart() { try { sessionStorage.setItem(STORE_KEY, JSON.stringify(Array.from(cart))); } catch (_) { /* ignora */ } }

function totals() {
  let subtotal = 0, count = 0;
  cart.forEach((q, id) => { subtotal += BY_ID.get(id).price * q; count += q; });
  const mode = fulfil();
  const delivery = mode === 'entrega' && subtotal > 0 ? CONFIG.deliveryFeeCents : 0;
  return { subtotal, count, mode, delivery, total: subtotal + delivery };
}
function addToCart(id, n = 1) {
  const p = BY_ID.get(id); if (!p) return false;
  const cur = cart.get(id) || 0;
  if (cur >= CONFIG.maxQty) { toast('Limite de ' + CONFIG.maxQty + ' unidades por item.'); return false; }
  cart.set(id, Math.min(CONFIG.maxQty, cur + n));
  toast(p.name + ' adicionado ao pedido');
  bump(cartBtn); onCartChange();
  return true;
}
function setQty(id, q) {
  if (!cart.has(id)) return;
  if (q < 1 || q > CONFIG.maxQty) return;
  cart.set(id, q); onCartChange();
  announce(BY_ID.get(id).name + ': quantidade ' + q);
}
function removeItem(id, row) {
  const next = row && (row.li.nextElementSibling || row.li.previousElementSibling);
  const wasFocus = row && row.li.contains(document.activeElement);
  cart.delete(id); onCartChange();
  announce(BY_ID.get(id).name + ' removido do pedido');
  if (wasFocus) {
    const nb = next && $('[data-act="remove"]', next);
    (nb || (!cart.size ? $('#goto-menu') : $('[data-close]', cartDialog))).focus();
  }
}
function createRow(p) {
  const li = h('li', 'cart-item'); li.dataset.id = p.id;
  const art = h('div', 'ci-art'); art.append(productArt(p));
  attachPhoto(art, PHOTO[p.id], { w: 120, h: 120, sizes: '60px' });
  const info = h('div'); const name = h('p', 'ci-name', p.name), unit = h('p', 'ci-unit', money(p.price) + ' cada');
  info.append(name, unit);
  const line = h('p', 'ci-line');
  const ctrl = h('div', 'ci-ctrl');
  const st = h('div', 'stepper');
  const minus = h('button'); minus.type = 'button'; minus.dataset.act = 'dec'; minus.append(icon('i-minus'));
  minus.setAttribute('aria-label', 'Diminuir quantidade de ' + p.name);
  const qty = h('span', 'qty'); qty.setAttribute('aria-hidden', 'true');
  const plus = h('button'); plus.type = 'button'; plus.dataset.act = 'inc'; plus.append(icon('i-plus'));
  plus.setAttribute('aria-label', 'Aumentar quantidade de ' + p.name);
  st.append(minus, qty, plus);
  const rm = h('button', 'link-btn'); rm.type = 'button'; rm.dataset.act = 'remove';
  rm.setAttribute('aria-label', 'Remover ' + p.name + ' do pedido');
  rm.append(icon('i-trash'), h('span', null, 'Remover'));
  ctrl.append(st, rm);
  li.append(art, info, line, ctrl);
  return { li, qty, line, minus, plus };
}
function onCartChange() { fallbackEl.hidden = true; renderCart(); saveCart(); }
function renderCart() {
  rows.forEach((r, id) => { if (!cart.has(id)) { r.li.remove(); rows.delete(id); } });
  cart.forEach((q, id) => {
    const p = BY_ID.get(id);
    let r = rows.get(id);
    if (!r) { r = createRow(p); rows.set(id, r); listEl.append(r.li); }
    r.qty.textContent = String(q);
    r.line.textContent = money(p.price * q);
    r.minus.setAttribute('aria-disabled', String(q <= 1));
    r.plus.setAttribute('aria-disabled', String(q >= CONFIG.maxQty));
  });
  const t = totals(), empty = cart.size === 0;
  emptyEl.hidden = !empty; extraEl.hidden = empty; listEl.hidden = empty;
  badgeEl.textContent = String(t.count);
  badgeEl.hidden = t.count === 0;
  cartBtn.setAttribute('aria-label', 'Abrir pedido, ' + t.count + (t.count === 1 ? ' item' : ' itens'));
  $('#cart-sub').textContent = empty ? 'Nenhum item' : t.count + (t.count === 1 ? ' item' : ' itens');
  $('#t-sub').textContent = money(t.subtotal);
  $('#t-fee-label').textContent = t.mode === 'entrega' ? 'Entrega (taxa demonstrativa)' : 'Retirada no balcão';
  $('#t-fee').textContent = t.mode === 'entrega' ? money(t.delivery) : 'sem taxa';
  $('#t-total').textContent = money(t.total);
  [btnWa, btnCopy, btnClear].forEach(b => { b.disabled = empty; });
  cells.forEach(({ pill }, id) => {
    const q = cart.get(id) || 0;
    pill.hidden = q === 0; pill.textContent = q ? 'No pedido: ' + q : '';
  });
  if (empty) { resetClearConfirm(); fallbackEl.hidden = true; }
  if (cartDialog.open && (document.activeElement === document.body || document.activeElement.disabled)) {
    (empty ? $('#goto-menu') : $('[data-close]', cartDialog)).focus();
  }
}
listEl.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const li = b.closest('.cart-item'), id = li && li.dataset.id;
  if (!id || !cart.has(id) || b.getAttribute('aria-disabled') === 'true') return;
  if (b.dataset.act === 'inc') setQty(id, cart.get(id) + 1);
  else if (b.dataset.act === 'dec') setQty(id, cart.get(id) - 1);
  else if (b.dataset.act === 'remove') removeItem(id, rows.get(id));
});
$$('input[name="fulfil"]').forEach(r => r.addEventListener('change', renderCart));

/* Esvaziar com confirmação em dois passos */
let clearTimer = 0, clearArmed = false;
function resetClearConfirm() { clearTimeout(clearTimer); clearArmed = false; btnClear.classList.remove('is-confirm'); clearLbl.textContent = 'Esvaziar pedido'; }
btnClear.addEventListener('click', () => {
  if (!clearArmed) {
    clearArmed = true; btnClear.classList.add('is-confirm'); clearLbl.textContent = 'Confirmar: esvaziar tudo?';
    clearTimer = setTimeout(resetClearConfirm, 3500);
    return;
  }
  cart.clear(); resetClearConfirm(); onCartChange(); setStatus('');
  announce('Pedido esvaziado');
});

/* Resumo, cópia e WhatsApp */
function sanitizeNote(s) {
  return String(s || '').replace(/[\u0000-\u001F\u007F-\u009F‪-‮⁦-⁩​-‏]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140);
}
function buildSummary() {
  const t = totals(), lines = ['Pedido — Âmbar Hamburgueria (projeto demonstrativo)', ''];
  cart.forEach((q, id) => { const p = BY_ID.get(id); lines.push(q + 'x ' + p.name + ' — ' + money(p.price * q)); });
  lines.push('', 'Subtotal: ' + money(t.subtotal));
  lines.push(t.mode === 'entrega' ? 'Entrega (taxa demonstrativa): ' + money(t.delivery) : 'Retirada no balcão: sem taxa');
  lines.push('Total: ' + money(t.total));
  const note = sanitizeNote(notesEl.value);
  if (note) lines.push('', 'Observações: ' + note);
  return lines.join('\n');
}
function setStatus(msg, warn) { statusEl.textContent = msg; statusEl.classList.toggle('is-warn', !!warn); }
btnCopy.addEventListener('click', async () => {
  if (!cart.size) return;
  const text = buildSummary();
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      fallbackEl.hidden = true; setStatus('Resumo copiado. Cole onde quiser — nada foi enviado.'); return;
    }
  } catch (_) { /* cai no plano B */ }
  fallbackEl.hidden = false; fallbackEl.value = text; fallbackEl.focus(); fallbackEl.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
  setStatus(ok ? 'Resumo copiado. Nada foi enviado.' : 'Não foi possível copiar automaticamente. Copie o texto abaixo manualmente.', !ok);
});
function waUrl(text) {
  const n = String(CONFIG.whatsappNumber || '').replace(/\D/g, '');
  if (!/^\d{10,15}$/.test(n)) return null;
  return 'https://wa.me/' + n + '?text=' + encodeURIComponent(text);
}
function openExternal(url) {
  const a = document.createElement('a');
  a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
  document.body.append(a); a.click(); a.remove();
}
btnWa.addEventListener('click', () => {
  if (!cart.size) return;
  const url = waUrl(buildSummary());
  if (!url) { setStatus('WhatsApp ainda não configurado. Defina CONFIG.whatsappNumber em js/app.js. Use “Copiar resumo” por enquanto.', true); return; }
  openExternal(url);
  setStatus('Abrindo o WhatsApp com o resumo. O pedido só vale depois que você enviar a mensagem por lá.');
});
$('#contact-wa').addEventListener('click', () => {
  const url = waUrl('Olá! Gostaria de saber mais sobre o cardápio da Âmbar (projeto demonstrativo).');
  if (!url) { $('#contact-wa-note').hidden = false; toast('WhatsApp ainda não configurado.'); return; }
  openExternal(url);
});
$('#contact-wa-note').hidden = !!waUrl('x');

/* Abrir/fechar carrinho */
function openCart() { setMenu(false); setStatus(''); fallbackEl.hidden = true; openDialog(cartDialog); }
document.addEventListener('click', e => { if (e.target.closest('[data-open-cart]')) openCart(); });
$('#goto-menu').addEventListener('click', () => {
  cartDialog.close();
  $('#cardapio').scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' });
});

/* ============ 8. REDES SOCIAIS ============ */
const NETWORKS = [['instagram', 'Instagram', 'i-instagram'], ['facebook', 'Facebook', 'i-facebook'], ['youtube', 'YouTube', 'i-youtube']];
function safeHttps(u) {
  try { const x = new URL(String(u || '')); return x.protocol === 'https:' ? x.href : null; } catch (_) { return null; }
}
$$('[data-social-list]').forEach(box => NETWORKS.forEach(([key, label, ic]) => {
  const href = safeHttps(CONFIG.social[key]);
  let el;
  if (href) {
    el = h('a', 'icon-btn'); el.href = href; el.target = '_blank'; el.rel = 'noopener noreferrer';
    el.setAttribute('aria-label', label + ' (abre em nova aba)');
  } else {
    el = h('button', 'icon-btn is-pending'); el.type = 'button';
    el.setAttribute('aria-label', label + ' — link ainda não configurado');
    el.addEventListener('click', () => toast(label + ': defina CONFIG.social.' + key + ' em js/app.js.'));
  }
  el.append(icon(ic)); box.append(el);
}));

/* ============ 9. INICIALIZAÇÃO ============ */
renderMenu();
observeReveals();
loadCart();
renderCart();
frame();
})();
