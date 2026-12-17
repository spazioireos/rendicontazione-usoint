// uso-ver169 (09/12/2026, Christian: «io vorrei scriverlo la prima volta di avvio del servizio … tu mi proponi il costo da budget, io te lo confermo o lo
// cambio; puo' essere che di anno in anno cambi o anche durante l'anno» → «Ogni anno devo confermare il costo dell'anno prima che tu proponi» e, per chi
// subentra, «quello di chi è cessato da confermare. se non confermo chiedimelo insistentemente»): costo orario da confermare anno per anno (eurOk).
// Confronto con la ver168 in /uso168/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/uso-ver169.cjs
const L = require('./uso-a01-lib.cjs');
const { c } = L;
const APP = process.env.USO_APP || 'uso';
const kv = () => ({ 'usoint-idx': [{ id: 'pc', title: 'COSTI PROVA', start: '2025-01-01', end: '2026-12-31' }], 'usoint-p-pc': L.prog('pc', 'COSTI PROVA', '2025-01-01', '2026-12-31', 2, {
  personnel: [
    L.pers(2, { nome: 'ALFA PROVA', voce: 'EDUCATORE', inq: 'COLL', oreT: 100, eur: 20, aOre: [100, 0], eurA: [0, 22], md: [[5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]] }),
    L.pers(2, { nome: 'BETA PROVA', voce: 'EDUCATORE', inq: 'COLL', oreT: 50, eur: 20, aOre: [50, 0], cessato: '2025-06-30', cessTipo: 'sub', eurDal: [{ yi: 0, m: 3, eur: 21 }], md: [[4, 4, 4, 4, 4, 4, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]] }),
    L.pers(2, { nome: 'GAMMA PROVA', voce: 'EDUCATORE', inq: 'COLL', subentro: '2025-07-01', subentroDi: 'BETA PROVA', ricEur: [500], ricBlk: [{ imp: 500, Iorig: 100 }] })] }) });
async function apri(app) { const { ctx } = await L.contesto({ kv: kv() }); const T = await L.pagina(ctx); await T.page.setViewportSize({ width: 1500, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && d.innerText.includes('COSTI PROVA')); el[el.length - 1].click(); }); await L.aspetta(T, 900); return { ctx, T }; }
const banner = T => T.page.evaluate(() => { const e = document.querySelector('.uso-costi-conf'); return e ? e.innerText : ''; });
const premi = (T, anno, nome, testo) => T.page.evaluate(([anno, nome, testo]) => { const e = document.querySelector('.uso-costi-conf'); if (!e) return 'nobanner';
  const blk = [...e.children].find(d => d.firstChild && d.firstChild.innerText === anno + ':'); if (!blk) return 'noanno';
  if (!nome) { const b = [...blk.querySelectorAll('button')].find(x => x.innerText.includes(testo)); if (!b) return 'nobtn'; b.click(); return 'ok'; }
  const it = [...blk.children].find(d => d.tagName === 'DIV' && d.innerText.includes(nome)); if (!it) return 'noitem';
  const b = [...it.querySelectorAll('button')].find(x => x.innerText.includes(testo)); if (!b) return 'nobtn'; b.click(); return 'ok'; }, [anno, nome, testo]);
