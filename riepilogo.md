# Gestionale integrato Spazio Ireos — riepilogo compatto

> **Aggiornato: 23 dicembre 2026** · Autore: Christian · Stato attuale in poche pagine, senza la storia versione per versione.
> La storia completa sta in [`master.md`](master.md); il dettaglio di ogni app nel `CLAUDE.md` del suo repository.
> **Nessun dato personale** in questo file: il repository è pubblico.

---

## 1. Che cos'è

Gestionali interni di Spazio Ireos (cooperativa sociale) riuniti sotto **un unico link**, senza fonderli: ogni app resta un file
unico pubblicato su GitHub Pages (organizzazione `spazioireos`) e si parla con le altre leggendo i loro dati.
Uso amministrativo di Christian; Fogli ore è usata anche dagli operatori esterni.

**Link unico:** https://spazioireos.github.io/rendicontazione-usoint/integrata/

---

## 2. Le applicazioni

| App | Repository | Versione attuale | Tecnologia | Dati | Accesso |
|---|---|---|---|---|---|
| **Pagina integrata** | `rendicontazione-usoint` (cartella `integrata/`) | rev 23 · 26dic26 (registro delle modifiche, anche di Collaboratori) | HTML + JS | nessuno proprio | nessuno |
| **Anagrafiche** (fonte unica delle persone) | `anagrafiche` | rev 17 · 25dic26 | JS vanilla (`testa.html` + `corpo.js`, `bash build.sh`) | Firebase `spazio-ireos-foglio-ore`, `anagrafiche` (+ `registro`) | solo amministratore |
| **Dipendenti** (Report Ore mensile) | `ore-mensili-dipendenti` | ver255 · 27dic26 | React + Babel nel browser | Firebase, documento `report-ore-mensile/{uid}` (campi al PRIMO livello) | solo amministratore |
| **Collaboratori** (Operatori occasionali) | `ore-e-importi-collaboratori` | rev 46 · 26dic26 | JS vanilla ES5 | **browser** (`spazioireos_opoc*`) + backup su Google Drive | PIN locale; login amministratore Firebase in sola lettura |
| **Titolari P.IVA** | `titolari-p.iva` | rev 14 · 25dic26 | JS vanilla ES5 (build) | Firebase, `incarichiPiva`, `allegatiPiva` (+ `parti`, `registro`) | solo amministratore |
| **Fogli ore** (gli esterni compilano) | `spazioireos-foglio-ore` | rev 50 · 27dic26 | JS con template string | Firebase, `users`, `timesheets`, `lightsheets`, `svccaps`, `caps`, `locks`, `residui` | registrazione aperta, ruoli admin/worker/editor/viewer/disabled |
| **Rendicontazione progetti (USOINT)** | `rendicontazione-usoint` | ver193 · 27dic26 sul ramo di lavoro (su `main` la ver192) | React minificato + Babel | Firebase `rendicontazione-usoint`, `users/{uid}/kv/*` | e-mail e password |

⚠️ I nomi dei repository non corrispondono in modo intuitivo al contenuto. Ogni versione è visibile nella targhetta dell'app.

---

## 3. Come si parlano

| Da → a | Cosa passa | Come |
|---|---|---|
| Anagrafiche → Dipendenti, Collaboratori | i 13 dati anagrafici (caselle grigie nelle app) | lettura; legami `legami.dip`, `legami.col` / `op.anaId` |
| Anagrafiche → Titolari | le persone con la spunta «Titolare P.IVA» | lettura |
| Titolari → Anagrafiche | gli incarichi della persona nel riquadro «Contratti» (dalla rev 15) | lettura |
| Anagrafiche → USOINT | codice operatore (omonimi distinti) | lettura con l'accesso «dip» |
| Fogli ore → Anagrafiche | gli account (`users`) per collegare la persona al suo account, `legami.fo` (dalla rev 16) | lettura |
| Anagrafiche → Collaboratori | `legami.fo`: il «TS» dall'account collegato (dalla rev 44) | lettura |
| Anagrafiche → Dipendenti | `legami.fo`: avviso se non coincide con `dp.foUid` (dalla ver253) | lettura |
| Fogli ore → Dipendenti | confronto delle ore del mese, chiusura e risposta sul completamento | lettura; account agganciato `dp.foUid` |
| Fogli ore → Collaboratori | ore suggerite «TS» | lettura, **per nome** (omonimi segnalati) |
| Dipendenti → USOINT | ore lavorate; per i mensilizzati da ottobre 2026 le **ore pagate a cedolino** (`cedOre`) | lettura; si salvano solo col 💾 |
| Dipendenti → Fogli ore | residui del massimale (`residui`) | scrittura automatica a ogni 💾 di Dipendenti |
| Collaboratori → Dipendenti, Anagrafiche, USOINT | nomi dei servizi, contratti, nomi | lettura dallo **stesso browser** |

