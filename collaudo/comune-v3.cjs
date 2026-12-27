/* Prova della LIBRERIA COMUNE v3 (comune/v3/gestionale.js), senza browser. Uso: node collaudo/comune-v3.cjs
   1) la v3 è la v2 identica salvo l'intestazione, il segno «k» delle righe in attesa e GSI.registro.riprova;
   2) la prova della v2 (e quindi della v1) passa anche sulla v3;
   3) riprova: due riprova insieme non mandano due volte la stessa riga (difetto B14-C7 del collaudo del 27/12/2026), le non arrivate restano,
      le righe aggiunte durante l'invio non si perdono, le righe della v2 senza «k» partono una volta, una presa vecchia (pagina chiusa a metà) si rimanda. */
const fs = require('fs'), vm = require('vm'), path = require('path'), cp = require('child_process');
const R = path.join(__dirname, '..');
let P = 0, F = 0; const T = (id, ok, d) => { ok ? P++ : F++; console.log((ok ? '  OK  ' : '  NO  ') + id + (d !== undefined ? '  -> ' + String(d).slice(0, 220) : '')); };
const V2 = fs.readFileSync(path.join(R, 'comune', 'v2', 'gestionale.js'), 'utf8'), LIB = fs.readFileSync(path.join(R, 'comune', 'v3', 'gestionale.js'), 'utf8');
const corpo = s => s.slice(s.indexOf('(function (w) {'));
const togli = s => s.replace(/\n  var PRESA_MS[\s\S]*?\n  GSI\.registro = \{/, '\n  GSI.registro = {').replace(/\n  function riprova\(coll, dest, utente\) \{[\s\S]*?\n  GSI\.registro = \{/, '\n  GSI.registro = {')
  .replace(', k: nuovoK() }', ' }').replace(/"v[23]", data: "\d\ddic26"/, '"vX"').replace(/\(v2(, riprova corretta nella v3)?\)/, '(v2)');
T('V01 la v3 è la v2 identica salvo intestazione, segno «k» e riprova', togli(corpo(LIB)) === togli(corpo(V2)));
T('V02 versione «v3» del 27/12/2026 e indirizzo comune/v3', /versione: "v3", data: "27dic26"/.test(LIB) && LIB.indexOf('comune/v3/gestionale.js') > 0);
// la prova della v2 eseguita sulla v3
const src2 = fs.readFileSync(path.join(__dirname, 'comune-v2.cjs'), 'utf8').replace("'comune', 'v2', 'gestionale.js'", "'comune', 'v3', 'gestionale.js'")
  .replace("T('L01 v2 caricata, registro presente', G.versione === 'v2'", "T('L01 v3 caricata, registro presente', G.versione === 'v3'").replace('\'"v2", data: "25dic26"\'', '\'"v3", data: "27dic26"\'')
  .replace(/T\('V01[^\n]*\n/, "T('V01 (saltato: confronto v1/v2)', true);\n").replace(/__dirname, '\.\.'/g, "'" + R.replace(/\\/g, '/') + "'");
const tmp = path.join(__dirname, 'out', '_v2-su-v3.cjs'); fs.mkdirSync(path.dirname(tmp), { recursive: true }); fs.writeFileSync(tmp, src2.replace("path.join(__dirname, 'comune-v1.cjs')", "path.join('" + __dirname.replace(/\\/g, '/') + "', 'comune-v1.cjs')"));
let out2 = ''; try { out2 = cp.execSync('node ' + JSON.stringify(tmp), { encoding: 'utf8', cwd: __dirname }); } catch (e) { out2 = String(e.stdout || ''); }
const mm = [...out2.matchAll(/(\d+) superati, (\d+) falliti/g)]; const m = mm[mm.length - 1];
T('V03 la prova della v2 (con dentro la v1) passa sulla v3', m && +m[2] === 0 && +m[1] > 30, m ? m[0] : out2.slice(-300));
function finestra() {
  const store = {}; const ls = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  const scritte = []; const SENT = { __server: true };
  const w = { localStorage: ls, location: { pathname: '/dip/', hash: '' }, addEventListener: () => {}, setTimeout, clearTimeout, Promise, JSON, Date, Math, firebase: { firestore: { FieldValue: { serverTimestamp: () => SENT } } } };
  w.__store = store; w.__scritte = scritte; w.__modo = 'ok'; w.__rif = {};
  w.coll = { add: d => new Promise((ok, ko) => setTimeout(() => { if (w.__modo === 'giu' || (w.__rif[d.azione])) return ko({ code: 'unavailable' }); scritte.push(d); ok({ id: 'x' + scritte.length }); }, 20)) };
  vm.createContext(w); vm.runInContext(LIB, w); return w;
}
const U = { uid: 'U1', email: 'a@x.it' };
const coda = w => { try { return JSON.parse(w.__store.spazioireos_registro_attesa || '[]'); } catch (e) { return []; } };
(async () => {
  let w = finestra(), Rg = w.GSI.registro;
  T('L01 v3 caricata', w.GSI.versione === 'v3' && typeof Rg.riprova === 'function');
  w.__modo = 'giu'; await Rg.scrivi(w.coll, 'dip', { app: 'Dipendenti', azione: 'a1' }, U); await Rg.scrivi(w.coll, 'dip', { app: 'Dipendenti', azione: 'a2' }, U);
  T('K01 le righe in attesa hanno il segno «k», diverso per ognuna', coda(w).length === 2 && coda(w).every(e => /^\d+-[a-z0-9]+$/.test(e.k)) && coda(w)[0].k !== coda(w)[1].k);
  w.__modo = 'ok';
  let r = await Promise.all([Rg.riprova(w.coll, 'dip', U), Rg.riprova(w.coll, 'dip', U)]);
  T('C01 due riprova insieme su 2 righe: 2 righe nel cloud, non 4 (B14-C7)', w.__scritte.length === 2 && r[0].scritte + r[1].scritte === 2, JSON.stringify(r) + ' cloud=' + w.__scritte.length);
  T('C02 coda vuota alla fine', coda(w).length === 0 && Rg.inAttesa('dip') === 0);
  // tre riprova insieme, una per volta senza attendere
  w = finestra(); Rg = w.GSI.registro; w.__modo = 'giu';
  for (let i = 1; i <= 3; i++) await Rg.scrivi(w.coll, 'dip', { app: 'Dipendenti', azione: 'b' + i }, U);
  w.__modo = 'ok'; await Promise.all([1, 2, 3].map(() => Rg.riprova(w.coll, 'dip', U)));
  T('C03 tre riprova insieme su 3 righe: 3 righe, ognuna una volta', w.__scritte.length === 3 && new Set(w.__scritte.map(s => s.azione)).size === 3);
  // una riga rifiutata resta, senza «presa», e alla riprova dopo parte
  w = finestra(); Rg = w.GSI.registro; w.__modo = 'giu';
  await Rg.scrivi(w.coll, 'dip', { app: 'Dipendenti', azione: 'ok1' }, U); await Rg.scrivi(w.coll, 'dip', { app: 'Dipendenti', azione: 'no1' }, U);
  w.__modo = 'ok'; w.__rif.no1 = true; r = await Rg.riprova(w.coll, 'dip', U);
  T('F01 una arriva, l\'altra resta in attesa senza segno «presa»', r.scritte === 1 && r.restano === 1 && coda(w).length === 1 && coda(w)[0].riga.azione === 'no1' && coda(w)[0].presa === undefined, JSON.stringify(coda(w)));
  delete w.__rif.no1; r = await Rg.riprova(w.coll, 'dip', U);
  T('F02 alla riprova dopo parte anche lei, una volta', r.scritte === 1 && coda(w).length === 0 && w.__scritte.filter(s => s.azione === 'no1').length === 1);
  // riga aggiunta mentre la riprova sta spedendo: non si perde
  w = finestra(); Rg = w.GSI.registro; w.__modo = 'giu';
  await Rg.scrivi(w.coll, 'dip', { app: 'Dipendenti', azione: 'c1' }, U); await Rg.scrivi(w.coll, 'fo', { app: 'Fogli ore', azione: 'altra-app' }, U);
  w.__modo = 'ok'; const pr = Rg.riprova(w.coll, 'dip', U);
  const q = coda(w); q.push({ dest: 'fo', riga: { uid: 'U1', app: 'Fogli ore', azione: 'aggiunta-durante' }, il: new Date().toISOString(), k: 'zz' }); w.__store.spazioireos_registro_attesa = JSON.stringify(q);
  await pr;
  T('G01 righe aggiunte durante l\'invio (anche di un\'altra app) restano in coda', coda(w).map(e => e.riga.azione).sort().join(',') === 'aggiunta-durante,altra-app', coda(w).map(e => e.riga.azione).join(','));
  // righe della v2 senza «k»
  w = finestra(); Rg = w.GSI.registro;
  w.__store.spazioireos_registro_attesa = JSON.stringify([{ dest: 'dip', riga: { uid: 'U1', app: 'Dipendenti', azione: 'vecchia1' }, il: '2026-12-26T10:00:00.000Z' }, { dest: 'dip', riga: { uid: 'U1', app: 'Dipendenti', azione: 'vecchia2' }, il: '2026-12-26T10:01:00.000Z' }]);
  await Promise.all([Rg.riprova(w.coll, 'dip', U), Rg.riprova(w.coll, 'dip', U)]);
  T('O01 righe scritte dalla v2 (senza «k»): ognuna una volta, coda vuota', w.__scritte.length === 2 && coda(w).length === 0);
  // presa recente di un'altra scheda: si salta; presa vecchia (pagina chiusa a metà): si rimanda
  w = finestra(); Rg = w.GSI.registro; const ora = Date.now();
  w.__store.spazioireos_registro_attesa = JSON.stringify([{ dest: 'dip', riga: { uid: 'U1', app: 'Dipendenti', azione: 'presa-ora' }, il: 'x', k: 'k1', presa: ora - 5000 }, { dest: 'dip', riga: { uid: 'U1', app: 'Dipendenti', azione: 'presa-vecchia' }, il: 'x', k: 'k2', presa: ora - 120000 }]);
  r = await Rg.riprova(w.coll, 'dip', U);
  T('P01 presa da meno di 60 s (un\'altra scheda sta spedendo): saltata; presa vecchia: rimandata', r.scritte === 1 && w.__scritte[0].azione === 'presa-vecchia' && coda(w).length === 1 && coda(w)[0].k === 'k1', JSON.stringify(coda(w)));
  // altro account e linea caduta
  w = finestra(); Rg = w.GSI.registro; w.__modo = 'giu'; await Rg.scrivi(w.coll, 'dip', { app: 'Dipendenti', azione: 'u1' }, U);
  r = await Rg.riprova(w.coll, 'dip', { uid: 'ALTRO' });
  T('A01 un altro account non tocca le righe di U1 (né il segno «presa»)', r.scritte === 0 && coda(w).length === 1 && coda(w)[0].presa === undefined);
  r = await Rg.riprova(w.coll, 'dip', U);
  T('A02 linea ancora caduta: la riga resta, senza «presa», e inAttesa la conta', r.scritte === 0 && coda(w).length === 1 && coda(w)[0].presa === undefined && Rg.inAttesa('dip') === 1);
  r = await Rg.riprova(w.coll, 'dip', null);
  T('A03 senza utente: niente, nessun errore', r.scritte === 0 && coda(w).length === 1);
  T('S01 niente sintassi oltre ES5 (let, const, =>, `, class)', !/\b(let|const|class)\s|=>|`(?![^`]*\u02bc)/.test(LIB.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'[^'\n]*'|"[^"\n]*"/g, '""').replace(/\/[^\/\n]*`[^\/\n]*\//g, '')));
  console.log('\nLibreria comune v3: ' + P + ' superati, ' + F + ' falliti'); process.exit(F ? 1 : 0);
})();
