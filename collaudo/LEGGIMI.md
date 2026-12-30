# Collaudo

Qui vanno gli script di prova di quest'app e quello che serve a ricostruire il banco (stesso schema di
`ore-mensili-dipendenti/collaudo/`): il contenitore in cui lavora Claude può essere ricreato in qualunque
momento e resta solo quello che è su GitHub.

**Solo dati INVENTATI**: il repository è pubblico. I dati veri stanno nella cartella privata di Google Drive «Dati collaudo Spazio Ireos».

Gli script delle revisioni precedenti sono andati persi con il contenitore il 15-19/11/2026: vanno
ricostruiti qui la prossima volta che si tocca quest'app.

## Script del collaudo di Livello A del 19/11/2026 (USOINT ver138 e pagina integrata rev 6)

Girano sul banco comune (`collaudo/comune`, porta 8340): `NODE_PATH=/opt/node-tools/node_modules node <script>`.
`uso-a01-lib.cjs` è la libreria comune; `int-a01-integrata.cjs live` prova anche la pagina integrata pubblicata.

| script | esito |
|---|---|
| `uso-a01-base.cjs` | 32 superati / 4 falliti (difetti preesistenti: elenco della Home dopo la rinomina) — **ver139: 36 / 0** |
| `uso-a01-budget.cjs` | 37 / 3 + 1 parziale (proroga che non aggiorna l'elenco, cofin non arrotondato) — **ver139: 40 / 0 + 1 parziale** |
| `uso-a01-riep.cjs` | 48 / 0 |
| `uso-a01-dati.cjs` | 33 / 0 |
| `uso-a01-graf.cjs` | 50 / 0 |
| `int-a01-integrata.cjs` | 20 / 0 sul banco e 20 / 0 sulla pagina vera |

## USOINT ver139 (19/11/2026)

`uso-ver139.cjs`: le due correzioni (Home ed elenco dopo rinomina, elenco dopo proroga) con confronto diretto sulla
ver138, che va localizzata a parte in `comune/.banco/uso138/` (vedi l'intestazione dello script). Esito: **22 / 0**
più 2 righe solo segnalate. La porta si sceglie con `PORTA=…` (anche per `int-a01-integrata.cjs`); le targhette si
leggono dal file dell'app (`L.VER`, `L.TARGA`). Sulla ver139: `base` 36/0 · `budget` 40/0 (+1 parziale) · `riep` 48/0 ·
`dati` 33/0 · `graf` 50/0 · `int-a01` 20/0.

## USOINT ver140 (19/11/2026)

`uso-ver140.cjs`: vincolo riallineato nell'elenco e Duplica annullata dal timbro senza orfani, con confronto
diretto sulla ver139 (localizzata in `comune/.banco/uso139/`, vedi l'intestazione). Esito: **15 / 0** più 1 riga
solo segnalata. Sulla ver140: `uso-ver139` 23/0 (N06b ora pretende il difetto chiuso) · `base` 36/0 · `budget`
40/0 (+1 parziale) · `riep` 48/0 · `dati` 33/0 · `graf` 50/0 · `int-a01` 20/0.

## USOINT ver141 (19/11/2026, in anteprima)

`uso-ver141.cjs`: entrando in una casella numerica (NumIn, TarIn, LavIn, SimIn) il contenuto si seleziona tutto, con
confronto diretto sulla ver140 (localizzata in `comune/.banco/uso140/`, vedi l'intestazione). Esito: **41 / 0**. Un
argomento facoltativo (cartella) salva l'anteprima `casella-selezionata.png` a densità 2 (`contesto({dsf:2})`). Sulla
ver141: `uso-ver139` 23/0 · `uso-ver140` 15/0 · `base` 36/0 · `budget` 40/0 (+1 parziale) · `riep` 48/0 · `dati` 33/0 ·
`graf` 50/0 · `int-a01` 20/0.

## Collaudo integrato del 20/11/2026 (versioni su main: Fogli ore rev 19 · Collaboratori rev 22 · Dipendenti ver187 · USOINT ver141 · integrata rev 6)

Livello A rieseguito per intero: esiti **identici** a quelli registrati il 19/11 (vedi i LEGGIMI delle app). Livello B
(`interconnessioni/`, banco comune 8340): b1 **14/16** (+2 parziali) · b2 14/17 · b2b **16/16** (6 controlli nuovi sulla
chiusura del mese: `dip:true`, `meseChiuso`/`completamento`, riapertura dell'admin) · b3 20/21 · b4 **13/14** (B4-04 chiuso
dalla rev 21 di Collaboratori) · b5 9/12 · b6 8/8 · b7 10/10 · b8 **10/11** (B8-04/05 chiusi dalla ver184 di Dipendenti) ·
b9 **5/6** (B9-05 chiuso dalla rev 18 di Fogli ore) · b10 26/26.
⚠️ Attese aggiornate, non aggirate: b1 e b5 leggevano le ore a 2 decimali (dalla ver185 sono a 3); b8 pretendeva che
Dipendenti restasse dentro dopo «Esci» in Fogli ore, mentre dalla ver184 avvisa sulla schermata di accesso e conserva le
modifiche (ora B8-04 controlla l'avviso, e il nuovo accesso preme «Entra» e non «⬇ Backup delle modifiche»).

## Correzioni del 20/11/2026 (risposte di Christian al collaudo integrato) — ramo di lavoro, da approvare

Versioni: Fogli ore **rev 20** · Collaboratori **rev 23** · Dipendenti **ver189** · USOINT **ver142** · integrata **rev 7**.

| batteria | esito | note |
|---|---|---|
| Fogli ore `fo-a01`…`a07`, `fo-rev18`, `fo-rev19` | 263/270 | C17 (autore) ora superato; restano A08, A14b, C18, C21b, D14a, D18, D21 come il 19/11 |
| Collaboratori `col-a01-*`, `col-rev21`, `col-rev22` | 282/285 | R09, R10, K04, T11, F15, G-TSall ora superati; L05b aggiornato alla decisione (debito vero di 1 centesimo: resta); restano N19 parziale e X04 (Drive) |
| Dipendenti `a01`…`a08`, `ver186`, `ver187`, `ver189` | 342/342 | A02.35 e A04.27 ora superati; `ver183`/`ver184` M22-M30/`ver185` R26-27 leggono il report vecchio: sostituiti da `ver189` |
| USOINT `uso-a01-*`, `int-a01-integrata`, `uso-ver139/140/141` | 307/307 | D06c ora superato; B03 di `int-a01` legge la targhetta dal file |
| Interconnessioni `ic-01-b1`…`b10` | 149/157 | **B5-04, B5-05, B5-11 ora superati**; B10 26/26 (targhe lette dai file); restano B2-08, B8-06, B9-04 e i parziali noti |

### Dipendenti ver192 (20/11/2026, ramo): accesso condiviso con Fogli ore

`interconnessioni/ic-02-b8b-sessione.cjs` (nuovo, **9/9**): l'operatore che entra in Fogli ore resta dentro anche con Dipendenti aperto
(cambio diretto di account e Dipendenti aperto dopo); Dipendenti mostra «Accesso non consentito» senza chiudere l'accesso; rientrando
come amministratore la modifica non salvata è ancora lì e non è nel cloud. `ic-01-b8` **11/11** (B8-06 ora superato), `b1` 14/16,
`b2` 15/17, `b3` 20/21, `b5` 12/12, `b10` 26/26 (identici a prima).

## Collaudo integrato del 21/11/2026 (versioni su main: Fogli ore rev 20 · Collaboratori rev 23 · Dipendenti ver203 · USOINT ver142 · integrata rev 7)

Sito pubblicato identico byte per byte a `main` (5 pagine su 5). Regole Firestore (emulatore ufficiale, `prova-residui`) **60/60**.

| livello | batteria | esito |
|---|---|---|
| A | Fogli ore `fo-a01`…`a07`, `fo-rev18`, `fo-rev19` | 263/270 (3 falliti, 4 parziali: A08, A14b, C18, C21b, D14a, D18, D21, come il 20/11) |
| A | Collaboratori `col-a01-*`, `col-rev21`, `col-rev22` | 282/285 (N19 parziale, X04 non verificabile, 1 informativo) |
| A | Dipendenti `a01`…`a08`, `ver186`, `ver194`…`ver203` | 432/435 (i 3 storici di `a07`); `ver182`-`ver185`, `ver187` V29, `ver189`, `ver200` hanno attese invecchiate dalle ver188-ver203 |
| A | USOINT `uso-a01-*`, `uso-ver139/140/141`, `int-a01-integrata` | 307/307 · pagina vera 20/20 |
| B | `ic-01-b1`…`b10`, `ic-02-b8b` | 159/166 (B2-08 e B9-04 falliti, 4 parziali, 1 non verificato: come il 20/11) |

⚠️ `int-a01-integrata.cjs live`: L09 cadeva sul sito vero perché dalla rev 7 il pulsante si accende solo quando l'app è caricata
(evento `load`) e lo script aspettava 2,5 s; ora aspetta fino a 15 s che si accenda. **Attesa aggiornata, non aggirata.**

## Correzioni del 21/11/2026 sopra il collaudo integrato (Fogli ore rev 21 · Collaboratori rev 24 · Dipendenti ver205 · USOINT ver143 · integrata rev 8, su `main` dal 21/11/2026: «Main»)

Batterie rieseguite sulle versioni nuove (banco comune rigenerato dopo ogni modifica):
Fogli ore `fo-a01` 27/0 · `fo-a02` 33/0 · `fo-a03` 38/0 · `fo-a04` 50/0 · `fo-a05` 22/0 · `fo-a06` 10/0 · `fo-a07` 8/0 · `fo-rev18` 41/0 · `fo-rev19` 41/0
(A08, A14b, C18, C21b, D14a, D18, D21 ora superati; D18 accetta la frase italiana «Ore NON salvate»).
Collaboratori: tutta la batteria `col-a01-*`, `col-rev21`, `col-rev22` senza falliti (N19 ora superato).
USOINT: `uso-a01-*`, `uso-ver139/140/141`, `int-a01-integrata` senza falliti.
Dipendenti: `a01`…`a08` (a07 61/3, i tre storici), `ver186`…`ver204` senza falliti nuovi (`ver187` 31/1: V29 storico), `a05` 28/0 (pastiglia nuova).
Interconnessioni: b1 14/0 (+2 parziali noti) · b2 16/0 (B2-08 ora superato) · b2b 16/0 · b3 20/0 · b4 13/0 · b5 12/0 · b6 8/0 · b7 10/0 · b8 11/0 · b9 6/0 (B9-04 ora superato) · b10 26/0 · b8b 9/0.

## Collaudo integrato del 21/11/2026, sera (versioni su main: Fogli ore rev 21 · Collaboratori rev 24 · Dipendenti ver205 · USOINT ver143 · integrata rev 8)

Banchi rigenerati dopo il «Main» (comune 8340/8341/8344, Dipendenti 8300), tutte le batterie rieseguite. Versioni pubblicate su Pages
controllate: coincidono con `main`.
- **Livello A**: Fogli ore 270/270 (`fo-a01`…`a07`, `fo-rev18`, `fo-rev19`) · Collaboratori 283 superati + 1 non verificato + 1
  informativo (`col-a01-*`, `col-rev21`, `col-rev22`; N19 nome lunghissimo a 1500 e 390px: pagina larga come lo schermo) ·
  USOINT + integrata 307/307 (targhetta integrata 12,5px misurata) · Dipendenti 534 superati, 22 non superati **tutti attese
  invecchiate**: `a07` 3 (testo della ver182), `ver187` V29 (numeri della ver186), `ver184` 18 (report sostituiti dalla ver188/194,
  tre decimali della ver185, confronti con la ver183 cambiati di proposito dalle ver201/203/204). Da riallineare, non regressioni.
- **Livello B** (interconnessioni): 161 superati, 0 falliti, 4 parziali noti (B1-10 e B4-09: si vede l'aggiornamento ricaricando;
  B1-15 e B3-19: con la lettura caduta il messaggio dice «permessi»), 1 non verificato (B2-15: la finta Firebase non applica regole,
  coperto da `b2b` sull'emulatore).
- **Dati veri** (backup del 19/11, scratchpad): ver204 → ver205 C identico 217/217, Risultato 5 schede (≤ 0,003 h), Tetto 8, costo
  orario 2026 151.094,99 → 151.095,03 €, `cedOre` identico, zero errori di pagina.

## 22/11/2026 — Dipendenti ver207 · USOINT ver144 (messaggio della linea caduta) e prove riallineate

Christian: «1,2,3 ok». Con la linea caduta Dipendenti e USOINT dicono «non c'è collegamento, riprova quando torna la linea»;
«(permessi)» resta solo per `permission-denied`. Interconnessioni sul banco comune 8340: `b1` 16/0 (+1 parziale noto, B1-10;
B1-15 superato, **B1-15b nuovo**), `b3` 22/0 (B3-19 superato, **B3-19b nuovo**), `b2` 16/0 (+1 NV noto), `b5` 12/0, `b6` 8/0,
`b8` 11/0, `b10` 26/0. USOINT: `uso-a01-base` 36/0 · `budget` 41/0 · `riep` 48/0 · `dati` 33/0 · `graf` 50/0 · `int-a01` 20/0 ·
`uso-ver139` 23/0 · `uso-ver140` 15/0 · `uso-ver141` 41/0. Dipendenti: vedi `ore-mensili-dipendenti/collaudo/LEGGIMI.md`.

## ver145 (23/11/2026, sul ramo di lavoro)

`uso-ver145.cjs` (banco comune 8340): la data dell'ultimo 💾 di Dipendenti accanto alle ore a cedolino. Esito **9/0**.

## ver146 (23/11/2026, sul ramo di lavoro)

`uso-ver146.cjs` (banco comune 8340; `USO_PNG=<cartella>` salva l'anteprima): suggerimenti dei nomi da Dipendenti e Collaboratori e
⚠ sul nome non trovato. Esito **13/0**. `uso-ver145.cjs` ora legge la targhetta dal file (9/0).

## Verifica del 27/11/2026: celle bloccate dopo la cessazione (ver147)

`uso-cess.cjs` (solo verifica, nessuna modifica all'app): una persona cessata il 15/03/2026 e una voce dei beni cessata il
30/06/2026 in un progetto 2026-2027. Esito: **16/16** — vista MESI bloccata dal mese dopo la cessazione (il mese della
cessazione resta compilabile), anno dopo tutto bloccato, ore già scritte dopo la cessazione escluse da totali, Excel («—») e
Riepilogo operatori, cessazione tolta = riga di nuovo compilabile, data impossibile rifiutata, data salvata col 💾.

## ver148 (27/11/2026, su `main` con la ver149)

`uso-ver148.cjs` (banco comune 8340; confronto con la ver147 congelata in `/uso147/`; `USO_PNG=<cartella>` salva l'anteprima): nella
vista MESI il nome di chi è cessato è barrato solo negli anni tutti dopo la cessazione, nell'anno della cessazione «CESS. gg/mm»; celle
bloccate invariate. Esito **11/0**.

## ver149 (27/11/2026, su `main` dal 27/11/2026)

`uso-ver149.cjs` (banco comune 8340; confronto con la ver148 congelata in `/uso148/`; `USO_PNG=<cartella>` salva tre anteprime): subentro
nel riquadro Riassegnazione (imposta, cambia, togli), etichetta «SUB.» nel budget, trasferimenti vincolati e liberi registrati e sbiaditi,
trasferimento di prima dedotto dal subentrante, avviso su «CESS.» di chi è già cessato (annulla, nuova data, togli), rientro e 90%, 390px.
Esito **22/0**. `uso-cess.cjs` aggiornato: la cessazione si toglie rispondendo alle domande nuove (16/0).

## ver150 (27/11/2026, su `main` dal 27/11/2026)

`uso-ver150.cjs` (banco comune 8340; confronto con la ver149 congelata in `/uso149/`; `USO_APP` cartella da provare, `USO_PNG` anteprima):
titolari alla stessa x (anche col ✓ di budget raggiunto), subentranti rientrati dello stesso tanto con e senza etichette, nome/ruolo al 90%,
390px. Esito **6/0**.

## ver151 (27/11/2026, su `main` dal 27/11/2026)

`uso-ver151.cjs` (banco comune 8340; confronto con la ver150 in `/uso150/`; `USO_APP`, `USO_PNG`): cella confermata a 0 bloccata e
sbloccata col doppio clic (personale e beni, salvataggio e ricaricamento), tipo di fine scelto alla cessazione, cambiato nel riquadro e alla
nuova data, tolto con la cessazione, dati di prima con «CESS.», 390px. Esito **22/0**.

## ver152 (27/11/2026, su main dal 27/11/2026)

`uso-ver152.cjs` (banco comune 8340; confronto con la ver151 in `/uso151/`; `USO_PNG` anteprima): Ore tot. ed € Finanz. grigie per il
subentrante prima e dopo il trasferimento, titolari invariati, ⚠ con ore scritte a mano, totale del budget invariato. Esito **10/0**.

## ver153 (27/11/2026, su main dal 27/11/2026)

`uso-ver153.cjs` (banco comune 8340; confronto con la ver152 in `/uso152/`, la ver153 va localizzata in `/uso153/` o servita in `/uso/`):
fine per esaurimento senza tendina dei subentranti e senza domanda di subentro, ⚠ + Togli con un subentrante rimasto, subentro e dati di
prima invariati, annualità grigie dei subentranti prima e dopo il trasferimento. Esito **13/0**.

## ver154 (27/11/2026, in attesa del Nu*)

`uso-ver154.cjs` (banco comune 8340; confronto con la ver153 in `/uso153/`; `USO_PNG` anteprima): il saldo del CONSUNTIVO FINALE
non supera la quota del Committente; sotto il budget e a budget pari identico alla ver153. **8/0**.
Audit delle formule: `audit-formule/` (vedi il suo LEGGIMI).

## ver155 (27/11/2026, in attesa del Nu*)

`uso-ver155.cjs` (banco comune 8340; confronto con la ver154 in `/uso154/`): celle automatiche grigie (Budget ric.€, € Finanz. col %
unico, €/ora eff. preso dal budget, Lavorate da Dipendenti) e doppio clic per correggere. **12/0**.

## ver156 (27/11/2026, in attesa del Nu*)

`uso-ver156.cjs` (banco comune 8340; confronto con la ver155 in `/uso155/`; `USO_PNG` anteprima): il Trasferisci passa euro (cedente con le
sue ore di budget invariate, destinatario con `ricEur`/`ricBlk`), Previsto invariato, ore del subentrante = euro ÷ suo costo orario,
residuo e «sforato» in euro (vincolato e libero), data di subentro = giorno dopo la cessazione, avviso e «Allinea», cessazione spostata che
sposta il subentro; senza trasferimenti riepilogo, saldo e quadro anno identici alla ver155. Usa `audit-formule/motore.cjs` per V08-V10.
**21/0**.

## ver157 (27/11/2026, in attesa del Nu*)

`uso-ver157.cjs` (banco comune 8340; confronto con la ver156 in `/uso156/`; `USO_PNG` anteprima): costo orario «⇢ dal mese…» nella vista
mesi (celle GEN-GIU 200 €, LUG-DIC 300 €, riepilogo 3.000 €, il cambio continua nel 2027, ✕ con conferma, doppio clic sulla casella grigia,
valori non validi rifiutati), Tariffario con «da quale mese» (dal SET: GEN-AGO restano, riepilogo 3.040 €; non continua nel 2027), Tariffario
di prima (numero) su tutto l'anno, senza cambi identico alla ver156. **19/0**. `audit-formule/motore.cjs` estrae anche `rateM`, `tarV`, `tarDal`.

## ver158 (28/11/2026, in attesa del Nu*)

`uso-ver158.cjs` (banco comune 8340; confronto con la ver157 in `/uso157/`): celle certificate ✓ bloccate (personale e beni; doppio clic con
Annulla e con OK, 💾, nuova certificazione col ○), nome in grassetto, ore 13px, €/ora eff. e prev. 12px, nominativo incolonnato, simulatore
di spalmatura col costo del mese (125 € contro i 100 € della ver157). **14/0**. Dalla ver158 la casella delle ore del mese è larga 58px:
`uso-a01-budget` e `uso-ver139` aggiornati.

- `uso-ver158b.cjs` (28/11/2026, Vm\* di Christian): le celle dei beni/servizi restano a 10px e 66px; 9.999,99, 1.234,56 e la cella certificata ✓ ci stanno; nel personale ore a 13px ed €/ora a 12px ci stanno (1500 e 390px). Un importo a 5 cifre sporge di 1px, come nella ver155. **8/0**.

## ver159 (28/11/2026, IN ATTESA DEL Nu\*)

- `uso-ver159.cjs`: passaggi di ore del sistema vecchio (riquadro, Annulla, Converti, 💾, ricaricamento, riepilogo per anno identico), «sforato» che
  ignora gli scarti sotto 1 € (confronto con la ver158 in `/uso158/`), fuso orario di New York (mesi compilabili uguali a Roma; la ver158 apriva aprile).
  Il fuso si sceglie con `L.contesto({ tz: 'America/New_York' })` (opzione nuova di `uso-a01-lib.cjs`).
- `uso-ver159b.cjs`: subentro già impostato sbiadito nel riquadro Riassegnazione.
- `audit-formule/rett159.cjs <file>`: scrive un backup INVENTATO con anticipo del Committente e Tariffario diverso; poi `reale-e2e-reale.cjs <file>`.
- `audit-formule/reale-conversione.cjs <backup>`: conversione sul backup vero (costi e finanziato prima/dopo, Previsto per anno, residui).
- `uso-ver160.cjs` (ver160): annualità vuote = totale sulla prima annualità, cella grigia, segue le Ore tot., doppio clic per scriverla a mano, righe
  cessate escluse (confronto con la ver159 in `/uso159/`). `uso-ver159.cjs` V13: dalla ver160 anche 0,47 € oltre fanno ⛔.
- `uso-ver162.cjs` (ver162): annualità vuote = totale sulla prima anche per i cessati senza passaggi vecchi (personale e beni); restano fuori il cessato
  il cui subentrante ha ore ricevute col sistema vecchio e quello con un trasferimento in ore registrato (confronto con la ver161 in `/uso161/`).
  `uso-ver160.cjs` A01-A06 aggiornati: la riga cessata BETA, senza passaggi, ora entra.
- `uso-ver161.cjs` (ver161): vincolato, spesa in un anno senza budget e senza riporto → ⛔ sul personale e sui beni; libero, anno senza spesa e anno
  coperto dal riporto → nessun ⛔ (confronto con la ver160 in `/uso160/`).
- `uso-ver160b.cjs` (ver160): stessa persona cessata su due voci, due subentranti dallo stesso giorno: ognuna trova il subentrante della sua voce.

## Collaudo integrato del 01/12/2026 (Fogli ore rev 27 e Dipendenti ver212 sul ramo; Collaboratori rev 28, USOINT ver162, integrata rev 8 come su `main`)

| Livello | Batterie | Esito |
|---|---|---|
| A | Fogli ore `fo-a01`…`a07`, `fo-rev22/23/25/26/27`, `fo-audit-a/b/tour`, `vfa-unit`, `vfa-e2e` | 469/469 |
| A | Collaboratori `col-a01-*`, `col-rev21/22/25/26/27/28` | 352 superati + 1 non verificato (X04 Drive) + 1 informativo |
| A | Dipendenti `a01`…`a08`, `ver187`, `ver203/204/206/208/209/210/211` | 428/428 (a07 e ver211 con attese aggiornate) |
| A | USOINT `uso-a01-*`, `uso-cess`, `uso-ver156…162`, `uso-ver158b`, `int-a01-integrata` | 369/369 |
| B | `ic-01-b1`…`b10`, `ic-02-b8b` | 166 superati, 0 falliti, 2 parziali noti (B1-10, B4-09), 1 non verificato (B2-15, coperto da b2b) |

⚠️ Attese aggiornate, non aggirate: `ic-01-b10` B10-13 (la pastiglia ha il «+» blu elettrico dalla ver212) e `ic-01-b4` B4-06 (account e riga light della stessa persona non si sommano dalla rev 28 di Collaboratori: «non devono sommarsi»).

## Collaudo integrato del 02/12/2026 (versioni su `main`: Fogli ore rev 28 · Collaboratori rev 28 · Dipendenti ver221 · USOINT ver162 · integrata rev 8)

| Livello | Batterie | Esito |
|---|---|---|
| A | Fogli ore 21 script (`fo-a01`…`a07`, `fo-rev18…28`, `fo-audit-a/b/tour`, `vfa-unit`, `vfa-e2e`) | 556/556 |
| A | Collaboratori `col-a01-*`, `col-rev21/22/25/26/27/28` | 352 superati + 1 non verificato (X04 Drive) + 1 informativo |
| A | Dipendenti 25 script (`a01`…`a08`, `ver187`, `ver203…221`) | 0 falliti (ver209 S06 e ver216 V09 riallineate alle ver217/ver221) |
| A | USOINT 31 script (`uso-a01-*`, `uso-cess`, `uso-ver139…162`, `uso-ver158b/159b/160b`) + `int-a01-integrata` banco e LIVE | 0 falliti · 20/0 · 20/0 |
| B | `ic-01-b1`…`b10`, `ic-02-b8b` | 165 superati, 0 falliti, 2 parziali noti (B1-10, B4-09), 1 non verificato (B2-15, coperto da b2b) |
| Regole | `test-regole.mjs` su pubblicate e su `regole-29nov26.rules`; `audit-regole.mjs` | 60/60 · 60/60 · 19/19 come atteso |

Dati veri (nello scratchpad, mai qui): Dipendenti ver221 contro ver211 sui backup del 19/11 (217 schede) e del 28/11 (220 schede): C, Risultato, Tetto, TS, «Da inserire a cedolino», costo orario e `cedOre` identici. Pages identico byte per byte a `main` per le cinque pagine.

## Prova nuova del 03/12/2026: `interconnessioni/ic-03-b11-anagrafiche.cjs`

Dipendenti e Collaboratori → Anagrafiche con i dati **prodotti dalle app vere** (`fa-fase1.cjs` di Anagrafiche usa un documento e un
backup scritti a mano): email cambiata in ANAGRAFICA di Dipendenti e salvata col 💾 → trasferita; backup scaricato da Collaboratori
(⬇ Backup) → trasferito (stesso CF = una scheda sola con dip e col, dato diverso fra «da controllare», atti esclusi); seconda modifica in
Dipendenti → ritrasferimento senza doppioni, il valore diverso va «da controllare»; nessuna scrittura fuori da `anagrafiche`;
archivio di Collaboratori intatto; pulsante «Anagrafiche» della pagina integrata su `/anag/?v=…`; 0 errori. Banco comune 8340. **14/0**.
**Dal 04/12/2026 (Fasi 2 e 3) 18 controlli**: un'email cambiata e salvata in Anagrafiche arriva in Dipendenti (ver226, dopo il ricaricamento) e in
Collaboratori (rev 29, col «☁ Collega Fogli ore»), grigia e col riquadro «arrivano da Anagrafiche»; mentre le due app leggono, nessuna scrittura in
`anagrafiche`. **18/0 su 3 giri.**

## Collaudo integrato del 03/12/2026 (versioni su `main` = ramo = online: Fogli ore rev 30 · Collaboratori rev 28 · Dipendenti ver224 · USOINT ver162 · integrata rev 9 · Anagrafiche rev 2)

| Livello | Batterie | Esito |
|---|---|---|
| A | Fogli ore 23 script (`fo-a01`…`a07`, `fo-rev18…30`, `fo-audit-a/b/tour`, `vfa-unit`, `vfa-e2e`) | 602/602 |
| A | Collaboratori 14 script (`col-a01-*`, `col-rev21/22/25/26/27/28`) | 352 superati + 1 non verificato (X04 Drive) + 1 informativo |
| A | Dipendenti 28 script (`a01`…`a08`, `ver187`, `ver203…224`) | 656/656 |
| A | USOINT 30 script (`uso-a01-*`, `uso-cess`, `uso-ver139…162`, `uso-ver158b/159b/160b`) + `int-a01-integrata` | 553/553 · 22/0 |
| A | Anagrafiche `fa-fase1` | 40/0 |
| B | `ic-01-b1`…`b10`, `ic-02-b8b`, `ic-03-b11` (nuovo, 3 cicli 14/0) | 179 superati, 0 falliti, 2 parziali noti (B1-10, B4-09), 1 non verificato (B2-15, coperto da b2b) |
| Regole | `test-regole.mjs`, `test-anagrafiche.mjs`, `audit-regole.mjs` su `regole-03dic26.rules` (pubblicate) | 60/60 · 12/0 · 19/19 come atteso |

⚠️ `ic-01-b2b` provava ancora le regole del 03/11: ora prova `regole-03dic26.rules` (quelle pubblicate), `RULES=<file>` per un altro testo:
**aggiornata, non aggirata** (16/0). Pages identico byte per byte a `main` per le sei pagine. Non verificati: Firebase vero, telefono vero,
Safari/iOS.

## Collaudo integrato del 10/12/2026 (Fogli ore rev 35 · Collaboratori rev 31 · Dipendenti ver235 · USOINT ver176 · integrata rev 10 · Anagrafiche rev 6)

| gruppo | esito |
|---|---|
| USOINT, 44 script `uso-*` | 734/0 (`uso-ver175` X01 **aggiornato, non aggirato**: la targhetta si legge dal file) |
| integrata `int-a01` | 22/0 |
| collegamenti, 14 script `interconnessioni/` | 208 superati, 0 falliti, 2 parziali noti (B1-10, B4-09), 1 non verificato (B2-15) |
| regole `regole-03dic26.rules` sull'emulatore | 60/60 · 12/0 · 19/19; percorso della rev 35 di Fogli ore (update rifiutato su foglio mancante, lettura permessa, creazione riuscita, giorno nel database) 4/4 |

⚠️ **Due attese aggiornate, non aggirate**, invecchiate dalla rev 34/35 di Fogli ore: `ic-01-b7` (B7-FOG) ammette le chiavi proprie di Fogli ore
`fo_soloComp` (rev 30), `fo_pend_<uid>` e `fo_errlog` (rev 35); `ic-01-b10` (B10-17) pretende che «↩ Riapri» dell'admin riapra **tutti** i
servizi chiusi del mese (rev 34, punto 7). Dati veri (solo nello scratchpad): USOINT backup del 09/12 `reale-motore-reale` 60 righe 0 differenze,
`reale-cons` budget = assegnato in 7 lavori su 8 (DOPOSCUOLA MUN3 già noto), `reale-integrita` senza voci nuove salvo un passaggio da controllare a mano.

## Pagina integrata rev 11 (11/12/2026, su `main` dall'11/12/2026)

`int-rev14.cjs` (banco comune 8340; confronto con la rev 13 in `/integrata13/`, che si costruisce con `localizza.py --integrata` su `git show 92387bd:integrata/index.html`):
colori dei pulsanti come nelle altre app (sezioni invariate, «📦 Backup» e la sua finestra tortora con icone ⬇️ / ↩️), barra e pulsante alti come prima, Scarica, Chiudi,
apertura di una sezione, 390px, 0 errori. **12/0** il 19/12/2026.

`int-rev11.cjs` (banco comune 8340; confronto con la rev 10 in `/int10/`, che si costruisce con `localizza.py --integrata` su
`git show origin/main:integrata/index.html`): pulsante «📦 Backup» sotto la targhetta (barra ancora 62px, cinque pulsanti visibili a 1280px), riquadro con le
tre app e i loro numeri, nomi dei file, «Scarica tutti», file di Collaboratori identico al backup dell'app (salvo la data) e accettato dal suo ripristino,
USOINT che riconosce il file, Dipendenti che lo importa davvero, browser senza dati, 390px, nessuna scrittura. **17/0**. Rieseguiti: `int-a01-integrata`
22/0, `ic-01-b5-integrata` 12/0, `ic-01-b7-isolamento` 10/0.

## USOINT ver177 (11/12/2026)

`uso-ver177.cjs` (banco comune 8340; confronto con la ver176 in `/uso176/`, che si costruisce con `localizza.py` dal commit `ba738fa`): celle del
personale certificate ✓ con 0 ore sbiadite (0,45), con ore > 0 e beni invariati, doppio clic che toglie la ✓, 390 px. Esito **10 / 0**. Sulla ver177:
`uso-a01-base` 36/0 · `budget` 41/0 · `riep` 48/0 · `dati` 33/0 · `graf` 50/0 · `int-a01` 22/0 · `uso-ver151` 22/0 · `uso-ver158` 14/0 · `uso-ver176`
18/0 (F01 ora legge la targhetta dal file).

## Collaudo integrato del 13/12/2026 (versioni su `main` = ramo = online: Fogli ore rev 39 · Collaboratori rev 34 · Dipendenti ver237 · USOINT ver177 · integrata rev 11 · Anagrafiche rev 8)

| gruppo | esito |
|---|---|
| Fogli ore, 32 script (`fo-a01`…`a07`, `fo-audit-a/b/tour`, `fo-rev18…39`, `vfa-unit`, `vfa-e2e`) | 780/0 |
| Collaboratori, 19 script (`col-a01-*`, `col-rev21…34`) | 452/0 + 1 non verificato (X04, Google Drive) + 1 informativo |
| Dipendenti, 40 script (`a01`…`a08`, `ver187` su 8344, `ver203…237`) | 872/0 |
| USOINT, 45 script `uso-*` + `int-a01-integrata` (banco e LIVE) + `int-rev11` | 783/0 · LIVE 22/0 |
| Anagrafiche, 6 script `fa-*` | 126/0 |
| collegamenti, 14 script `interconnessioni/` | 208 superati, 0 falliti, 2 parziali noti (B1-10, B4-09), 1 non verificato (B2-15) |
| regole `regole-03dic26.rules` sull'emulatore | 60/60 · 12/0 · 19 casi stampati come il 10/12 |

⚠️ Dipendenti `ver200`, `ver201`, `ver202` (14 controlli) cercano la capsula «Devi riempire ancora per» e la lettera «H)», tolte dalle ver213/ver214:
attese invecchiate, già escluse dai collaudi dal 02/12 (non sono regressioni). Pages identico byte per byte a `main` per le sei pagine.
Dati veri (solo nello scratchpad): USOINT backup del 09/12 60 righe 0 differenze; Dipendenti backup del 04/12 su ver237 identico alla ver231
(227 schede-mese, `cedOre`, residui); Fogli ore backup del 09/12 Vista d'insieme mese e anno identica alla rev 38; Collaboratori backup Drive del 05/12:
nella rev 34 compare l'avviso nuovo «TARIFFA DIVERSA DALL'IMPORTO DELL'ATTO» in 7 schede su 78, nessun altro avviso cambia.

## USOINT ver178 (13/12/2026, sul ramo): Excel nello standard A4 (§10.9)

`uso-ver178.cjs` **18/0** (banco comune 8340, confronto con la ver177 in `/uso177/`, `localizza.py` da origin/main): Excel del progetto, Riepilogo di una
persona e di tutte le persone; tutti i numeri e tutte le scritte della ver177 ci sono ancora (i titoli divisi per foglio, «PERSONALE — 2026» → «PERSONALE — 2026 —
ore», e le date diventate date vere si accettano); A4, una pagina in larghezza, intestazione ripetuta, «Pagina N di M», autore Christian; LibreOffice → PDF in A4.
Batteria sulla ver178: 45 script, 775 superati, 0 falliti. Attese aggiornate, non aggirate: `uso-a01-budget` D34/D36 (primo foglio «Budget personale»), `uso-ver177` S01 (targhetta letta dal file). ⚠️ Le batterie Excel leggono con la SheetJS di
`ore-mensili-dipendenti/collaudo/.strumenti` e con ExcelJS di `comune/.strumenti`.

## USOINT ver183 (17/12/2026, su `main`): «Li porto a € …?» sugli anni dopo impostati a mano
`uso-ver186.cjs` **31/0** (banco comune 8340, confronto con la ver185 in `/uso185/`). Lavori inventati: blocco del vincolato (8 h oltre il budget → propone 4,00 h; budget finito → avviso e cella com'era; abbassare senza domande; Annulla; beni € 50 → propone € 20,00; 💾; libero senza blocco), fascia rossa in budget e foglio dell'anno, «!» rosso; tabelle dei mesi allineate da ferme, scorse di 300 px e in fondo a 390 · 1280 · 1920 · 2560 px con cessato e subentrante; 4 decimali (quinto decimale che non entra, importo € 10,1234, «18.3333» incollato = 18,3333, salvataggio). Sui 9 lavori veri del 17/12 (solo nello scratchpad): 23 fogli-anno allineati a 1280 e 1920 px. Batteria sulla ver186 a zero falliti: `uso-a01-base` 36 · `budget` 41 · `riep` 48 · `dati` 33 · `graf` 50 · `int-a01` 22 · `uso-cess` 16 · `uso-ver139` 23 · `ver140` 15 · `ver141` 41 · `ver151` 22 · `ver155` 12 · `ver156` 21 · `ver157` 19 · `ver158` 14 · `ver158b` 8 · `ver160` 9 · `ver161` 10 · `ver164` 14 · `ver165` 16 · `ver166` 14 · `ver168` 12 · `ver169` 9 · `ver170` 11 · `ver171` 10 · `ver172` 10 · `ver176` 18 · `ver177` 10 · `ver178` 18 · `ver179` 17 · `ver179b` 12 · `ver180` 18 · `ver181` 18 · `ver182` 31 · `ver183` 17 · `ver184` 21 · `ver185` 20. ⚠️ `uso-ver147` non riesce più ad aprire il lavoro (preesistente, anche sulla ver185): il suo controllo dell'allineamento è sostituito da `uso-ver186` A01.

`uso-ver187.cjs` **22/0** (banco comune 8340, confronto con la ver186 in `/uso186/`): colori dei pulsanti (Home, modifica del cartellino, modulo Nuovo Progetto, budget, Riepilogo), scritte identiche alla ver186, Salva/Annulla/linguette/LIBERO/Cess./frecce della griglia/nomi come prima, contrasti (morello su tortora 6,7:1, bianco su #960018 9,1:1), ▼, Elimina con conferma, + Pers., 💾, Excel scaricato, 390px, 0 errori. Batteria sulla ver187 a zero falliti: `uso-a01-base` 36 · `budget` 41 · `riep` 48 · `dati` 33 · `graf` 50 · `int-a01` 22 · `uso-cess` 16 · `uso-ver139` 23 · `ver140` 15 · `ver141` 41 · `ver151` 22 · `ver155` 12 · `ver156` 21 · `ver157` 19 · `ver158` 14 · `ver158b` 8 · `ver160` 9 · `ver161` 10 · `ver164` 14 · `ver165` 16 · `ver166` 14 · `ver168` 12 · `ver169` 9 · `ver170` 11 · `ver171` 10 · `ver172` 10 · `ver176` 18 · `ver177` 10 · `ver178` 18 · `ver179` 17 · `ver179b` 12 · `ver180` 18 · `ver181` 18 · `ver182` 31 · `ver183` 17 · `ver184` 21 · `ver185` 20 · `ver186` 31.

`uso-ver185.cjs` **20/0** (banco comune 8340, confronto con la ver184 in `/uso184/`). Preventivi INVENTATI generati da `genera-preventivo-prova.py` in `out/preventivi` (ATS con colonna SPAZIO IREOS e foglio di legenda, semplice senza partner, foglio vuoto, file non Excel): pulsante solo nel BUDGET, proposta con personale/beni, ore = importo ÷ €/ora, cofinanziato della colonna giusta, «già nel budget» non spuntata, Annulla che non scrive, inserimento che aggiunge (righe vuote riempite prima), annualità automatica, 💾 e ricaricamento, file sbagliati senza cambi, 390px. Batteria sulla ver185 a zero falliti: `uso-a01-base` 36 · `budget` 41 · `riep` 48 · `dati` 33 · `graf` 50 · `int-a01` 22 · `uso-cess` 16 · `uso-ver139` 23 · `ver140` 15 · `ver141` 41 · `ver164` 14 · `ver176` 18 · `ver179` 17 · `ver181` 18 · `ver182` 31 · `ver183` 17 · `ver184` 21.

`uso-ver184.cjs` **21/0** (banco comune 8340, confronto con la ver183 in `/uso183/`, `localizza.py` sulla ver183 di `a462cc7`). Quattro lavori inventati; frecce ▲ ▼ della Home: spente ai bordi, ordine a video / localStorage / cloud / dopo il ricaricamento, ricerca (vicino visibile, cerca nei nomi), un solo lavoro visibile senza frecce, cartellino in modifica senza frecce, timbro con due schede, 390px. Batteria sulla ver184 a zero falliti: `uso-a01-base` 36 · `budget` 41 · `riep` 48 · `dati` 33 · `graf` 50 · `int-a01` 22 · `uso-cess` 16 · `uso-ver139` 23 · `ver140` 15 · `ver164` 14 · `ver179` 17 · `ver181` 18 · `ver182` 31 · `ver183` 17.

`uso-ver183.cjs` **17/0** (banco comune 8340, confronto con la ver182 in `/uso182/`, `localizza.py` sulla ver182 di `9a904e6`). Lavoro 2026-2028, budget 23,
`eurA` 27,20 confermato nei tre anni: ver182 2026 a 24 → 2027/2028 restano 27,20 senza domande; ver183 domanda che elenca 2027 e 2028 a € 27,20, OK → 24/24/24
automatici (casella «Costo portato dal 2026», conti a 240), poi 2026 a 25 senza domanda; Annulla → come la ver182; cambio «dal MAR» nel 2027 detto e tolto; anni
già a 24 → nessuna domanda; un anno uguale e uno diverso → solo quello diverso; «✎ Cambia»; 390px; 0 errori.
Batteria sulla ver183 a zero falliti: `uso-a01-base` 36 · `budget` 41 · `riep` 48 · `dati` 33 · `graf` 50 · `int-a01` 22 · `uso-cess` 16 · `uso-ver155` 12 · `ver157` 19 ·
`ver158` 14 · `ver166` 14 · `ver168` 12 · `ver169` 9 · `ver171` 10 · `ver179` 17 · `ver180` 18 · `ver181` 18 · `ver182` 31; audit `unit`, `prop158` 0 differenze, `vfa180` 11/0.
⚠️ Attese aggiornate, non aggirate: `uso-ver182` S14 e S19 rispondono Annulla alla domanda nuova (così provano ancora il comportamento della ver182).

## USOINT ver182 (17/12/2026, sul ramo): 💾 grigiolino finché non si cambia, costo orario portato agli anni dopo
`uso-ver182.cjs` **31/0** (banco comune 8340 con finta Firebase, confronto con la ver181 in `/uso181/`, `localizza.py` su `git show b8b689b:index.html`;
`USO_PNG=<cartella>` salva le anteprime). Scheda del lavoro: grigiolino all'apertura, dopo un ingresso in una casella senza scrivere, dopo il salvataggio e 3 s dopo;
rosso dopo una modifica e all'apertura con l'elenco della Home non allineato. Costo orario (lavoro 2026-2028, budget 23): «✎ Cambia» 2026 a 24 → 2027/2028
`eurA` 24, `eurOk`, `eurAuto` (anche nel cloud), casella grigia «Costo portato dal 2026», conti del 2027 a 24 (motore sui dati salvati); 2026 a 25 → seguono;
2027 a 26 → 2028 segue, 2026 resta; 2026 a 27 → 2027/2028 non toccati; «✔ Conferma» uguale al budget → niente cambia; «dal LUG 2026 € 27» → 2027/2028 a 27;
anno impostato da lui non toccato; 390px; Riepilogo («Lavorate» e simulazione) e Tariffario (casella vuota lasciata vuota); 0 errori.
Batteria sulla ver182 a zero falliti: `uso-a01-base` · `budget` · `riep` · `dati` · `graf` · `int-a01` · `uso-cess` · `uso-ver139` · `ver140` · `ver151` · `ver155` ·
`ver157` · `ver158` · `ver160` · `ver166` · `ver167` · `ver168` · `ver169` · `ver170` · `ver171` · `ver176` · `ver177` · `ver178` · `ver179` · `ver179b` · `ver180` · `ver181`;
audit `unit`, `prop158` 0 differenze, `vfa180` 11/0. ⚠️ Attese aggiornate, non aggirate: `uso-ver179` S02/S03/S07/S14, `uso-ver169` S04-S07, `uso-ver157` (salva solo se
c'è da salvare), `uso-ver181` V01 (targhetta dal file), `uso-ver139` N01, `uso-ver140` (💾 senza modifiche).

## USOINT ver181 (17/12/2026, sul ramo): i Salva in alto a destra del loro riquadro, «Annulla» morello in fondo
`uso-ver181.cjs` **18/0** (banco comune 8340 con finta Firebase, confronto con la ver180 in `/uso180/`, `localizza.py` su `git show 3c7aad9:index.html`):
Home («✓ Salva» rosso pieno nell'angolo in alto a destra della scheda, sopra «📋 Duplica»/«🗑 Elimina», nessuna sovrapposizione; «Annulla» morello con la scritta
gialla in fondo alla riga di modifica; «Annulla» non salva, «✓ Salva» salva la fine nell'elenco e resta nella Home), Tariffario (grigiolino in alto a destra),
Riepilogo operatori («💾 Salva ore lavorate» in alto a destra del riquadro dell'import e della tabella; ore salvate come prima), simulatore («💾 Salva simulazione» in
alto a destra, salvataggio, poi grigiolino), 390px senza scorrimento laterale, 0 errori. Immagini (densità 2) nella cartella scritta in `USO_PNG`; per questo
`contesto()` di `interconnessioni/ic-01-comune.cjs` accetta ora `dsf` (di serie 1, come prima).
Batteria sulla ver181 a zero falliti: `uso-a01-base` 36 · `budget` 41 · `riep` 48 · `dati` 33 · `graf` 50 · `int-a01` 22 · `uso-cess` 16 · `uso-ver176` 18 ·
`ver177` 10 · `ver178` 18 · `ver179` 17 · `ver179b` 12 · `ver180` 18 · `ver181` 18. Nessuna attesa da aggiornare.

## USOINT ver180 (17/12/2026, su `main`): cambio del costo orario dal primo mese del lavoro
`uso-ver180.cjs` **18/0** (banco comune 8340, confronto con la ver179 in `/uso179/`, `localizza.py` su `git show aea0b3f:index.html`): lavoro da settembre 2026,
costo dell'anno 27 confermato e un cambio «dal DIC 27»; la ver179 propone dicembre e il 27 resta; la ver180 propone settembre, dice da quando parte il lavoro,
chiede prima di sostituire (annullando niente cambia), «24 da gennaio» diventa il costo dell'intero 2026 (anche nel cloud), cambi a metà anno con OK / Annulla sui
cambi dopo, ✕ del cambio, subentrante (propone il mese del subentro), 390px, 0 errori. Secondo argomento facoltativo: cartella delle immagini.
Batteria sulla ver180 a zero falliti: `uso-a01-base` 36 · `budget` 41 · `riep` 48 · `dati` 33 · `graf` 50 · `int-a01` 22 · `uso-cess` 16 · `uso-ver155` 12 ·
`ver156` 21 (con la ver154 copiata in `/uso155/`) · `ver157` 19 · `ver158` 14 · `ver166` 14 · `ver168` 12 · `ver169` 9 · `ver170` 11 · `ver171` 10 · `ver176` 18 ·
`ver177` 10 · `ver178` 18 · `ver179` 17 · `ver179b` 12. ⚠️ Attese aggiornate, non aggirate: `uso-ver155` E03 (doppio clic «dal mese 1»: dalla ver180 è il costo
dell'intero anno, non un cambio «dal GEN»), `uso-ver178` X-* (la versione nel nome del file si riconosce anche oltre la ver179).

## USOINT ver179 (16/12/2026, sul ramo): pulsante principale del salvataggio rosso vivo con la scritta gialla

`uso-ver179.cjs` **17/0** (banco comune 8340, confronto con la ver178 in `/uso178/`, `localizza.py` da origin/main): scheda del lavoro («💾 Salva» ultimo a destra della barra,
anche nella vista dei mesi; grigiolino e disabilitato mentre dice «✓ Salvato»; salvataggio in localStorage e nella finta Firebase; «←» con modifiche non salvate) e Tariffario
(grigiolino senza modifiche, rosso dopo, salvataggio); 390px; 0 errori. Secondo argomento facoltativo: cartella delle immagini. Batteria sulla ver179: `uso-a01-*` 208 · `int-a01` 22 ·
`uso-cess` 16 · `uso-ver139…179`, zero falliti, nessuna attesa aggiornata. ⚠️ Le copie congelate `/uso138/`…`/uso178/` si ricostruiscono dalla storia completa (`git fetch --unshallow`
se il clone è parziale; per ogni versione l'ultimo commit con quel `VER`). La ver155 e la ver173 non esistono come commit a sé: per `uso-ver156` e `uso-ver174` si usano la ver154 e la
ver172 (21/0 e 15/0 il 16/12/2026).

`uso-ver179b.cjs` **12/0** (ver179, seconda parte, «Tutti i Salva»): «💾 Salva ore lavorate» del riquadro dell'import e della tabella (grigiolino e disabilitato mentre dice
«✓ Salvato»), «💾 Salva simulazione» (idem), «✓ Salva» del cartellino della Home (solo colori): colori calcolati e ognuno salva ancora (localStorage e finta Firebase); 390px;
0 errori. Confronto con la ver178 in `/uso178/`. Le immagini vanno nella cartella scritta in `USO_PNG` (il primo argomento è l'indirizzo, come negli altri script `ic-`).
Batteria rieseguita a zero falliti.

`uso-ver189.cjs` **37/0** (banco comune 8340, confronto con la ver188 in `/uso188/`, copia con `localizza.py` su `origin/main`): icone sui tortora; Home, budget, mesi,
Riepilogo operatori a 1280 e 390px; stessi pulsanti salvo le icone, stessi colori, solo i tortora fuori da tabelle e mesi cambiano, larghezza identica, nessuna icona doppia.

`uso-ver188.cjs` **16/0** (banco comune 8340, confronto con la ver187 in `/uso187/`; Christian: «Annulla, se presente, sia sempre morello»): scritte e colori di tutti gli
altri pulsanti identici alla ver187 in Home e nel budget (riassegnazione aperta); «Annulla» del modulo «+ Nuovo Progetto» e «↩ Annulla» dei trasferimenti morello con
scritta gialla (erano tortora), larghi come prima; l'«Annulla» già morello della modifica del cartellino resta `keep`; «Annulla» chiude senza creare niente; «↩ Annulla»
chiede ancora conferma; contrasto 8,33:1; 390px; 0 errori. Batteria sulla ver188 a zero falliti: `uso-a01-base` 36 · `budget` 41 · `riep` 48 · `dati` 33 · `graf` 50 ·
`int-a01` 22 · `uso-cess` 16 · `uso-ver139` 23 · `ver140` 15 · `ver141` 41 · `ver151` 22 · `ver155` 12 · `ver156` 21 · `ver157` 19 · `ver158` 14 · `ver158b` 8 · `ver160` 9 ·
`ver161` 10 · `ver164` 14 · `ver165` 16 · `ver166` 14 · `ver168` 12 · `ver169` 9 · `ver170` 11 · `ver171` 10 · `ver172` 10 · `ver176` 18 · `ver177` 10 · `ver178` 18 ·
`ver179` 17 · `ver179b` 12 · `ver180` 18 · `ver181` 18 · `ver182` 31 · `ver183` 17 · `ver184` 21 · `ver185` 20 · `ver186` 31 · `ver187` 22. Nessuna attesa da aggiornare.

## 20/12/2026: USOINT ver190 (codice operatore di Anagrafiche)

`uso-ver190.cjs` **27/0** (banco comune 8340, finta Firebase, persone INVENTATE in `anagrafiche`; confronto con la ver189 in `/uso189/`,
rifatta con `localizza.py` dal commit precedente): pastiglia grigia, tendina gialla degli omonimi (anche archiviate), codice salvato solo col 💾,
codice rimesso o tolto cambiando il nome, Riepilogo con gli omonimi distinti, import per sigla (10 · 20 · 5), ver189 che li fondeva, senza omonimi
stessi operatori, stesso `usoint-orelav` e stessi numeri della ver189, senza accesso «dip» (pastiglie dei codici salvati, divisione con due codici),
codice da scegliere, 390 e 1280px. `uso-a01-lib.cjs` accetta `foDocs` (altri documenti del progetto di Fogli ore).
Batteria sulla ver190, tutta a zero falliti: `uso-a01-base` 36 · `budget` 41 · `dati` 33 · `graf` 50 · `riep` 48 · `uso-cess` 16 · `uso-ver139…189`
(53 script; `uso-ver174` non rifatto: chiede `/uso173/`) · `int-a01` 22 · collegamenti `ic-01-b3` 22 · `b5` 12 · `b6` 8 · `b7` 10 · `b8` 11 · `b9` 6 ·
`ic-03-b11` 18 · `ic-04-b12` 25.

## 20/12/2026: pagina integrata rev 16 (ordine dei pulsanti)

| script | esito |
|---|---|
| `int-rev16.cjs` (nuovo, confronto con la rev 15 in `/integrata15/`) | 17/0 |
| `int-a01-integrata.cjs` (B06: scritta 13px a 1280px) | 22/0 |
| `int-rev11.cjs` | 17/0 |
| `int-rev14.cjs` (I02: confronto senza ordine e senza «(TS)») | 12/0 |
| `int-rev15.cjs` (D01, D07: revisione 15 o successiva) | 19/0 |
| `interconnessioni/ic-01-b5-integrata.cjs` | 12/0 |

Banco: `localizza.py integrata/index.html .banco/integrata/index.html --integrata`; la rev 15 in `.banco/integrata15/` dalla copia salvata prima della modifica.

## 20/12/2026: pagina integrata rev 17 (all'avvio si apre Dipendenti)

Nella stessa rev 17 (Christian: «Anagrafiche all'inizio») il pulsante Anagrafiche è il primo. `int-rev17` aggiunge N06 (ordine) e N07 (Anagrafiche apre la sua app): **10/0**; `int-rev16` P01 accetta Anagrafiche in testa con il resto nello stesso ordine (attesa aggiornata, non aggirata): 17/0. `int-a01` 22/0 · `int-rev11` 17/0 · `int-rev14` 12/0 · `int-rev15` 19/0 · `ic-01-b5` 12/0.

| script | esito |
|---|---|
| `int-rev17.cjs` (nuovo, confronto con la rev 16 in `/integrata16/`) | 8/0 |
| `int-a01-integrata.cjs` (B13: ricaricando si apre Dipendenti) | 22/0 |
| `int-rev11.cjs` | 17/0 |
| `int-rev14.cjs` (I04: colori senza badare al pulsante acceso) | 12/0 |
| `int-rev15.cjs` | 19/0 |
| `int-rev16.cjs` (P06: revisione 16 o successiva) | 17/0 |
| `interconnessioni/ic-01-b5-integrata.cjs` (B5-01: sezione iniziale Dipendenti) | 12/0 |

## 23/12/2026: pagina integrata rev 18 (backup di tutto il gestionale)

Riquadro «📦 Backup» con i dati del cloud (finta Firebase, due progetti), il modello Word di Titolari e l'ultimo backup nel Drive (finto Drive). Prima: `bash collaudo/comune/prepara-comune.sh 8340`; la rev 17 in `.banco/integrata17/` (da `git show <commit della rev 17>:integrata/index.html` con `localizza.py --integrata`). Con `FOTO=<percorso>` `int-rev18` salva anche le immagini a 1280 e 390px.

| script | esito |
|---|---|
| `int-rev18.cjs` (nuovo) | 37/0 |
| `int-a01-integrata.cjs` | 22/0 |
| `int-rev11.cjs` (I03, I13 e i download cercano le righe per nome: attese aggiornate) | 17/0 |
| `int-rev14.cjs` (I02 senza «Collega» e «Guarda nel Drive») | 12/0 |
| `int-rev15.cjs` (D02, D05, D10: pulsanti nuovi e ordine dei file) | 19/0 |
| `int-rev16.cjs` | 17/0 |
| `int-rev17.cjs` (N05: targhetta 17 o successiva) | 10/0 |
| `interconnessioni/ic-01-b5-integrata.cjs` | 12/0 |

## Libreria comune v1 (23/12/2026)

`node collaudo/comune-v1.cjs` (senza browser): confronto dei nomi contro Dipendenti, Collaboratori e USOINT (casi a mano e 20.000 casuali), registro degli errori, collegamenti, ES5. **25/0.**

## Pagina integrata rev 19 (23/12/2026)

`int-rev19.cjs` **20/0** («🩺 Errori», confronto con la rev 18 in `/int18/`). `int-rev20.cjs` **11/0** (righe di Collaboratori e Titolari P.IVA che contano gli errori; confronto con la rev 19 in `/int19/`; le copie della pagina integrata si localizzano con `localizza.py … --integrata`, altrimenti i pulsanti aprono le app pubblicate). ⚠️ Il banco va rifatto con `prepara-comune.sh` (non solo con `localizza.py`): altrimenti i pulsanti della pagina integrata aprono le app pubblicate.

## Collaudo integrato del 23/12/2026 (dopo Fase 0 e prime versioni della Fase 1)
`interconnessioni/ic-01-b7-isolamento`: dalla pagina integrata rev 19 il riquadro «🩺» legge `fo_errlog` (solo lettura) e legge/svuota il registro comune `spazioireos_errori` (libreria v1): ammessi come chiavi condivise. Attesa aggiornata, non aggirata: 10/0.

## Dipendenti ver252, USOINT ver191, pagina integrata rev 21 (24/12/2026, sul ramo): libreria comune v1 nelle ultime due app
`int-rev21.cjs` **24/0**: Dipendenti (D01-D09), USOINT (U01-U09), pagina integrata (I01-I06). Copie di confronto in `comune/.banco/`:
`dip251`, `uso190`, `int20` (dalla storia git, con `localizza.py`, la pagina integrata con `--integrata`).

## Fase 2a (25/12/2026, sul ramo)
`comune-v2.cjs` 31/0 (libreria v2, senza browser). `int-rev22.cjs` 30/0 (pagina integrata rev 22, visore «📜 Registro»; serve la copia della rev 21 in `comune/.banco/int21` fatta con `git show <rev 21>:integrata/index.html` + `localizza.py --integrata`). `int-rev11` I02 e `int-rev14` aggiornati alla barra nuova.

## Fase 2b (26/12/2026, su `main`)
`uso-ver192.cjs` 10/0 (registro di USOINT; serve la copia della ver191 in `comune/.banco/uso191`). Batteria sulla ver192: `uso-a01-base` 36 · `budget` 41 · `riep` 48 · `dati` 33 · `graf` 50 · `uso-ver184` 21 · `ver186` 31 · `ver188` 16 · `ver189` 37 (resto: vedi esito sotto). Interconnessioni `ic-04-b12-da-creare.cjs` 25/0 con le attese della ver254 / rev 45 (schede create da sole). ⚠️ Gli script del banco comune vanno lanciati con l'uscita in un file e chiudendo il browser alla fine (`L.chiudi()`), altrimenti l'uscita su un tubo si perde.
`int-rev21.cjs`: D01, D06, D09, U01, U03, U06, U09, I02 cercano la ver252 / ver191 / rev 21 scritte a mano e ora falliscono di proposito (le app sono ver254, ver192, rev 22 e usano la libreria v2); resta come storia.

## Fase 2c (26/12/2026, su `main`): Fogli ore rev 49, Collaboratori rev 46, pagina integrata rev 23
- `int-rev23.cjs` **13/0** (confronto con la rev 22 in `/int22/`).
- Batteria pagina integrata a zero falliti: `int-a01` 22 · `rev11` 17 · `rev14` 12 · `rev15` 19 · `rev16` 17 · `rev17` 10 · `rev18` 37 · `rev19` 20 · `rev20` 11 · `rev22` 30; interconnessioni `ic-01-b5` 12 · `ic-04-b12` 25 · `ic-01-b7` 10.
  ⚠️ Attese aggiornate, non aggirate: `int-rev20` N06 (libreria v1 o v2), `int-rev22` G01/E01 (revisione 22 o successiva), `ic-01-b7` (la coda `spazioireos_registro_attesa` della libreria v2 è comune a Dipendenti e USOINT dalla Fase 2b: era già rossa prima di questa versione; la pagina integrata legge `spazioireos_opoc_registro`).

## Collaudo integrato del 26/12/2026 (dopo la Fase 2), banco comune 8340 + Dipendenti 8300 + emulatore Firestore
- Nuovo `interconnessioni/ic-05-b13-registro.cjs` **11/0** (tre cicli indipendenti, 11/0 ciascuno): Fogli ore rev 49 (la lavoratrice chiude
  novembre, l'amministratore blocca il mese) → Dipendenti ver254 (💾 con una cella cambiata; un 💾 senza modifiche non aggiunge righe) →
  Collaboratori rev 46 (✔ Salva, registro nel browser) → pagina integrata rev 23 «📜»: le quattro righe una volta ciascuna, con nomi e prima → dopo,
  la riga d'informazione con le righe di Collaboratori, il filtro «App», nessuna riga in attesa, 0 errori di pagina.
- Attese aggiornate, non aggirate: `int-rev21.cjs` (D01, D06, D09, U01, U03, U06, U09, I02: versione 252/191/21 o successiva, libreria v1 o v2,
  si blocca `gestionale-v*.js`) ora **24/0**; `ic-03-b11-anagrafiche.cjs` B11-10 (dalla Fase 2a ogni salvataggio di Anagrafiche aggiunge righe in
  `registro/`: ammesse e contate a parte; fuori da `anagrafiche/` e `registro/` ancora 0) ora **18/0**.
- Regole (`regole-25dic26.rules`, emulatore): `test-regole` 60/60 · `test-23dic26` 21/0 · `test-anagrafiche` 30/0 · `test-registro` 22/0;
  `regole-usoint-25dic26.rules` con `USO=1` 11/0.

## Collaudo integrato del 27/12/2026 (stesse versioni del 26/12, Skill di collaudo con le sezioni 4.1-4.11 e 7A)
- Codice delle app identico al 26/12 (cambiati solo i CLAUDE.md, §10.10). Batteria rieseguita: 118 script, **2.690 superati, 4 falliti** (tutti in
  `ic-06-b14`, qui sotto). `fo-rev47` si è fermato una volta a fine prova («dialog.accept: Target page … has been closed», con P01-P13 tutti OK):
  rilanciato da solo **21/0** (difetto dello script sotto carico, non dell'app).
- Flussi critici ripetuti tre volte (cicli indipendenti): `ic-01-b10-chiusura` 26/0, `ic-01-b2-residui` 16/0 (+1 non verificato come sempre),
  `ic-01-b3-dip-uso` 22/0, `ic-04-b12-da-creare` 25/0, `ic-05-b13-registro` 11/0, uguali in tutti e tre i cicli.
- Nuovo `interconnessioni/ic-06-b14-contratti.cjs` (tre cicli + una prova a parte): contratto delle righe del registro (solo i campi ammessi dalle
  regole, dei tipi giusti, niente segreti; in Collaboratori id unici e data ISO), doppio clic su «Autorizzo e chiudo» di Fogli ore (UNA riga),
  ✔ Salva ×2 di Collaboratori (UNA riga), registro rifiutato in Dipendenti (dati salvati, riga in attesa, avviso, poi UNA riga «scritta in ritardo»),
  «📜» che conta cloud + browser senza doppioni: **24 superati**. **4 falliti, ripetibili**:
  - B14-n-C2 (×3): doppio clic sul 💾 di Dipendenti → il dato si salva bene ma il registro riceve **due** righe «modifica Tabellone» uguali
    (misurato anche con `dblclick()` di Playwright: 2 righe; con 120 ms fra i due clic: 1 riga). Dipendenti non ha un segno «salvataggio in corso»
    (Anagrafiche e Titolari sì; Rendicontazione progetti con doppio clic: 1 riga).
  - B14-C7: due `GSI.registro.riprova` contemporanee sulla stessa coda (libreria v2) scrivono **due volte** ogni riga in attesa (4 invece di 2).
- Tempi di apertura al banco (3 prove, mediana, con la batteria in corso): Fogli ore 0,14 s · Collaboratori 0,14 s · Anagrafiche 0,08 s ·
  Titolari 0,07 s · Dipendenti 3,5 s · Rendicontazione progetti 4,1 s · pagina integrata 3,8 s (apre Dipendenti). Le due app React pagano la
  compilazione di Babel nel browser.
- Regole (emulatore): `test-regole` 60/60 · `test-23dic26` 21/0 · `test-anagrafiche` 30/0 · `test-registro` 22/0 · USOINT 11/0.
- **Correzioni A e B (stesso giorno, Christian: «Nu\*»)**: libreria comune **v3** (`comune/v3/gestionale.js`, `comune-v3.cjs` 17/0) e Dipendenti
  **ver255** (`ver255.cjs` 10/0). `ic-06-b14` ora **28/0**: B14-C2 una riga in tre cicli; B14-C7 si prova in Dipendenti (v3: 2 righe); in Fogli ore (ancora v2)
  si stampa come informazione e dà ancora 4 righe. Al banco: `lib/gestionale-v3.js` (`prepara-comune.sh`, `localizza.py`), copia congelata della ver254 in
  `comune/.banco/dip254`. Attesa aggiornata, non aggirata: `int-rev21` D01/U01 (libreria v1, v2 o v3). Esiti delle prove sulla ver255 in
  `ore-mensili-dipendenti/collaudo/LEGGIMI.md`.

## USOINT ver193 (27/12/2026, su `main`): libreria comune v3

Unica modifica: Rendicontazione progetti carica `comune/v3/gestionale.js` al posto della v2 (riprova senza doppioni, B14-C7).
Banco comune 8340, copia congelata della ver192 in `comune/.banco/uso192` (`localizza.py`).

| Script | Esito |
|---|---|
| `uso-ver193` | **14/0** (ver192: due riprova insieme → 4 righe; ver193: 2 in tre cicli; ordine dei lavori e 💾 con una riga e rev ver193; registro rifiutato → in attesa → una riga sola; riga della v2; senza libreria; 1280 e 390px identici; 0 errori) |
| `uso-a01-base` · `budget` · `riep` · `dati` · `graf` | 36 · 41 · 48 · 33 · 50, zero falliti |
| `uso-cess` · `uso-ver186` · `187` · `188` · `189` · `190` · `192` | 16 · 31 · 22 · 16 · 37 · 27 · 10, zero falliti |
| `int-a01-integrata` · `int-rev23` | 22 · 13, zero falliti |

⚠️ Attesa aggiornata, non aggirata: `uso-ver192` blocca `gestionale-v*.js` (prima solo la v2). ⚠️ Non verificato con Firebase vero.

## Collaudo integrato del 30/12/2026 (Fogli ore rev 50 · Collaboratori rev 47 · Dipendenti ver259 · USOINT ver193 · Anagrafiche rev 18 · Titolari P.IVA rev 15 · pagina integrata rev 23 · tutte con la libreria comune v3)
- Banchi: `bash collaudo/comune/prepara-comune.sh 8340` e, in Dipendenti, `python3 collaudo/rigenera.py` (porta 8300). Online = `main` per tutte e sei le app,
  la pagina integrata e `comune/v3/gestionale.js` (controllato scaricando le pagine pubblicate).
- Batteria: 115 script (più i cicli), **2.814 controlli superati, 0 falliti, 5 parziali, 4 non verificati**, gli stessi di sempre: `ic-01-b1` B1-10 e
  `ic-01-b4` B4-09 (le letture si rifanno dopo 5 minuti), `ic-01-b2` B2-15 (la finta Firebase non applica le regole: vedi emulatore), `col-a01-dati`
  (Google Drive vero), più i 3 parziali di `ic-07-b15` (uno per ciclo, qui sotto). `cf-indip`: 4.000 codici fiscali, 0 differenze.
- Flussi critici in tre cicli indipendenti, uguali: `ic-01-b10` 26/0 · `ic-01-b2` 16/0 (+1 NV) · `ic-01-b3` 22/0 · `ic-04-b12` 25/0 · `ic-05-b13` 11/0 ·
  `ic-06-b14` **29/0** (B14-C7 ora controllato anche in Fogli ore, che usa la v3) · `ic-07-b15` 11/0 + 1 parziale.
- Nuovo `interconnessioni/ic-07-b15-ferie.cjs`: prospetto ferie INVENTATO di Paghe Infinity (`ore-mensili-dipendenti/collaudo/out/ferie-prova-infinity.pdf`)
  → Dipendenti «📎 Carica prospetto ferie» → «✔ Inserisci» (nel cloud niente finché non si preme 💾) → 💾 → `report-ore-mensile` (39,49 gg / 143,77 h ·
  0,33 / 2,11 · 0 / 0) → una riga «modifica dipendente» per persona nel registro → stesso file di nuovo: niente scritto, 💾 spento → Anagrafiche cambia
  l'indirizzo: arriva in Dipendenti e il residuo ferie resta → «⬇ Backup» con il residuo → «📜» della pagina integrata. Il banco comune non serve
  pdf.js: la prova lo prende dagli strumenti di Dipendenti (stessa versione 3.11.174). **Parziale B15-06**: nel registro i campi del residuo ferie si
  chiamano «Anagrafica — ferieAnni[1].id», «… .anno», «… .ferieGG», «… .permH» (etichette tecniche, compare l'identificativo interno della riga).
- Attesa aggiornata, non aggirata: `int-rev20` N06 (Collaboratori ha la libreria v1, v2 o v3: dalla rev 47 la v3) → 11/0.
- Regole (emulatore, `regole-25dic26.rules`): `test-regole` 60/60 · `test-23dic26` 21/0 · `test-anagrafiche` 30/0 · `test-registro` 22/0; USOINT 11/0.
- Tempi di apertura (banco, 3 prove, mediana): Fogli ore 0,16 s · Collaboratori 0,17 s · Anagrafiche 0,08 s · Titolari 0,07 s · Dipendenti 4,3 s
  (ver255 3,7 s nella stessa prova: +30 KB di codice da compilare con Babel) · Rendicontazione progetti 4,2 s · pagina integrata 4,7 s (apre Dipendenti).
- ⚠️ Non verificato: Firebase vero, Google Drive vero, telefoni veri, un prospetto ferie di Paghe Infinity diverso da quello di dicembre 2025.