Non esiste un server: le app sono pagine statiche che leggono Firebase direttamente.

---

## 4. Regole di lavoro (sempre valide)

- Le modifiche le fa **solo Claude Code**, sui repository; mai caricare file a mano su GitHub.
- Si lavora sul ramo `claude/integrated-app-feasibility-8d1wg0`; su `main` (= online) **solo su ordine esplicito** di Christian.
- Prima **anteprima** (immagine), poi **nulla osta** («Nu\*»), poi costruzione e collaudo; mai consegnare una versione non verificata.
- A ogni versione: numero di revisione, `CLAUDE.md` e `master.md` aggiornati nello stesso salvataggio; copia della versione online nel Drive.
- Collaudi automatici nella cartella `collaudo/` di ogni repository, **solo con dati inventati**; i dati veri solo nella cartella privata del Drive.
- Le **regole Firebase** le pubblica solo Christian, in console.
- La verifica con **Firebase vero** e con i **modelli Word** di Christian resta obbligatoria prima di considerare concluso un lavoro.
- Risposte in italiano, senza narrare i passaggi.

## 5. Regole di progetto (dal §10 dei CLAUDE.md)

- **Sicurezza dei dati prima di tutto:** salvataggio **manuale** (eccezione dichiarata: Fogli ore salva da sola), conferma visibile, errore
  evidente se fallisce; backup e ripristino con numero di schema e controllo del file prima di sovrascrivere; conferma su ogni eliminazione.
- **Nessun dato personale** nei file pubblici.
- **Grafica:** caselle da compilare giallino con bordo ambra, celle automatiche grigie; spazi compatti senza abbassare caselle e pulsanti;
  nessuna scritta sotto 12,5 px fuori dalle griglie dense; 💾 Salva rosso vivo con scritta gialla in alto a destra (grigiolino se non
  utilizzabile); Annulla morello con scritta gialla; Excel verde RAL 6037, Word blu RAL 5005, cancellare rosso #960018, altri pulsanti
  tortora con scritta morello e icona.
- **Le diciture non si toccano** senza l'approvazione di Christian; quelle nuove scritte da Claude vanno dichiarate.
- **Report Excel** nello standard A4 (§10.9): una pagina in larghezza, intestazioni ripetute, date gg/mm/aa, importi in € a due decimali.
- **File prodotti:** «[descrizione] - ggmmmaa - verN - HH.MM.ext», autore «Christian».

---

## 6. Decisioni da rispettare

**Vincolanti**
- La pagina integrata apre le app vere e resta nel repository `rendicontazione-usoint`.
- **Login unico: rinviato** (richiederebbe di spostare i dati).
- Nessun nuovo uso del cloud senza l'approvazione di Christian.
- USOINT: per i mensilizzati da ottobre 2026 valgono le **ore pagate a cedolino** («non cambiarla», 25/11/2026).
- Le ore non si spostano mai da un giorno all'altro (report paghe).
- Omonimi: si **avvisa**, non si sommano le ore.
- Massimali: per servizio in Fogli ore per gli esterni; complessivi in Dipendenti per i dipendenti.
- Il Costo orario di Dipendenti non si tocca senza richiesta esplicita.
- Il 4 ottobre è festivo solo dal 2026.
- Controllo mensile cedolini ↔ report paghe: lo fa Claude col comando «V bp\*», senza caselle di rettifica nell'app.

