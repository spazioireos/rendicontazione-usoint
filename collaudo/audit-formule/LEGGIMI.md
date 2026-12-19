# Audit delle formule di USOINT (27/11/2026) — SOLO DATI INVENTATI

- `motore.cjs` estrae dal file vero dell'app (`index.html`) le funzioni del motore (`calcCY`, `cP`, `cB`, `applyTar`, …), senza riscriverle.
- `unit.cjs` confronta il motore con un ricalcolo indipendente scritto dalla specifica (S1 stesso costo, S2 aumento dal 2° anno,
  S6 costo effettivo sopra/sotto il preventivo, S7 ore sopra/sotto, S6c 200 h a 10 € fatte a 15 €). `node collaudo/audit-formule/unit.cjs`
- `avv.cjs` (banco comune 8340) prova gli avvicendamenti nell'app: cessazione, «Trasferisci», subentrante con o senza costo orario,
  periodo vacante (`SUB=2026-09-01`), libero (`VINC=0`) e vincolato (`VINC=1`); stampa previsto, finanziato, saldo da fatturare.
  `VINC=1 BEUR=0 NODE_PATH=/opt/node-tools/node_modules node collaudo/audit-formule/avv.cjs`

## V Formule App sulla ver158 (28/11/2026)

- `indip.cjs`: ricalcolo INDIPENDENTE (dalla specifica, non dal codice) di personale e beni: mesi attivi (cessazione, subentro), costo del mese
  («dal mese», costo dell'anno, Tariffario), disponibile in euro, residuo, ore che restano, sforato, finanziato (capitale proprio, blocchi in
  ore, blocchi in euro), tetto del finanziato.
- `prop158.cjs [N]`: confronto motore/indipendente su N casi casuali più proprietà (finanziato fra 0 e costo, cof = costo − fin, totali =
  somma degli anni, finanziato complessivo = min(I × speso, G), residuo + speso = assegnato) e 9 casi a mano di `rateM`. Con `APPF=<file>`
  si prova un'altra copia dell'app (es. una mutazione: deve trovare differenze).
- `e2e158.cjs [N]` (banco comune 8340): progetti casuali aperti nell'app; RIEPILOGO PER ANNO (personale, beni, TOTALE), Quota Committente
  prevista, CONSUNTIVO FINALE e saldo letti a video e confrontati col ricalcolo, arrotondati come `R2`.
- `excel158.cjs` (banco comune 8340): foglio dell'anno dell'Excel contro video e ricalcolo (€ dei mesi, Tot.€, € fin., Res.€).

## Prove sui DATI VERI (28/11/2026)

Gli script `reale-*.cjs` **non contengono dati**: leggono un backup JSON di USOINT passato come argomento. Il backup vero sta **solo** nella
cartella privata del Drive «Dati collaudo Spazio Ireos»; si scarica nello scratchpad della sessione e non si copia mai qui.
- `reale-motore-reale.cjs <backup> <index ver nuova> <index ver vecchia>`: per ogni riga, motore contro ricalcolo indipendente e versione vecchia contro nuova.
- `reale-integrita.cjs <backup> <index>`: elenco e lavoro discordanti, annualità, ore non contate (fuori periodo, dopo la cessazione, prima del subentro), rendicontate > lavorate, trasferimenti e subentri a sé stessi.
- `reale-e2e-reale.cjs <backup> <index>` (banco comune 8340): ogni lavoro aperto nell'app, riepilogo per anno e consuntivo contro il ricalcolo (comprese le rettifiche finAnno/rettFin).
- `reale-prev.cjs <backup> <index>`: Previsto del Committente, somma degli anni contro il totale del progetto.

## V Formule App del 04/12/2026 (ver162)

- `reale-cons.cjs <backup> [index]`: per ogni lavoro, budget del personale contro euro assegnati dal motore di oggi (Σ iAlloc), euro
  ricevuti/ceduti, speso e passaggi vecchi da convertire. **Sostituisce `reale-prev.cjs`**, che ricostruisce il Previsto con la formula di
  prima della ver156 (ore × €/ora delle annualità) e senza le annualità automatiche della ver160: sui dati veri dà differenze che non sono
  dell'app (le stesse righe tornano col motore di oggi e con `reale-e2e-reale.cjs`, 252/252).

## V Formule App del 17/12/2026 (ver180)

- `vfa180.cjs [N]`: le formule nate dopo la ver158, estratte dal file vero e confrontate con un ricalcolo scritto dalla specifica.
  A) `fondiEsauriti` (ver166/171): mese in cui il disponibile in euro dell'anno scende al 49,99% del costo orario di dicembre o meno
  (N casi casuali, più i tre casi a mano di 25 €/h: 12,25 · 12,50 · 12,4975 €). B) `costoProp` (ver169): costo proposto da confermare
  (costo dell'anno, dicembre dell'anno prima, budget, costo del cessato per chi subentra). Esito del 17/12/2026: **11/0**, A01 2.457 casi 0 differenze.
- `excel158.cjs` adeguato alla ver178: il foglio dell'anno è «2026 €» e l'intestazione si cerca dalla riga «Nominativo» (8/0).
- Sui dati veri (backup del 28/11, solo nello scratchpad) con la ver180: `reale-motore-reale` 56 righe 0 differenze (anche ver179 → ver180),
  `reale-e2e-reale` 252/252, `reale-cons` assegnato = budget in tutti i lavori, `reale-conversione` costi e finanziato invariati.

## V Formule App del 19/12/2026 (ver189)

- `vfa189.cjs [N]`: le formule nate dopo la ver180, estratte dal file vero e confrontate con un ricalcolo scritto dalla specifica: `parseNum` (11.193 numeri
  in 2-3 scritture), `taglia4`, `fmt4` (4.000 valori), `prevNum` + `prevLeggi` (300 preventivi casuali, semplici e in ATS), `portaCosto` + `manualiDopo`
  (4.000 persone casuali, più il caso della ver183). Esito: **11/0**. Prove di mutazione: cambiando `portaCosto`, `parseNum` o `fmt4` cade (1-2 falliti).
- Sui dati veri (backup del 17/12, solo nello scratchpad) con la ver189: `reale-motore-reale` 60 righe 0 differenze (anche ver188 → ver189),
  `reale-e2e-reale` 266/266, `reale-conversione` 0 righe cambiate; `reale-cons` assegnato = budget in tutti i lavori tranne DOPOSCUOLA MUN3 (dato già
  segnalato: annualità più basse delle Ore tot.). `e2e158` 720/720, `excel158` 8/0, `prop158` 2.490 casi 0 differenze, `vfa180` 11/0, `unit` tutti superati.
