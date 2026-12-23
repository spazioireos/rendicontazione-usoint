/* Prova della LIBRERIA COMUNE v1 (comune/v1/gestionale.js), senza browser. Uso: node collaudo/comune-v1.cjs
   1) GSI.nomi.chiave dà lo stesso risultato di foChiave di Dipendenti e di Collaboratori e di normA (in maiuscolo) di USOINT,
      su casi scritti a mano e su 20.000 nomi casuali; 2) registro degli errori; 3) collegamenti; 4) il file è ES5. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const R = path.join(__dirname, '..'), H = path.join(R, '..');
let P = 0, F = 0; const T = (id, ok, d) => { ok ? P++ : F++; console.log((ok ? '  OK  ' : '  NO  ') + id + (d !== undefined ? '  -> ' + String(d).slice(0, 200) : '')); };
const LIB = fs.readFileSync(path.join(R, 'comune', 'v1', 'gestionale.js'), 'utf8');
function finestra(opz) {
  const store = {}; const ls = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { if (opz && opz.piena) throw new Error('QuotaExceeded'); store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  const lis = {}; const w = { localStorage: ls, location: { pathname: '/anagrafiche/', hash: (opz && opz.hash) || '' }, addEventListener: (t, f) => { (lis[t] = lis[t] || []).push(f); } };
  w.__lis = lis; w.__store = store; vm.createContext(w); vm.runInContext(LIB, w); return w;
}
const fn = (file, nome) => { const s = fs.readFileSync(file, 'utf8'); const i = s.indexOf('function ' + nome + '('); let j = s.indexOf('{', i), d = 0; for (let k = j; k < s.length; k++) { if (s[k] === '{') d++; else if (s[k] === '}' && --d === 0) return s.slice(i, k + 1); } };
const ctxApp = (file, nomi) => { const c = {}; vm.createContext(c); nomi.forEach(n => vm.runInContext(fn(file, n), c)); return c; };
const DIP = ctxApp(path.join(H, 'ore-mensili-dipendenti', 'index.html'), ['foNorm', 'foChiave']);
const COL = ctxApp(path.join(H, 'ore-e-importi-collaboratori', 'index.html'), ['foNorm', 'foChiave']);
const USO = ctxApp(path.join(R, 'index.html'), ['norm', 'normA']);
const w = finestra(); const G = w.GSI;
T('L01 la libreria si carica e dice v1', G && G.versione === 'v1', G && G.versione);
// 1) nomi
const casi = ['Rossi Mario', '  rossi   mario ', "D'AMICO LUCIA", "NICOLO' ROSSI", 'NICOLÒ ROSSI', 'Nicolò  Rossi', 'FERRARÈ ANNA', "FERRARE' ANNA", 'ÀÈÌÒÙ áéíóú', "CO’ ANNA", 'TÈ´ LUCA', "ROSSI MARIO'", 'ROSSI\tMARIO', '', null, undefined, 0, 12, 'Ç Ñ Ø', 'ŁUKASZ', "O'NEIL", "L'ARCO' DI'", 'ß straße'];
let diff = 0, es = [];
const cmp = s => { const a = G.nomi.chiave(s), b = DIP.foChiave(s), c = COL.foChiave(s), d = (typeof s === 'number' && !s) ? b : USO.normA(s).toUpperCase(); /* unica differenza nota: USOINT legge il numero 0 come vuoto (norm usa «x||""»); i nomi sono sempre testo */ if (a !== b || a !== c || a !== d) { diff++; if (es.length < 5) es.push(JSON.stringify([s, a, b, c, d])); } };
casi.forEach(cmp);
T('N01 casi scritti a mano: uguale a Dipendenti, Collaboratori e USOINT', diff === 0, diff + ' diversi ' + es.join(' '));
const alfabeto = "abcdeèéiìoòuùAÀEÈIÌOÒUÙ'’´`ʼ -\t.ßÇñÑ0123";
diff = 0; es = []; let seme = 7; const rnd = n => (seme = (seme * 1103515245 + 12345) % 2147483648) % n;
for (let i = 0; i < 20000; i++) { let s = ''; const L = rnd(18); for (let k = 0; k < L; k++) s += alfabeto[rnd(alfabeto.length)]; cmp(s); }
T('N02 20.000 nomi casuali: 0 differenze con le tre versioni', diff === 0, diff + ' ' + es.join(' '));
T('N03 «NICOLÒ ROSSI» e «nicolo\' rossi» sono la stessa persona', G.nomi.uguali('NICOLÒ ROSSI', "nicolo' rossi"));
T('N04 «D\'AMICO» tiene l\'apostrofo dentro la parola', G.nomi.chiave("d'amico lucia") === "D'AMICO LUCIA", G.nomi.chiave("d'amico lucia"));
T('N05 due nomi vuoti non sono «uguali»', G.nomi.uguali('', '  ') === false);
// 2) errori
const w2 = finestra(); const E = w2.GSI.errori;
T('E01 avvia una volta sola', E.avvia('Anagrafiche', 'rev 14') === true && E.avvia('Anagrafiche', 'rev 14') === false && w2.__lis.error.length === 1 && w2.__lis.unhandledrejection.length === 1);
w2.__lis.error[0]({ message: 'Uncaught TypeError: x is undefined', filename: 'https://spazioireos.github.io/anagrafiche/index.html?v=1', lineno: 812, target: w2 });
let a = E.leggi();
T('E02 errore di pagina registrato con app, revisione, tipo e dove', a.length === 1 && a[0].app === 'Anagrafiche' && a[0].rev === 'rev 14' && a[0].tipo === 'pagina' && a[0].dove === 'index.html:812' && /^\d{4}-\d\d-\d\dT/.test(a[0].quando), JSON.stringify(a[0]));
w2.__lis.error[0]({ message: 'Uncaught TypeError: x is undefined', filename: 'index.html', lineno: 812, target: w2 });
T('E03 lo stesso errore ripetuto subito non si moltiplica', E.leggi().length === 1);
w2.__lis.error[0]({ target: { tagName: 'IMG' } });
T('E04 un file non caricato (immagine) non è registrato', E.leggi().length === 1);
w2.__lis.unhandledrejection[0]({ reason: { code: 'permission-denied', message: 'Missing or insufficient permissions.' } });
a = E.leggi(); T('E05 promessa rifiutata registrata', a.length === 2 && a[1].tipo === 'promessa' && /insufficient/.test(a[1].msg), JSON.stringify(a[1]));
E.registra('salvataggio', 'non salvato per mario.rossi@example.it, CF RSSMRA80A01F205X, tel 3331234567');
a = E.leggi(); const m = a[2].msg;
T('E06 nel messaggio niente mail, codice fiscale e numeri lunghi', !/@/.test(m) && !/RSSMRA80A01F205X/.test(m) && !/3331234567/.test(m) && /‹mail›/.test(m) && /‹cf›/.test(m) && /‹numero›/.test(m), m);
E.registra('pagina', 'x'.repeat(500)); a = E.leggi();
T('E07 messaggio lungo accorciato a 200 caratteri', a[3].msg.length === 200, a[3].msg.length);
for (let i = 0; i < 80; i++) E.registra('pagina', 'errore numero ' + i);
a = E.leggi(); T('E08 si tengono solo gli ultimi 50', a.length === 50 && a[49].msg === 'errore numero 79', a.length + ' ' + a[49].msg);
T('E09 svuota', E.svuota() === true && E.leggi().length === 0);
const w3 = finestra({ piena: true }); let ok = true; try { ok = w3.GSI.errori.registra('pagina', 'x') === false; } catch (e) { ok = false; }
T('E10 memoria piena: nessun errore, l\'app non è disturbata', ok);
w2.__store['spazioireos_errori'] = '{rotto'; T('E11 registro rotto: si legge come vuoto e si riparte', E.leggi().length === 0 && E.registra('pagina', 'dopo') === true && E.leggi().length === 1);
// 3) collegamenti
const C = G.collegamenti;
T('C01 #persona=ROS1', JSON.stringify(C.leggi('#persona=ROS1')) === '{"persona":"ROS1"}');
T('C02 più parametri e caratteri codificati', JSON.stringify(C.leggi('#persona=D%27AMI&progetto=CAG%202026&mese=2026-10')) === JSON.stringify({ persona: "D'AMI", progetto: 'CAG 2026', mese: '2026-10' }));
T('C03 senza #: nessun parametro (l\'app si apre come sempre)', JSON.stringify(C.leggi('')) === '{}' && JSON.stringify(finestra().GSI.collegamenti.leggi()) === '{}');
T('C04 parametri sconosciuti o rotti ignorati', JSON.stringify(C.leggi('#x=1&persona=%E0%A4%A&scheda=A1')) === '{"scheda":"A1"}');
T('C05 indirizzo costruito', C.indirizzo('https://spazioireos.github.io/anagrafiche/#vecchio', { persona: 'ROS1', progetto: '' }) === 'https://spazioireos.github.io/anagrafiche/#persona=ROS1');
T('C06 dalla finestra: legge location.hash', JSON.stringify(finestra({ hash: '#persona=VER1' }).GSI.collegamenti.leggi()) === '{"persona":"VER1"}');
// 4) ES5 e caricamento doppio
T('S01 niente sintassi oltre ES5 (let, const, =>, `, class)', !/\b(let|const|class)\s|=>|`(?![^`]*\u02bc)/.test(LIB.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'[^'\n]*'|"[^"\n]*"/g, '""').replace(/\/[^\/\n]*`[^\/\n]*\//g, '')));
const w4 = finestra(); const primo = w4.GSI; vm.runInContext(LIB, w4); T('S02 caricata due volte: resta la prima', w4.GSI === primo);
console.log('\nLibreria comune v1: ' + P + ' superati, ' + F + ' falliti'); process.exit(F ? 1 : 0);