**Respinte o chiuse (non riproporre)**
- Riorganizzazione grafica del Tabellone di Dipendenti.
- Casella di rettifica delle ore pagate a cedolino.
- Banca ore.
- Avvisi o correzioni del costo orario sui periodi brevi.
- Monte ferie pregresso per persona.
- Colori delle persone negli Excel e nei PDF.
- Cifratura del PIN di Collaboratori.
- Traduzione dei messaggi tecnici inglesi dell'amministratore.
- Togliere la scrittura del mese vuoto in Fogli ore.
- Maggiorazione delle supplementari prima di ottobre 2026.
- Ore dei collaboratori portate in USOINT, abbinate col codice operatore (24/12/2026: «non lo voglio»).
- Frase più lunga sulle ferie «solo per arrivare alle ore del contratto» nella chiusura del mese di Fogli ore (24/12/2026: «Lascia come prima»).

**Proposte l'11/12/2026 e non scelte** (né approvate né respinte)
- Riportare le ore di Fogli ore in Collaboratori.
- Riempire il Tabellone dal foglio ore.
- Confronto automatico con cedolini e LUL.
- Fatture XML.
- Documenti da allegare.
- Costo vero dal LUL.
- Abbinamento dei pagamenti.

---

## 7. Dove stanno le cose

| Cosa | Dove |
|---|---|
| Codice e istruzioni | i sette repository qui sopra; `CLAUDE.md` in ciascuno |
| Storia completa del sistema | `master.md` (questo repository) |
| Regole Firebase del progetto degli esterni e loro prove | `spazioireos-foglio-ore/regole-firestore/` |
| Dati veri (backup, cedolini, LUL) | **solo** nella cartella privata di Google Drive «Dati collaudo Spazio Ireos» |
| Copie delle app online | Drive, sottocartella «Copie delle app»; dal 25/12/2026 nel Drive di christianmnop@gmail.com (cartella nuova con lo stesso nome; la vecchia, coi backup veri, resta in spazioireos e Claude non la vede) |
| Backup di Collaboratori e della pagina integrata | Drive, cartella «Gestionale Spazio Ireos» |
| Audit e progetto di evoluzione (23/12/2026) | Drive, «Dati collaudo Spazio Ireos», file «Audit e progetto evoluzione gestionale - 23dic26 - ver1 - 08.55.md» |

---

## 8. Dove siamo e cosa viene dopo

Il 23/12/2026 è stato fatto l'audit generale con il progetto di evoluzione (contabilità, prima nota e fattura elettronica **escluse**
per scelta di Christian). Christian ha approvato l'avvio della **Fase 0**:
1. documentazione aggiornata (questo riepilogo);
2. regole di sicurezza: versionare e provare quelle di USOINT, controllare l'e-mail verificata dell'amministratore; — **23/12/2026**: regole di USOINT copiate in `regole-firestore/` di questo repository (sicure per i dati: ogni account vede solo i suoi); mail di spazioireos@gmail.com confermata da Christian; **pubblicate da Christian il 23/12/2026** («ok legge»), dopo la prova sull'emulatore, le `regole-23dic26.rules` di Fogli ore (l'amministrazione chiede anche la mail confermata e il codice dell'account);
3. libreria comune alle app; — **23/12/2026**: `comune/v1/gestionale.js` in questo repository (vedi `comune/LEGGIMI.md`): solo cose nuove (confronto dei nomi unico, raccolta degli errori nel browser, collegamenti `#persona=…`), nessuna funzione esistente spostata; prima app che la usa: Anagrafiche rev 14 (su `main` dal 23/12/2026, provata da Christian col Firebase vero: «Fatto»);
4. backup completo anche dei dati Firebase, compreso il modello Word di Titolari; — **23/12/2026**: pagina integrata rev 18 («📦 Backup di tutto il gestionale»);
5. elenco dei backup presenti nel Drive. — **23/12/2026**: pagina integrata rev 18 («🗂️ Backup già nel Drive»).

✅ **Fase 0 completata il 23/12/2026.**

