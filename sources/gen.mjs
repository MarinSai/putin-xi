// « Le pouls », version 2 : un battement par année, hauteur = nombre de rencontres.
import fs from 'node:fs';
const R = JSON.parse(fs.readFileSync('./rencontres.json', 'utf8')).sort((a, b) => a.date.localeCompare(b.date));
const FONTS = fs.readFileSync('./fonts.css', 'utf8');
const VILLES = {
  fr: { Beijing: 'Pékin', 'St Petersburg': 'Saint-Pétersbourg', Seoul: 'Séoul', Hamburg: 'Hambourg', 'The Hague': 'La Haye', Evian: 'Évian',
    'Palm Beach': 'Mar-a-Lago', 'Rancho Mirage': 'Sunnylands', London: 'Londres', Hanoi: 'Hanoï', Manila: 'Manille', 'Nusa Dua': 'Bali' },
  es: { Beijing: 'Pekín', 'St Petersburg': 'San Petersburgo', Seoul: 'Seúl', Hamburg: 'Hamburgo', 'The Hague': 'La Haya', Evian: 'Évian',
    'Palm Beach': 'Mar-a-Lago', 'Rancho Mirage': 'Sunnylands', London: 'Londres', Hanoi: 'Hanói', 'Nusa Dua': 'Bali', 'New York': 'Nueva York', Jakarta: 'Yakarta' },
  it: { Beijing: 'Pechino', 'St Petersburg': 'San Pietroburgo', Seoul: 'Seul', Hamburg: 'Amburgo', 'The Hague': "L'Aia", Evian: 'Évian',
    'Palm Beach': 'Mar-a-Lago', 'Rancho Mirage': 'Sunnylands', London: 'Londra', 'Nusa Dua': 'Bali', Jakarta: 'Giacarta' } };
