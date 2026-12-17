// V Formule App — USOINT ver180 (17/12/2026): le formule nate DOPO l'audit della ver158, contro un ricalcolo indipendente scritto dalla specifica
// (decisioni di Christian). SOLO DATI INVENTATI. Uso: node collaudo/audit-formule/vfa180.cjs [N]
//  A) fondiEsauriti (ver166 + ver171): mese in cui il disponibile in euro dell'anno scende al 49,99% del costo orario di dicembre o meno;
//     un anno che parte già sotto soglia eredita l'esaurimento di prima; dopo la cessazione non si segna.
//  B) costoProp (ver169): costo proposto da confermare (costo dell'anno scritto · dicembre dell'anno prima · per chi subentra il costo del cessato
//     nel mese della cessazione · altrimenti gennaio / budget).
const fs = require('fs');
const src = fs.readFileSync(process.env.APPF || (__dirname + '/../../index.html'), 'utf8');
function prendi(inizio) { const i = src.indexOf(inizio); if (i < 0) throw new Error('manca ' + inizio); let j = src.indexOf('{', i), d = 0; for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (d === 0) break; } } return src.slice(i, j + 1); }
const m = require('./motore.cjs');
const { attivo, costoMese, indipP } = require('./indip.cjs');
const codice = [prendi('function dLoc('), prendi('function R2('), prendi('function isMeseCessato'), prendi('function isMesePreSubentro'), prendi('function tarV'), prendi('function tarDal'), prendi('function rateM('),
  prendi('function giornoDopo'), prendi('function subentranteDi'), prendi('function cessFase'), prendi('function assenteAnno'), prendi('function costoProp'), prendi('function fondiEsauriti')].join('\n');
const A = {}; new Function('A', codice + ';A.fondiEsauriti=fondiEsauriti;A.costoProp=costoProp;')(A);
let ok = 0, ko = 0; const es = [];
function c(id, desc, att, eff, cond) { if (cond) ok++; else { ko++; } console.log(`${cond ? 'SUPERATO' : 'FALLITO '} ${id} | ${desc} | atteso ${att} | effettivo ${eff}`); }
// --- A: ricalcolo indipendente dell'esaurimento ---
function esauritoIndip(p, cy, yi) {
  const X = indipP(p, cy, false); let trovato = null;
  for (let y = 0; y <= yi && y < cy.length; y++) { const c0 = cy[y]; const rU = costoMese(p, y, 11) || 0; const sog = Math.round(0.4999 * rU * 10000) / 10000; const disp = X[y].disp;
    if (disp - sog > 1e-6) { trovato = null; let speso = 0;
      for (const mo of c0.months) { if (!attivo(p, c0.year, mo.month, mo.disabled)) continue; speso += (p.md[y][mo.month] || 0) * costoMese(p, y, mo.month);
        if (speso > 0.005 && disp - speso <= sog + 1e-6) { trovato = { year: c0.year, month: mo.month }; break; } } } }
  if (trovato && p.cessato) { const [cy0, cm] = p.cessato.split('-').map(Number); if (trovato.year > cy0 || (trovato.year === cy0 && trovato.month > cm - 1)) return null; }
  return trovato;
}
let seed = 4242; const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; const pick = a => a[Math.floor(r() * a.length)];
const N = parseInt(process.argv[2] || '3000', 10); let casi = 0, diff = 0, trovati = 0;
for (let t = 0; t < N; t++) {
  const sy = 2025 + Math.floor(r() * 2), sm = 1 + Math.floor(r() * 12), ey = sy + Math.floor(r() * 3), em = 1 + Math.floor(r() * 12); if (ey === sy && em <= sm) continue;
  const cy = m.calcCY(`${sy}-${String(sm).padStart(2, '0')}-01`, `${ey}-${String(em).padStart(2, '0')}-28`); const n = cy.length;
  const eur = pick([10, 15.5, 22.99, 25]), oreT = pick([40, 120, 400]);
  const p = { nome: 'X', oreT, eur, cofin: 0, aOre: Array.from({ length: n }, () => pick([0, 20, 50, 200])), aElim: Array(n).fill(0),
    eurA: Array.from({ length: n }, () => (r() < .3 ? pick([12, 18.75, 25, 30]) : 0)), md: Array.from({ length: n }, () => Array.from({ length: 12 }, () => (r() < .6 ? Math.round(r() * 80) / 4 : 0))),
    eurDal: r() < .35 ? [{ yi: Math.floor(r() * n), m: Math.floor(r() * 12), eur: pick([11, 14.5, 27.25]) }] : [], recBlk: [], ricEur: [], ricBlk: [], trasf: [],
    cessato: r() < .2 ? `${sy + Math.floor(r() * (ey - sy + 1))}-${String(1 + Math.floor(r() * 12)).padStart(2, '0')}-15` : '', subentro: '' };
  const pc = m.cP(p, cy, false, null); casi++;
  for (let yi = 0; yi < n; yi++) { const a = A.fondiEsauriti(p, pc, cy, yi, null, null), x = esauritoIndip(p, cy, yi);
    const sa = a ? a.year + '-' + a.month : 'no', sx = x ? x.year + '-' + x.month : 'no'; if (x) trovati++;
    if (sa !== sx) { diff++; if (es.length < 6) es.push(`caso ${t} anno ${cy[yi].year}: app ${sa} · indip ${sx}`); } }
}
c('A01', `Fondi esauriti: app contro ricalcolo indipendente su ${casi} casi casuali (anni con esaurimento trovato: ${trovati})`, '0 differenze', diff + ' differenze' + (es.length ? ' · ' + es.join(' | ') : ''), diff === 0 && trovati > 50);
// soglia a mano (ver171: 25 €/h, soglia 12,4975)
function uno(dispRest) { const cy = m.calcCY('2026-01-01', '2026-12-31'); const ore = (1000 - dispRest) / 25; const md = [[ore, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]];
  const p = { nome: 'X', oreT: 40, eur: 25, cofin: 0, aOre: [40], aElim: [0], eurA: [0], md, eurDal: [], recBlk: [], ricEur: [], ricBlk: [], trasf: [], cessato: '', subentro: '' };
  return A.fondiEsauriti(p, m.cP(p, cy, false, null), cy, 0, null, null); }