**Fase 1** (Christian, 23/12/2026: «Sì, avvia la Fase 1 con l'anteprima»): P10 elenco degli errori → pagina integrata rev 19 («🩺 Errori», su `main` dal 23/12/2026: «Porta»); libreria comune in Titolari P.IVA rev 13 e Collaboratori rev 42, pagina integrata rev 20 che le conta (tutte e tre su `main` dal 23/12/2026: «Main»); libreria comune in Dipendenti ver252 e USOINT ver191, pagina integrata rev 21 (tutte e tre su `main` dal 24/12/2026: «Main per tutte e tre»; ora tutte le app raccolgono gli errori).

Anagrafiche rev 15 con gli incarichi P.IVA nel riquadro «Contratti» (su `main` dal 24/12/2026: «porta»). Anagrafiche rev 16 col collegamento all'account di Fogli ore (su `main` dal 24/12/2026: «Main»). Collaboratori rev 44 che prende il «TS» dall'account collegato (su `main` dal 24/12/2026: «Nu\*»). Dipendenti ver253 che avvisa se l'aggancio a Fogli ore non coincide con Anagrafiche (su `main` dal 24/12/2026: «Nu\*»). ✅ **Fase 1 completata il 24/12/2026.**

**Fase 2 — registro delle modifiche** (Christian, 25/12/2026: «Si. Si. Browser. Per intero. Si»: collection `registro` e `users/<uid>/registro` solo aggiunta; la chiusura del mese del lavoratore di Fogli ore entra nel registro; il registro di Collaboratori resta nel browser; valori per intero; righe tenute per sempre). Passo **2a su `main` dal 25/12/2026 («Nu\*»)**: libreria comune v2 (`GSI.registro`), regole `regole-25dic26.rules` (Fogli ore) e `regole-usoint-25dic26.rules` (USOINT) pubblicate da Christian il 26/12/2026, Anagrafiche rev 17 e Titolari P.IVA rev 14 che scrivono il registro, pagina integrata rev 22 col visore «📜 Registro» (sola lettura, filtri, Excel A4). Passo **2b su `main` dal 26/12/2026 («nu\*»)**: Dipendenti ver254 e USOINT ver192 scrivono il registro; in più (Christian: «crea tu e al più io modifico») Dipendenti ver254 e Collaboratori rev 45 creano da sole le schede delle persone di Anagrafiche. Passo **2c su `main` dal 26/12/2026** («Prepara il passo 2c», poi «Nu\*»): Fogli ore rev 49 scrive nel registro la chiusura del mese del lavoratore e le azioni dell'amministratore; Collaboratori rev 46 tiene il suo registro nel browser (e nel backup); pagina integrata rev 23 lo mostra nel «📜». Collaudo integrato del 27/12/2026 e due correzioni (su `main` dal 27/12/2026: «Nu\*»): libreria comune **v3** (riprova delle righe in attesa senza doppioni; le altre app passeranno alla v3 una alla volta) e Dipendenti ver255 (un secondo clic sul 💾 durante il salvataggio non fa niente). Collaboratori rev 43 con il riquadro unico degli avvisi in copertina (24/12/2026, su `main` dal 24/12/2026). Poi, se approvate: resto della Fase 1 (legame
persona ↔ account di Fogli ore; le ore dei collaboratori in USOINT sono tolte: «non lo voglio», 24/12/2026), Fase 2 (registro delle modifiche), Fase 3 (centro di controllo: scadenziario,
ricerca, controlli incrociati), Fase 4 (archivio documentale e fascicolo), Fase 5 (cruscotto e previsioni).

**Decisioni aperte di Christian:** dove tenere i documenti (Firebase, Drive o misto); Collaboratori nel browser o su Firebase; se i
titolari P.IVA compilano Fogli ore; dove mettere il centro di controllo; se le scadenze di F24 e CU rientrano nello scadenziario.

---

## 9. Prompt di ripartenza (per una chat nuova)

> Gestionale integrato Spazio Ireos, organizzazione GitHub `spazioireos`, tutto su GitHub Pages. App: pagina integrata (rev 21),
> Anagrafiche (rev 14), Dipendenti (ver252), Collaboratori (rev 42), Titolari P.IVA (rev 13), Fogli ore (rev 48), USOINT (ver191).
> Leggi prima `riepilogo.md` e `master.md` nel repository `rendicontazione-usoint`, poi il `CLAUDE.md` dell'app su cui lavori.
> Rispetta le regole e le decisioni dei §4-6 di `riepilogo.md`: non riproporre ciò che è respinto, non duplicare ciò che esiste.
> La Fase 0 del progetto di evoluzione è finita (§8); la Fase 1 è in corso (approvata da Christian il 23/12/2026). Libreria comune: `comune/v1/gestionale.js` (non si modifica, le novità vanno in `v2`). Nulla osta di Christian prima di costruire; `main` solo su suo ordine.