const NOMS = { 'George H. W. Bush': 'George Bush' };
for (const LANG of ['fr', 'es', 'it']) {
const data = R.map((r) => ({ d: r.date, v: VILLES[LANG][r.ville] ?? r.ville, p: NOMS[r.president] ?? r.president, c: r.dirigeant }));

const html = `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rencontres entre présidents américains et dirigeants chinois, 1972-2026</title>
<script>
  /* Bloc iFrame du Grand Continent (iframe-resizer) : quand la page parente répond,
     on retire la marge latérale (classe « embarque »). */
  window.iFrameResizer = { onReady: function(){ document.documentElement.classList.add('embarque'); } };
</script>
<script src="https://cdn.jsdelivr.net/npm/@iframe-resizer/child@5.5.9/index.umd.js" async></script>
<style>
${FONTS}
:root{--encre:#141414;--gris:#6e6e73;--filet:#dcdcdc;--rouge:#dd203c;
  --titre:"Sanomat",Georgia,serif;--texte:"National","Helvetica Neue",Arial,sans-serif;--marge:20px;color-scheme:light}
html.embarque{--marge:0px}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#fff;color:var(--encre);font-family:var(--texte);-webkit-text-size-adjust:100%}
.bloc{max-width:1040px;margin:0 auto;padding:6px var(--marge) 10px;display:flex;flex-direction:column;gap:12px}
h1{font-family:var(--titre);font-weight:700;font-size:clamp(21px,3.3vw,28px);line-height:1.16;text-wrap:balance;max-width:var(--largeur-graph,none)}
.chapo{font-size:15px;line-height:1.4;color:var(--gris);max-width:var(--largeur-graph,none)}
.scene{position:relative;line-height:0;margin-top:4px}
.scene svg{display:block;overflow:visible}
text{font-family:var(--texte);fill:var(--encre)}
.niv{font-size:11px;fill:#9a9aa0;font-variant-numeric:tabular-nums}
.grille{stroke:#efefef;stroke-width:1}
.plafond{stroke:#9a9aa0;stroke-width:1;stroke-dasharray:2 3}
.plafond-t{font-size:12px;fill:#3b3b40;paint-order:stroke;stroke:#fff;stroke-width:5;stroke-linejoin:round}
.pt{fill:#2a2a2e}
.pt.rouge{fill:var(--rouge)}
.pt.prevue{fill:#fff;stroke:var(--rouge);stroke-width:1.4;stroke-dasharray:3 2}
svg.attente .pt{opacity:0}
svg.joue .pt{animation:apparait .35s ease-out both;animation-delay:calc(var(--i) * 28ms)}
svg.attente .e26{opacity:0}
svg.joue .pt.r26{transform-box:fill-box;transform-origin:50% 100%;animation:monte .5s cubic-bezier(.2,.8,.25,1) both;animation-delay:calc(1750ms + var(--k) * 450ms)}
svg.joue .e26{animation:apparait .4s ease-out both;animation-delay:calc(1850ms + var(--k) * 450ms)}
@keyframes monte{from{opacity:0;transform:scaleY(.05)}60%{opacity:1}to{opacity:1;transform:none}}
@keyframes apparait{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){svg.joue .pt,svg.joue .e26{animation:none}}
.axe{font-size:11.5px;fill:var(--gris);font-variant-numeric:tabular-nums}
.axe.fort{fill:var(--rouge);font-weight:600}
.mandat{font-size:10.5px;fill:#8a8a8f}
.sep{stroke:#d4d4d8;stroke-width:1}
.note{font-size:12px;fill:#4a4a4f;paint-order:stroke;stroke:#fff;stroke-width:5;stroke-linejoin:round}
.note.douce{fill:#8a8a8f;font-size:11.5px}
.note-titre{font-family:var(--titre);font-weight:700;font-size:14px;paint-order:stroke;stroke:#fff;stroke-width:5;stroke-linejoin:round}
.filet{fill:none;stroke:var(--encre);stroke-width:.8;stroke-linejoin:round}
.bout{fill:var(--encre);stroke:#fff;stroke-width:1.2}
.r-titre{font-family:var(--titre);font-weight:700;font-size:20px;fill:var(--rouge)}
.r-ville{font-family:var(--titre);font-weight:700;font-size:13.5px}
.r-date{font-size:12px;fill:var(--gris)}
.cible{fill:transparent}
.infobulle{position:absolute;pointer-events:none;background:#fff;border:1px solid #dcdcdc;box-shadow:0 2px 8px rgba(0,0,0,.08);
  padding:8px 10px;font-size:12.5px;line-height:1.45;color:var(--encre);white-space:nowrap;opacity:0;transition:opacity .12s;z-index:2}
.infobulle b{font-family:var(--titre);font-weight:700;font-size:14px;display:block;margin-bottom:2px}
.infobulle span{color:var(--gris)}
.source{font-size:12px;line-height:1.45;color:var(--gris);border-top:1px solid var(--filet);padding-top:10px}
@media (max-width:400px){:root{--marge:16px} html.embarque{--marge:0px}}
</style></head>
<body>
<main class="bloc">
  <header style="display:flex;flex-direction:column;gap:6px">
    <h1>Jamais un président américain et un dirigeant chinois ne s'étaient vus aussi souvent en une année</h1>
    <p class="chapo">Rencontres en personne entre le président des États-Unis et le dirigeant chinois, par année, depuis 1972. Chaque rectangle représente une rencontre.</p>
  </header>
  <div class="scene" id="scene"><div class="infobulle" id="bulle"></div></div>
  <p class="source">Source : Office of the Historian (département d'État), archives de la Maison-Blanche, ministère chinois des Affaires étrangères, base COLT (université de Denver) · Graphique : Le Grand Continent</p>
</main>
<script>
const D = ${JSON.stringify(data)};
const MOIS = ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
const dfr = (s, an) => { const [y,m,j] = s.split('-').map(Number); return (j===1?'1er':j)+' '+MOIS[m-1]+(an?' '+y:''); };
const PAR = {}; D.forEach((r) => { const y = +r.d.slice(0,4); (PAR[y] ??= []).push(r); });
const PRES = [['Nixon',1969,1974.6],['Ford',1974.6,1977.05],['Carter',1977.05,1981.05],['Reagan',1981.05,1989.05],['Bush',1989.05,1993.05],
  ['Clinton',1993.05,2001.05],['G. W. Bush',2001.05,2009.05],['Obama',2009.05,2017.05],['Trump',2017.05,2021.05],['Biden',2021.05,2025.05],['Trump',2025.05,2027]];
const CHN = [['Mao',1949,1976.7],['Hua',1976.7,1978.95],['Deng',1978.95,1989.45],['Jiang',1989.45,2002.87],['Hu',2002.87,2012.87],['Xi',2012.87,2027]];
const scene = document.getElementById('scene'), bulle = document.getElementById('bulle');
const q = new URLSearchParams(location.search);
const fige = matchMedia('(prefers-reduced-motion: reduce)').matches || q.has('fin');
let progres = fige ? 1 : 0, lance = fige, geo = null;

function rendreVertical(W) {
  const A0 = 1972, A1 = 2026, RH = 9.6, r = 3.5, PAS = 17;
  const XA = 34, XD = 46;                         // colonne des années, début des points
  const TOP = 40, xk = (k) => XD + (k - .5) * PAS, yr = (a) => TOP + (a - A0 + .5) * RH;
  const XUS = XD + 4 * PAS + 30, XCN = XUS + 90;
  let s = '';
  const xMax = XD + 3 * PAS;
  s += '<line x1="' + xMax + '" x2="' + xMax + '" y1="' + (TOP - 6) + '" y2="' + (yr(A1) + RH / 2) + '" class="plafond"/>';
  s += '<text x="' + XD + '" y="' + (TOP - 22) + '" class="plafond-t">maximum avant 2026 : 3 par an</text>';
  s += '<line x1="' + (XD - 1) + '" x2="' + (XD - 1) + '" y1="' + (TOP - 2) + '" y2="' + (yr(A1) + RH / 2) + '" stroke="#141414" stroke-width="1"/>';
  let g = '';
  for (let a = A0; a <= A1; a++) (PAR[a] || []).forEach((m, k) => { const prevue = m.d === '2026-12-15';
    const i = prevue ? .6 : 0;
    g += '<rect x="' + (XD + k * PAS + 1 + i).toFixed(2) + '" y="' + (yr(a) - 3.6 + i).toFixed(2) + '" width="' + (PAS - 2 - 2 * i).toFixed(2) + '" height="' + (7.2 - 2 * i).toFixed(2) + '" rx="1.5" class="' + (prevue ? 'pt prevue' : a === 2026 ? 'pt rouge' : 'pt') + '" style="--i:' + (a - A0) + '"/>'; });
  s += '<g>' + g + '</g>';
  [1972, 1980, 1990, 2000, 2010, 2020].forEach((a) => { s += '<text x="' + XA + '" y="' + (yr(a) + 3.8) + '" text-anchor="end" class="axe">' + a + '</text>'; });
  s += '<text x="' + XA + '" y="' + (yr(2026) + 3.8) + '" text-anchor="end" class="axe fort">2026</text>';
  const col = (x, items, titre) => { let o = '<text x="' + x + '" y="' + (TOP - 8) + '" class="mandat" style="fill:#b0b0b5">' + titre + '</text>';
    items.forEach(([nm, d0, f0]) => { const a = TOP + (Math.max(d0, A0) - A0) * RH, b = TOP + (Math.min(f0, 2027) - A0) * RH;
      if (d0 > A0) o += '<line x1="' + (x - 6) + '" x2="' + (x + 70) + '" y1="' + a.toFixed(1) + '" y2="' + a.toFixed(1) + '" class="sep" style="stroke:#ececee"/>';
      if (b - a > 11) o += '<text x="' + x + '" y="' + ((a + b) / 2 + 3.5).toFixed(1) + '" class="mandat">' + nm + '</text>'; });
    return o; };
  s += col(XUS, PRES, 'États-Unis') + col(XCN, CHN, 'Chine');
  s += '<text x="' + (XD + 2) + '" y="' + (yr(1990.6) + 3.8) + '" class="note douce">Tiananmen</text>';
  s += '<text x="' + (XD + 2) + '" y="' + (yr(2020.5) + 3.8) + '" class="note douce">pandémie</text>';
  // liste de 2026
  const y0 = yr(2026) + 30;
  s += '<text x="' + XD + '" y="' + y0 + '" class="r-titre">2026 : 4 rencontres</text>';
  [['Pékin','14 mai'],['Washington','24 sept.'],['Shenzhen','19 nov.'],['Miami','15 déc., prévue']].forEach(([v, d], i) => {
    const y = y0 + 24 + i * 20, cx = XD + 4;
    s += '<rect x="' + (cx - 4) + '" y="' + (y - 8.5 + (i === 3 ? .6 : 0)) + '" width="' + (i === 3 ? 13.8 : 15) + '" height="' + (i === 3 ? 6 : 7.2) + '" rx="1.5" class="' + (i === 3 ? 'pt prevue' : 'pt rouge') + '"/>';
    s += '<text x="' + (cx + 18) + '" y="' + y + '" class="r-ville">' + v + ' <tspan class="r-date">' + d + '</tspan></text>'; });
  const H = y0 + 24 + 3 * 20 + 12;
  scene.querySelectorAll('svg').forEach((x) => x.remove());
  scene.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="Rencontres par année entre présidents américains et dirigeants chinois, 1972-2026.">' + s + '</svg>');
  if (!fige && !lance) scene.querySelector('svg').classList.add('attente');
  return {};
}
let droiteMesuree = 0;
function rendre(profondeur = 0) {
  const W = Math.max(320, scene.clientWidth), etroit = W < 640;
  if (etroit) { document.documentElement.style.setProperty('--largeur-graph', 'none'); return rendreVertical(W); }
  const DROITE = droiteMesuree || 176;
  const X0 = 0, X1 = W - DROITE;
  const A0 = 1972, A1 = 2026, n = A1 - A0 + 1;
  const pasAn = (X1 - X0) / n;
  const xc = (a) => X0 + (a - A0 + .5) * pasAn;
  const bw = Math.min(11, pasAn * .66), SH = 30, GAP = 2.5, PAS = SH + GAP;
  const TOP = 30;
  const BASE = TOP + 4 * PAS;
  const yN = (k) => BASE - (k - .5) * PAS;           // centre du k-ième segment
  const r = bw / 2;
  let s = '';
  // ligne du maximum (entre le 3e et le 4e point)
  const yMax = BASE - 3 * PAS - GAP / 2;
  s += '<line x1="' + X0 + '" x2="' + (xc(2026) + pasAn * .5) + '" y1="' + yMax + '" y2="' + yMax + '" class="plafond"/>';
  s += '<text x="' + X0 + '" y="' + (yMax - 8) + '" class="plafond-t">Maximum avant 2026 : trois rencontres par an</text>';
  // ligne de base
  s += '<line x1="' + X0 + '" x2="' + (xc(2026) + pasAn * .5) + '" y1="' + (BASE + .5) + '" y2="' + (BASE + .5) + '" stroke="#141414" stroke-width="1"/>';
  // points
  let g = '';
  for (let a = A0; a <= A1; a++) { (PAR[a] || []).forEach((m, k) => {
    const cx = xc(a), y = BASE - (k + 1) * PAS + GAP, rouge = a === 2026, prevue = m.d === '2026-12-15';
    const cl = (prevue ? 'pt prevue' : rouge ? 'pt rouge' : 'pt') + (rouge ? ' r26' : '');
    const i = prevue ? .7 : 0;
    g += '<rect x="' + (cx - bw / 2 + i).toFixed(2) + '" y="' + (y + i).toFixed(2) + '" width="' + (bw - 2 * i).toFixed(2) + '" height="' + (SH - 2 * i).toFixed(2) + '" rx="2" class="' + cl + '" style="--i:' + (a - A0) + ';--k:' + k + '"/>'; }); }
  s += '<g id="pts">' + g + '</g>';
  // étiquettes de 2026, une par point
  const c26 = xc(2026), LX = c26 + r + 12;
  const E = [['Pékin','14 mai'],['Washington','24 sept.'],['Shenzhen','19 nov.'],['Miami','15 déc., prévue']];
  E.forEach(([v, d], k) => { const y = yN(k + 1) + GAP / 2 + 4.6;
    s += '<text x="' + LX + '" y="' + y + '" class="r-ville e26" style="--k:' + k + '">' + v + ' <tspan class="r-date">' + d + '</tspan></text>'; });
  // annotations
  if (!etroit) {
    s += '<text x="' + (xc(1972) - r) + '" y="' + (yN(2) + 6) + '" class="note">Nixon à Pékin</text>';
    const xo = xc(2009), xo2 = xc(2011), yo = BASE - 3 * PAS - 4;
    s += '<path d="M' + xo + ' ' + yo + 'V' + (yo - 5) + 'H' + xo2 + 'V' + yo + '" class="filet"/>';
    s += '<text x="' + ((xo + xo2) / 2) + '" y="' + (yo - 11) + '" text-anchor="middle" class="note">Obama et Hu, 2009-2011</text>';
  }
  // silences
  const yS = BASE + 19;
  if (!etroit) {
    s += '<text x="' + xc(1991) + '" y="' + yS + '" text-anchor="middle" class="note douce">Tiananmen</text>';
    s += '<text x="' + ((xc(2020) + xc(2021)) / 2) + '" y="' + yS + '" text-anchor="middle" class="note douce">pandémie</text>';
  }
  // axe
  const yA = BASE + 40;
  (etroit ? [1972, 1990, 2010] : [1972, 1980, 1990, 2000, 2010, 2020]).forEach((a) => {
    s += '<text x="' + (a === 1972 ? X0 : xc(a)).toFixed(1) + '" y="' + yA + '" text-anchor="' + (a === 1972 ? 'start' : 'middle') + '" class="axe">' + a + '</text>'; });
  s += '<text x="' + c26.toFixed(1) + '" y="' + yA + '" text-anchor="middle" class="axe fort">2026</text>';
  const rangee = (y, items, titre) => { let o = '';
    items.forEach(([nm, d0, f0], i) => { const a = X0 + (Math.max(d0, A0) - A0) * pasAn, b = X0 + (Math.min(f0, 2027) - A0) * pasAn;
      if (d0 > A0) o += '<line x1="' + a.toFixed(1) + '" x2="' + a.toFixed(1) + '" y1="' + (y - 10) + '" y2="' + (y + 3) + '" class="sep"/>';
      if (b - a > nm.length * 5.4 + 6) o += '<text x="' + ((a + b) / 2).toFixed(1) + '" y="' + y + '" text-anchor="middle" class="mandat">' + nm + '</text>'; });
    return o; };
  if (!etroit) s += rangee(yA + 24, PRES, 'États-Unis') + rangee(yA + 42, CHN, 'Chine');
  // survol
  for (let a = A0; a <= A1; a++) { if (!(PAR[a] || []).length) continue;
    s += '<rect class="cible" data-a="' + a + '" x="' + (xc(a) - pasAn / 2).toFixed(1) + '" y="' + (TOP - 4) + '" width="' + pasAn.toFixed(1) + '" height="' + (BASE - TOP + 12) + '"/>'; }
  const H = etroit ? yA + 8 : yA + 52;
  scene.querySelectorAll('svg').forEach((x) => x.remove());
  scene.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="Rencontres par année entre présidents américains et dirigeants chinois, 1972-2026 : jamais plus de trois par an avant 2026, quatre en 2026.">' + s + '</svg>');
  if (!fige && !lance) scene.querySelector('svg').classList.add('attente');
  // largeur réelle des étiquettes de 2026 : la plus longue doit toucher le bord droit
  let maxL = 0; scene.querySelectorAll('.e26').forEach((t) => { try { maxL = Math.max(maxL, t.getBBox().width); } catch (e) {} });
  const voulu = Math.ceil(maxL + 12 + r + pasAn * .5) + 1;
  if (maxL > 0 && Math.abs(voulu - DROITE) > 1 && profondeur < 3) { droiteMesuree = voulu; return rendre(profondeur + 1); }
  document.documentElement.style.setProperty('--largeur-graph', Math.round(xc(2026) + pasAn * .5) + 'px');
  scene.querySelectorAll('.cible').forEach((rc) => {
    rc.addEventListener('mouseenter', () => { const a = +rc.dataset.a, L = PAR[a];
      bulle.innerHTML = '<b>' + a + ' : ' + L.length + ' rencontre' + (L.length > 1 ? 's' : '') + '</b>' +
        L.map((m) => m.v + ', ' + dfr(m.d) + (m.d === '2026-12-15' ? ' (prévue)' : '') + ' <span>' + m.p.split(' ').pop() + ' et ' + m.c.split(' ')[0] + '</span>').join('<br>');
      const bx = Math.min(Math.max(4, xc(a) - 90), W - 270); bulle.style.left = bx + 'px'; bulle.style.top = (TOP - 34 - 21 * L.length) + 'px'; bulle.style.opacity = 1; });
    rc.addEventListener('mouseleave', () => { bulle.style.opacity = 0; }); });
  return {};
}
geo = rendre();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { droiteMesuree = 0; geo = rendre(); });
let lw = scene.clientWidth;
new ResizeObserver(() => { if (Math.abs(scene.clientWidth - lw) > 1) { lw = scene.clientWidth; geo = rendre(); } }).observe(scene);
function jouer() { const g = scene.querySelector('svg'); if (g) { g.classList.remove('attente'); g.classList.add('joue'); } }
if (!lance) { const io = new IntersectionObserver((e) => { if (e[0].isIntersecting && !lance) { lance = true; jouer(); io.disconnect(); } }, { threshold: .35 }); io.observe(scene); }
</script>
</body></html>`;

const TR = {
  es: [
    ['<html lang="fr">', '<html lang="es">'],
    ['<title>Rencontres entre présidents américains et dirigeants chinois, 1972-2026</title>', '<title>Reuniones entre presidentes estadounidenses y dirigentes chinos, 1972-2026</title>'],
    ["Jamais un président américain et un dirigeant chinois ne s'étaient vus aussi souvent en une année", 'Nunca un presidente estadounidense y un dirigente chino se habían reunido tantas veces en un año'],
    ['Rencontres en personne entre le président des États-Unis et le dirigeant chinois, par année, depuis 1972. Chaque rectangle représente une rencontre.', 'Reuniones en persona entre el presidente de Estados Unidos y el dirigente chino, por año, desde 1972. Cada rectángulo representa una reunión.'],
    ["Source : Office of the Historian (département d'État), archives de la Maison-Blanche, ministère chinois des Affaires étrangères, base COLT (université de Denver) · Graphique : Le Grand Continent", 'Fuente: Office of the Historian (Departamento de Estado), archivos de la Casa Blanca, Ministerio de Asuntos Exteriores de China, base de datos COLT (Universidad de Denver) · Gráfico: El Grand Continent'],
    ["const MOIS = ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];", "const MOIS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];"],
    ["return (j===1?'1er':j)+' '+MOIS[m-1]+(an?' '+y:'');", "return j+' de '+MOIS[m-1]+(an?' de '+y:'');"],
    ['Rencontres par année entre présidents américains et dirigeants chinois, 1972-2026 : jamais plus de trois par an avant 2026, quatre en 2026.', 'Reuniones por año entre presidentes estadounidenses y dirigentes chinos, 1972-2026: nunca más de tres al año antes de 2026, cuatro en 2026.'],
    ['Rencontres par année entre présidents américains et dirigeants chinois, 1972-2026.', 'Reuniones por año entre presidentes estadounidenses y dirigentes chinos, 1972-2026.'],
    ['Maximum avant 2026 : trois rencontres par an', 'Máximo antes de 2026: tres reuniones al año'],
    ['maximum avant 2026 : 3 par an', 'máximo antes de 2026: 3 al año'],
    ['2026 : 4 rencontres', '2026: 4 reuniones'],
    ["[['Pékin','14 mai'],['Washington','24 sept.'],['Shenzhen','19 nov.'],['Miami','15 déc., prévue']]", "[['Pekín','14 de mayo'],['Washington','24 de sept.'],['Shenzhen','19 de nov.'],['Miami','15 de dic., prevista']]"],
    ['Nixon à Pékin', 'Nixon en Pekín'], ['Obama et Hu, 2009-2011', 'Obama y Hu, 2009-2011'],
    ['>Tiananmen<', '>Tiananmén<'], ['>pandémie<', '>pandemia<'],
    ["'États-Unis'", "'Estados Unidos'"], ["'Chine'", "'China'"],
    ["' : ' + L.length + ' rencontre' + (L.length > 1 ? 's' : '')", "': ' + L.length + (L.length > 1 ? ' reuniones' : ' reunión')"],
    ["' (prévue)'", "' (prevista)'"], ["' et '", "' y '"],
  ],
  it: [
    ['<html lang="fr">', '<html lang="it">'],
    ['<title>Rencontres entre présidents américains et dirigeants chinois, 1972-2026</title>', '<title>Incontri tra presidenti americani e leader cinesi, 1972-2026</title>'],
    ["Jamais un président américain et un dirigeant chinois ne s'étaient vus aussi souvent en une année", 'Mai un presidente americano e un leader cinese si erano incontrati così spesso in un anno'],
    ['Rencontres en personne entre le président des États-Unis et le dirigeant chinois, par année, depuis 1972. Chaque rectangle représente une rencontre.', 'Incontri di persona tra il presidente degli Stati Uniti e il leader cinese, per anno, dal 1972. Ogni rettangolo rappresenta un incontro.'],
    ["Source : Office of the Historian (département d'État), archives de la Maison-Blanche, ministère chinois des Affaires étrangères, base COLT (université de Denver) · Graphique : Le Grand Continent", 'Fonte: Office of the Historian (Dipartimento di Stato), archivi della Casa Bianca, ministero degli Affari esteri cinese, database COLT (Università di Denver) · Grafico: Il Grand Continent'],
    ["const MOIS = ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];", "const MOIS = ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];"],
    ["return (j===1?'1er':j)+' '+MOIS[m-1]+(an?' '+y:'');", "return (j===1?'1º':j)+' '+MOIS[m-1]+(an?' '+y:'');"],
    ['Rencontres par année entre présidents américains et dirigeants chinois, 1972-2026 : jamais plus de trois par an avant 2026, quatre en 2026.', "Incontri per anno tra presidenti americani e leader cinesi, 1972-2026: mai più di tre all\\'anno prima del 2026, quattro nel 2026."],
    ['Rencontres par année entre présidents américains et dirigeants chinois, 1972-2026.', 'Incontri per anno tra presidenti americani e leader cinesi, 1972-2026.'],
    ['Maximum avant 2026 : trois rencontres par an', "Massimo prima del 2026: tre incontri all\\'anno"],
    ['maximum avant 2026 : 3 par an', "massimo prima del 2026: 3 all\\'anno"],
    ['2026 : 4 rencontres', '2026: 4 incontri'],
    ["[['Pékin','14 mai'],['Washington','24 sept.'],['Shenzhen','19 nov.'],['Miami','15 déc., prévue']]", "[['Pechino','14 maggio'],['Washington','24 sett.'],['Shenzhen','19 nov.'],['Miami','15 dic., previsto']]"],
    ['Nixon à Pékin', 'Nixon a Pechino'], ['Obama et Hu, 2009-2011', 'Obama e Hu, 2009-2011'],
    ['>pandémie<', '>pandemia<'],
    ["'États-Unis'", "'Stati Uniti'"], ["'Chine'", "'Cina'"],
    ["' : ' + L.length + ' rencontre' + (L.length > 1 ? 's' : '')", "': ' + L.length + (L.length > 1 ? ' incontri' : ' incontro')"],
    ["' (prévue)'", "' (previsto)'"], ["' et '", "' e '"],
  ] };
let out = html;
if (LANG !== 'fr') for (const [a, b] of TR[LANG]) { if (!out.includes(a)) throw new Error(LANG + ' introuvable : ' + a.slice(0, 60)); out = out.split(a).join(b); }
fs.writeFileSync(LANG === 'fr' ? '../index.html' : '../' + LANG + '.html', out);
}

console.log('ok');
