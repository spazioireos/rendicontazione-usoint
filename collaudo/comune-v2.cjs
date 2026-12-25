/* Prova della LIBRERIA COMUNE v2 (comune/v2/gestionale.js), senza browser. Uso: node collaudo/comune-v2.cjs
   1) le parti della v1 sono identiche (la prova della v1 gira anche sulla v2); 2) GSI.registro: differenze, scrittura con l'ora
   del server, riga in attesa nel browser quando il database non risponde o rifiuta, ripresa, limiti; 3) il file è ES5. */
const fs = require('fs'), vm = require('vm'), path = require('path'), cp = require('child_process');
const R = path.join(__dirname, '..');
let P = 0, F = 0; const T = (id, ok, d) => { ok ? P++ : F++; console.log((ok ? '  OK  ' : '  NO  ') + id + (d !== undefined ? '  -> ' + String(d).slice(0, 220) : '')); };
const V1 = fs.readFileSync(path.join(R, 'comune', 'v1', 'gestionale.js'), 'utf8'), LIB = fs.readFileSync(path.join(R, 'comune', 'v2', 'gestionale.js'), 'utf8');
const corpo = s => s.slice(s.indexOf('(function (w) {'));
const sV1 = corpo(V1), sV2 = corpo(LIB).replace('"v2", data: "25dic26"', '"v1", data: "23dic26"');
const iReg = sV2.indexOf('\n  /* ===== 4. Registro');
T('V01 la v2 contiene la v1 identica (salvo versione e registro aggiunto)', sV2.slice(0, iReg) + sV2.slice(sV2.indexOf('\n  w.GSI = GSI;')) === sV1);
// la prova della v1 eseguita sulla v2
const src1 = fs.readFileSync(path.join(__dirname, 'comune-v1.cjs'), 'utf8').replace("'v1', 'gestionale.js'", "'v2', 'gestionale.js'").replace("G.versione === 'v1'", "G.versione === 'v2'");
const tmp = path.join(__dirname, 'out', '_v1-su-v2.cjs'); fs.mkdirSync(path.dirname(tmp), { recursive: true }); fs.writeFileSync(tmp, src1.replace(/__dirname, '\.\.'/g, "'" + R.replace(/\\/g, '/') + "'"));
let outV1 = ''; try { outV1 = cp.execSync('node ' + JSON.stringify(tmp), { encoding: 'utf8' }); } catch (e) { outV1 = String(e.stdout || ''); }
const m = outV1.match(/(\d+) superati, (\d+) falliti/);
T('V02 la prova della v1 passa anche sulla v2', m && +m[2] === 0, m ? m[0] : outV1.slice(-200));
// finta Firestore minima
function finestra(opz) {
  opz = opz || {};
  const store = {}; const ls = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { if (opz.piena) throw new Error('QuotaExceeded'); store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  const scritte = [];
  const SENT = { __server: true };
  const w = { localStorage: ls, location: { pathname: '/anagrafiche/', hash: '' }, addEventListener: () => {}, setTimeout, clearTimeout, Promise, JSON, Date,
    firebase: { firestore: { FieldValue: { serverTimestamp: () => SENT } } } };
  w.__store = store; w.__scritte = scritte; w.__modo = 'ok';
  w.coll = { add: d => { if (w.__modo === 'giu') return Promise.reject({ code: 'unavailable', message: 'offline' }); if (w.__modo === 'negato') return Promise.reject({ code: 'permission-denied' }); if (w.__modo === 'muto') return new Promise(() => {}); scritte.push(d); return Promise.resolve({ id: 'x' + scritte.length }); } };
  vm.createContext(w); vm.runInContext(LIB, w); return w;
}
(async () => {
  const w = finestra(), G = w.GSI, Rg = G.registro;
  T('L01 v2 caricata, registro presente', G.versione === 'v2' && !!Rg && typeof Rg.scrivi === 'function');
  // differenze
  const prima = { id: 'A1', cognome: 'ROSSI', nome: 'MARIO', luogoRes: 'MILANO', capRes: '20100', dip: true, col: false, ver: 3, modificata: 1, legami: { dip: 'A1' } };
  const dopo = { id: 'A1', cognome: 'ROSSI', nome: 'MARIO', luogoRes: 'DESIO', capRes: '20832', dip: true, col: true, ver: 4, modificata: 2, legami: { dip: 'A1', fo: 'uidX' } };
  const et = { luogoRes: 'Comune residenza', capRes: 'CAP residenza', col: 'Collaboratore', legami: 'Collegamento' };
  let d = Rg.differenze(prima, dopo, { etichette: et, ignora: ['ver', 'modificata'] });
  T('D01 solo i campi cambiati, con etichette e prima → dopo', JSON.stringify(d) === JSON.stringify([{ c: 'Comune residenza', p: 'MILANO', d: 'DESIO' }, { c: 'CAP residenza', p: '20100', d: '20832' }, { c: 'Collaboratore', p: 'no', d: 'sì' }, { c: 'Collegamento — fo', p: '', d: 'uidX' }]), JSON.stringify(d));
  T('D02 campi ignorati (versione, ora) non compaiono', !d.some(x => /ver|modificata/.test(x.c)));
  T('D03 nessun cambiamento: elenco vuoto', Rg.differenze(prima, JSON.parse(JSON.stringify(prima))).length === 0);
  d = Rg.differenze(null, { cognome: 'NERI', nome: 'PAOLA' });
  T('D04 scheda nuova: tutti i campi da vuoto', d.length === 2 && d[0].p === '' && d[0].d === 'NERI', JSON.stringify(d));
  d = Rg.differenze({ a: 'X', b: 'Y' }, { a: 'X' });
  T('D05 campo tolto: prima → vuoto', d.length === 1 && d[0].c === 'b' && d[0].p === 'Y' && d[0].d === '');
  d = Rg.differenze({ n: 1.5, t: '  a   b ' }, { n: 2, t: 'a b' });
  T('D06 numeri con la virgola, spazi doppi non contano come cambiamento', d.length === 1 && d[0].p === '1,5' && d[0].d === '2', JSON.stringify(d));
  d = Rg.differenze({ l: [{ x: 1 }, { x: 2 }] }, { l: [{ x: 1 }, { x: 3 }] });
  T('D07 elenchi di oggetti confrontati per posizione', d.length === 1 && d[0].c === 'l[2].x', JSON.stringify(d));
  d = Rg.differenze({ t: 'a' }, { t: 'z'.repeat(500) });
  T('D08 valore lungo accorciato a 200 caratteri', d[0].d.length === 200);
  // scrittura
  let r = await Rg.scrivi(w.coll, 'esterni', { app: 'Anagrafiche', rev: 'rev 17', azione: 'salvataggio scheda', oggetto: { tipo: 'persona', id: 'A1', nome: 'ROSSI MARIO', vuoto: undefined }, campi: [{ c: 'Comune residenza', p: 'MILANO', d: 'DESIO' }] }, { uid: 'U1', email: 'adm@x.it' });
  const s = w.__scritte[0];
  T('W01 riga scritta', r.ok === true && w.__scritte.length === 1);
  T('W02 ora del server, uid e chi dell\'accesso', s && s.quando && s.quando.__server === true && s.uid === 'U1' && s.chi === 'adm@x.it', JSON.stringify(s));
  T('W03 solo i campi ammessi dalle regole, niente «undefined»', s && Object.keys(s).every(k => ['quando', 'uid', 'chi', 'app', 'rev', 'azione', 'oggetto', 'campi', 'nCampi', 'nota'].includes(k)) && !('vuoto' in s.oggetto) && JSON.stringify(s).indexOf('undefined') < 0, Object.keys(s));
  T('W04 nCampi = numero dei cambiamenti', s.nCampi === 1);
  // limite di 200 campi, nCampi vero
  const molti = Array.from({ length: 250 }, (_, i) => ({ c: 'giorno ' + i, p: '', d: '3' }));
  await Rg.scrivi(w.coll, 'esterni', { app: 'X', azione: 'y', campi: molti }, { uid: 'U1' });
  T('W05 più di 200 cambiamenti: se ne scrivono 200, nCampi dice 250', w.__scritte[1].campi.length === 200 && w.__scritte[1].nCampi === 250);
  // database giù: in attesa
  w.__modo = 'giu';
  r = await Rg.scrivi(w.coll, 'esterni', { app: 'Anagrafiche', azione: 'salvataggio scheda', oggetto: { nome: 'BIANCHI ANNA' } }, { uid: 'U1', email: 'adm@x.it' });
  T('A01 database non raggiungibile: la riga resta in attesa nel browser', r.ok === false && r.attesa === true && Rg.inAttesa('esterni') === 1);
  T('A02 l\'errore finisce nel registro degli errori', G.errori.leggi().some(e => e.tipo === 'registro'));
  w.__modo = 'negato';
  await Rg.scrivi(w.coll, 'esterni', { app: 'Anagrafiche', azione: 'archiviazione' }, { uid: 'U1' });
  T('A03 permesso negato (regole non pubblicate): anche questa in attesa', Rg.inAttesa('esterni') === 2);
  await Rg.scrivi(w.coll, 'usoint', { app: 'USOINT', azione: 'x' }, { uid: 'U1' });
  T('A04 conteggio per destinazione', Rg.inAttesa('esterni') === 2 && Rg.inAttesa('usoint') === 1 && Rg.inAttesa() === 3);
  // ripresa
  w.__modo = 'ok'; const n0 = w.__scritte.length;
  r = await Rg.riprova(w.coll, 'esterni', { uid: 'ALTRO' });
  T('R01 un altro account non rimanda le righe di U1', r.scritte === 0 && Rg.inAttesa('esterni') === 2);
  r = await Rg.riprova(w.coll, 'esterni', { uid: 'U1' });
  const ult = w.__scritte[w.__scritte.length - 1];
  T('R02 tornata la linea: le due righe vanno, restano quelle dell\'altra destinazione', r.scritte === 2 && w.__scritte.length === n0 + 2 && Rg.inAttesa('esterni') === 0 && Rg.inAttesa('usoint') === 1);
  T('R03 la riga rimandata ha l\'ora del server e la nota «scritta in ritardo»', ult.quando.__server && /scritta in ritardo: salvataggio del \d{4}-\d\d-\d\d \d\d:\d\d/.test(ult.nota), ult.nota);
  w.__modo = 'giu'; r = await Rg.riprova(w.coll, 'usoint', { uid: 'U1' });
  T('R04 ripresa fallita: la riga resta in attesa', r.scritte === 0 && Rg.inAttesa('usoint') === 1);
  // database che non risponde: dopo 10 s in attesa (tempo accorciato con un orologio finto)
  const w5 = finestra(); w5.__modo = 'muto'; const vero = w5.setTimeout; w5.setTimeout = (f) => vero(f, 5); vm.runInContext('setTimeout = this.setTimeout', w5);
  r = await w5.GSI.registro.scrivi(w5.coll, 'esterni', { app: 'A', azione: 'b' }, { uid: 'U1' });
  T('A05 database che non risponde: in attesa, niente blocco', r.ok === false && w5.GSI.registro.inAttesa('esterni') === 1);
  // memoria piena e database giù: nessuna eccezione
  const w6 = finestra({ piena: true }); w6.__modo = 'giu'; let ok = true;
  try { r = await w6.GSI.registro.scrivi(w6.coll, 'esterni', { app: 'A', azione: 'b' }, { uid: 'U1' }); ok = r.ok === false; } catch (e) { ok = false; }
  T('A06 memoria piena e linea caduta: nessun errore lanciato all\'app', ok);
  // senza firebase o senza accesso
  const w7 = finestra(); delete w7.firebase; r = await w7.GSI.registro.scrivi(w7.coll, 'esterni', { app: 'A', azione: 'b' }, { uid: 'U1' });
  T('A07 senza Firebase: in attesa, nessun errore', r.ok === false && w7.GSI.registro.inAttesa() === 1);
  const w8 = finestra(); r = await w8.GSI.registro.scrivi(w8.coll, 'esterni', { app: 'A', azione: 'b' }, null);
  T('A08 senza utente: niente scrittura (le regole la rifiuterebbero), in attesa', r.ok === false && w8.__scritte.length === 0);
  // attesa limitata a 300
  const w9 = finestra(); w9.__modo = 'giu'; for (let i = 0; i < 310; i++) await w9.GSI.registro.scrivi(w9.coll, 'esterni', { app: 'A', azione: 'n' + i }, { uid: 'U1' });
  const att = JSON.parse(w9.__store.spazioireos_registro_attesa);
  T('A09 al più 300 righe in attesa (si tengono le ultime)', att.length === 300 && att[299].riga.azione === 'n309');
  w9.__store.spazioireos_registro_attesa = '{rotto'; T('A10 elenco in attesa rotto: si legge come vuoto', w9.GSI.registro.inAttesa() === 0);
  // ES5
  T('S01 niente sintassi oltre ES5 (let, const, =>, `, class)', !/\b(let|const|class)\s|=>|`(?![^`]*\u02bc)/.test(LIB.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'[^'\n]*'|"[^"\n]*"/g, '""').replace(/\/[^\/\n]*`[^\/\n]*\//g, '')));
  console.log('\nLibreria comune v2: ' + P + ' superati, ' + F + ' falliti'); process.exit(F ? 1 : 0);
})();