const P = async T => JSON.parse(await L.ls(T, 'usoint-p-pc')).personnel;
const salva = async T => { await T.page.click('button:has-text("💾 Salva")'); await L.aspetta(T, 400); };
(async () => {
  let { ctx, T } = await apri('uso168'); let b = await banner(T);
  c('S00', 'ver168 (confronto): nessun riquadro dei costi da confermare', 'vuoto', b.slice(0, 40), b === ''); await ctx.close();
  ({ ctx, T } = await apri(APP)); b = await banner(T);
  c('S01', 'Budget: riquadro con i costi da confermare 2025 e 2026', '2025: ALFA 20, BETA 20, GAMMA (subentrante) 21 (quello di BETA a giugno) · 2026: ALFA 22, GAMMA 21; BETA non nel 2026',
    b.replace(/\n/g, ' | ').slice(0, 400), /2025:/.test(b) && /ALFA PROVA — EDUCATORE: proposto € 20,00/.test(b) && /GAMMA PROVA — EDUCATORE \(subentrante\): proposto € 21,00/.test(b) && /ALFA PROVA — EDUCATORE: proposto € 22,00/.test(b) && (b.match(/BETA PROVA/g) || []).length === 1);
  c('S02', 'Con un subentrante da confermare il riquadro è rosso', 'bordo rosso', await T.page.evaluate(() => getComputedStyle(document.querySelector('.uso-costi-conf')).borderTopColor), await T.page.evaluate(() => getComputedStyle(document.querySelector('.uso-costi-conf')).borderTopColor) === 'rgb(220, 38, 38)');
  let r = await premi(T, '2025', 'ALFA PROVA', 'Conferma'); await L.aspetta(T, 300); await salva(T); let d = await P(T);
  c('S03', '«✔ Conferma» di ALFA 2025: costo 20 scritto e confermato', 'eurA[0]=20, eurOk[0]', JSON.stringify([r, d[0].eurA, d[0].eurOk]), r === 'ok' && d[0].eurA[0] === 20 && d[0].eurOk && d[0].eurOk[0] === true);
  T.risposte.push({ re: /Costo orario di «GAMMA PROVA — EDUCATORE» per il 2025/, text: '24' });
  r = await premi(T, '2025', 'GAMMA PROVA', 'Cambia'); await L.aspetta(T, 300); await salva(T); d = await P(T); b = await banner(T);
  /* ver182: un costo diverso dal budget passa agli anni dopo non impostati da Christian (eurAuto). Prima il 2026 di GAMMA restava da confermare
     con «proposto € 24,00»: attesa aggiornata, non aggirata. */
  c('S04', '«✎ Cambia» di GAMMA 2025 a 24: confermato, e (ver182) il 2026 prende 24 da sé, grigio e non più da confermare', 'eurA 24/24 · eurAuto[1] · GAMMA fuori dal riquadro', JSON.stringify([r, d[2].eurA, d[2].eurOk, d[2].eurAuto]) + ' · ' + b.replace(/\n/g, ' | ').slice(0, 200), r === 'ok' && d[2].eurA[0] === 24 && d[2].eurA[1] === 24 && d[2].eurOk[0] === true && d[2].eurAuto && d[2].eurAuto[1] === true && !/GAMMA/.test(b));
  T.risposte.push({ re: /Confermare i costi orari proposti del 2026/ });
  r = await premi(T, '2026', null, 'Conferma tutti'); await L.aspetta(T, 300);
  r = r === 'nobtn' ? 'nessun pulsante (una sola persona da confermare)' : r;
  r = await premi(T, '2026', 'ALFA PROVA', 'Conferma'); await L.aspetta(T, 300); await salva(T); d = await P(T); b = await banner(T);
  c('S05', 'ALFA 2026 confermato a 22; resta solo BETA 2025 (mai confermato); GAMMA 2026 è automatico (ver182)', 'eurOk[1] di ALFA, nel riquadro solo BETA', JSON.stringify([d[0].eurA, d[0].eurOk]) + ' · ' + b.replace(/\n/g, ' | '), d[0].eurOk[1] === true && d[0].eurA[1] === 22 && !/GAMMA/.test(b) && !/ALFA/.test(b) && /BETA PROVA — EDUCATORE: proposto € 20,00/.test(b));
  await T.page.locator('button', { hasText: /^2026$/ }).first().click(); await L.aspetta(T, 800);
  const cel = await T.page.evaluate(() => [...document.querySelectorAll('.uso-costo-conf')].map(td => td.innerText.replace(/\n/g, ' ')));
  b = await banner(T);
  c('S06', 'Foglio 2026 (ver182): nessuna cella da confermare; la casella di GAMMA è grigia a 24 «Costo portato dal 2025»', '0 celle · portato dal 2025 · 24,00', JSON.stringify(cel) + ' · ' + JSON.stringify(await T.page.evaluate(() => [...document.querySelectorAll('span')].filter(s => /^Costo portato dal/.test(s.title || '')).map(s => s.title + ' ' + s.innerText))),
    cel.length === 0 && (await T.page.evaluate(() => [...document.querySelectorAll('span')].some(s => /^Costo portato dal 2025/.test(s.title || '') && s.innerText === '24,00'))));
  d = await P(T);
  const gr = await T.page.evaluate(() => [...document.querySelectorAll('span')].filter(s => /confermato da te/.test(s.title || '')).map(s => s.innerText));
  c('S07', 'Niente più da confermare nel 2026: ALFA grigia 22 «confermato da te», GAMMA 24 confermata in automatico', 'eurOk[1] di GAMMA, nessun riquadro, ALFA 22', JSON.stringify([d[2].eurA, d[2].eurOk, gr, await banner(T)]), d[2].eurOk[1] === true && d[2].eurA[1] === 24 && (await banner(T)) === '' && gr.includes('22,00'));
  c('S08', 'Errori di pagina', '0', T.errori.length, T.errori.length === 0); await ctx.close();
  await L.chiudi(); L.fine('uso-ver169');
})();