c('A02', '25 €/h, restano 12,25 € (sotto 12,4975): esaurito a gennaio', 'esaurito GEN', JSON.stringify(uno(12.25)), !!uno(12.25) && uno(12.25).month === 0);
c('A03', '25 €/h, restano 12,50 € (sopra 12,4975): non esaurito', 'null', JSON.stringify(uno(12.5)), uno(12.5) === null);
c('A04', '25 €/h, restano 12,4975 € esatti: esaurito (49,99% o meno)', 'esaurito GEN', JSON.stringify(uno(12.4975)), !!uno(12.4975));
// --- B: costo proposto (ver169) ---
const cy3 = m.calcCY('2025-09-01', '2027-06-30'); // 2025, 2026, 2027
const P = (o) => Object.assign({ nome: 'X', voce: 'EDU', eur: 23, eurA: [0, 0, 0], eurDal: [], cessato: '', subentro: '', oreT: 0, aOre: [0, 0, 0] }, o);
const casiB = [
  ['B01', 'primo anno, niente scritto: il costo del budget', [P({})], 0, 0, 23],
  ['B02', 'costo dell\'anno già scritto: quello', [P({ eurA: [0, 26, 0] })], 0, 1, 26],
  ['B03', 'secondo anno: dicembre dell\'anno prima (cambio dal SET a 24)', [P({ eurDal: [{ yi: 0, m: 8, eur: 24 }] })], 0, 1, 24],
  ['B04', 'terzo anno: dicembre del secondo (costo dell\'anno 25 nel 2026)', [P({ eurA: [0, 25, 0] })], 0, 2, 25],
  ['B05', 'primo anno con cambio dal GEN 24 (prima della ver180): gennaio = 24', [P({ eurDal: [{ yi: 0, m: 0, eur: 24 }] })], 0, 0, 24],
  ['B06', 'subentrante (subentra 01/03/2026 a chi è cessato il 28/02/2026 a 27 €/h): propone 27', [P({ nome: 'CESS', cessato: '2026-02-28', eurA: [27, 27, 0] }), P({ nome: 'SUB', subentro: '2026-03-01', subentroDi: 'CESS', eur: 0 })], 1, 1, 27],
  ['B07', 'subentrante dal 2026: il 2026 è il suo primo anno: costo del cessato nel 2026 (21), non quello del 2025', [P({ nome: 'CESS', cessato: '2026-02-28', eurA: [23, 21, 0] }), P({ nome: 'SUB', subentro: '2026-03-01', subentroDi: 'CESS', eur: 0 })], 1, 1, 21],
];
casiB.forEach(([id, d, PP, i, yi, att]) => { const v = A.costoProp(PP, i, yi, cy3); c(id, 'Costo proposto: ' + d, att, v, Math.abs(v - att) < 1e-9); });
console.log(`\n=== vfa180: ${ok} superati, ${ko} falliti ===`); process.exitCode = ko ? 1 : 0;
