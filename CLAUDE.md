# Istruzioni per Claude — app "USOINT — Rendicontazione uso interno"

Rendicontazione **interna dei progetti**: budget preventivo (personale + beni/servizi),
cofinanziamento, ore rendicontate per anno/mese e per progetto, avanzi e residui, fatture.
USOINT sta per **"uso interno"**.

- **Unico file**: `index.html` (~236 KB), **React MINIFICATO + Babel standalone**: quasi tutta
  la logica è su **una sola riga** (la 187 circa). Modifiche chirurgiche, con ancore esatte.
- 🧩 **In questo repo c'è anche la LIBRERIA COMUNE del gestionale** (23/12/2026, Fase 0, F1): `comune/v1/gestionale.js`, caricata dalle app con `https://spazioireos.github.io/rendicontazione-usoint/comune/v1/gestionale.js`. ⚠️ **Una versione pubblicata su `main` non si modifica più**: le correzioni vanno in `comune/v2/`. Regole e contenuto in `comune/LEGGIMI.md`; prova `collaudo/comune-v1.cjs` (25/0). USOINT stesso non la usa ancora. **v3 (27/12/2026, su `main` dal 27/12/2026 insieme a Dipendenti ver255: «Nu\*»)**: `comune/v3/gestionale.js` = v2 con la riprova che non manda due volte la stessa riga in attesa (collaudo del 27/12, B14-C7); prova `collaudo/comune-v3.cjs` 17/0; la usano Dipendenti ver255, Fogli ore rev 50, USOINT ver193, Collaboratori rev 47, Anagrafiche rev 18 e Titolari P.IVA rev 15 (tutte le app).
- **In questo repo c'è anche la PAGINA INTEGRATA**: `integrata/index.html`, il link unico
  `https://spazioireos.github.io/rendicontazione-usoint/integrata/` con i quattro pulsanti
  (Collaboratori, Dipendenti, Rendicontazione progetti, Fogli ore). **Apre i LINK LIVE**, non
  copie: ha un suo numero di revisione (attuale `rev 23 · 26dic26`, su `main` dal 26/12/2026 insieme a Fogli ore rev 49 e Collaboratori rev 46 («Nu\*»); prima `rev 22 · 25dic26`, su `main` dal 25/12/2026 insieme ad Anagrafiche rev 17, Titolari P.IVA rev 14 e alla libreria comune v2 («Nu\*»); prima `rev 21 · 24dic26`, su `main` dal 24/12/2026 insieme a Dipendenti ver252 e USOINT ver191 («Main per tutte e tre»); prima `rev 20 · 23dic26`, su `main` dal 23/12/2026 insieme a Titolari P.IVA rev 13 e Collaboratori rev 42 («Main»); prima `rev 19 · 23dic26`, su `main` dal 23/12/2026 («Porta»); prima `rev 18 · 23dic26`, su `main` dal 23/12/2026 («Nu\*»); prima `rev 17 · 20dic26`, su `main` dal 20/12/2026 («Nu\*» sull'anteprima); prima `rev 16 · 20dic26`, su `main` dal 20/12/2026 («Nu\*» sull'anteprima); prima `rev 15 · 20dic26`, su `main` dal 20/12/2026 («Procedi» dopo l'anteprima); prima `rev 14 · 19dic26`, su `main` dal 19/12/2026, «Nu\*» sull'anteprima; prima `rev 13 · 14dic26`, su `main` dal 14/12/2026, «Porta la pagina integrata rev 13 su main»; prima `rev 12 · 14dic26`, su `main` dal 14/12/2026, «Passa su main»; prima la `rev 11 · 11dic26` dall'11/12/2026, «Nu\*»; prima la `rev 10 · 04dic26`, dal 04/12/2026, «Nu\* main») nella barra.
  📜 **rev 23 (26/12/2026, Fase 2, passo 2c; Christian: «Prepara il passo 2c»)**: il «📜 Registro delle modifiche» legge anche il registro di **Collaboratori**, che sta in
  questo browser (Collaboratori rev 46, chiave `spazioireos_opoc_registro`; `rgLocTutte`, `rgLocali`): senza l'accesso dell'amministratore, sotto il riquadro della
  password, «Intanto qui sotto c'è il registro di Collaboratori, che sta in questo browser e si legge senza accesso.» con le sue righe (filtri ed Excel come sempre;
  riga d'informazione «solo Collaboratori (registro di questo browser)»); con l'accesso si mescolano alle righe del cloud («· Collaboratori di questo browser: N righe»).
  Il file di Collaboratori del «📦 Backup» porta anche il registro (campo `registro`, come `pacchetto()` della rev 46). `BK_REV` rev23. ⚠️ Diciture nuove, scritte da Claude:
  le due frasi. **Provato**: `collaudo/int-rev23.cjs` **13/0** (confronto con la rev 22 in `/int22/`).
  📜 **rev 22 (25/12/2026, Fase 2, P1; Christian: «Si. Si. Browser. Per intero. Si»)**: pulsante **📜** (sul computer solo il simbolo, sul telefono «📜 Registro») che apre
  **«📜 Registro delle modifiche»** in **sola lettura**: righe della collection `registro` del progetto degli esterni (serve l'accesso dell'amministratore, lo stesso del «📦 Backup»;
  se manca, password nel riquadro) e, se Rendicontazione progetti è collegata, di `users/<uid>/registro`. Filtri Dal / Al (di serie gli ultimi 30 giorni, «🔄 Carica» rilegge),
  App, Azione, «Persona o oggetto» (anche nei valori); tabella Quando · App (pastiglia colorata e revisione) · Chi · Che cosa · Azione · Cambiamenti (prima barrato su rosso
  tenue → dopo su verde; tre per riga e «▾ altri N cambiamenti»); al più 2000 righe lette, 500 a video; avviso se nel browser ci sono righe non ancora scritte; «📊 Scarica
  Excel» A4 (ExcelJS solo al clic, modulo `xa4` di Collaboratori; una riga per campo; «Registro delle modifiche - ggmmmaa - rev22 - HH.MM.xlsx»). Funzioni `rgApri`, `rgCarica`,
  `rgDisegna`, `rgExcel`, `rgAccedi`, classi `rg-*`. Barra: la targhetta passa **sotto il titolo** e i pulsanti piccoli stanno in due righe (📦 Backup sopra, 📜 e 🩺 sotto;
  classe `tit-col`, griglia in `.rev-az`), così la fila dei sei pulsanti non scorre a 1280 · 1300 · 1380 · 1440 · 1700 · 1920px (barra 62px come prima; prima scorreva anche fra 1301
  e 1439px); sul telefono la barra è 25px più alta (targhetta sotto il titolo). I backup si leggono ora solo col riquadro del backup aperto (`bkAperto`). `BK_REV` rev22.
  ⚠️ Diciture nuove, scritte da Claude: titolo, riga di spiegazione, etichette dei filtri, testi e avvisi del riquadro. Regole `regole-25dic26.rules` ✅ pubblicate da Christian in console il 26/12/2026 («pubblicate»; testo non riletto da Claude).
  **Provato**: `collaudo/int-rev22.cjs` **30/0** (confronto con la rev 21 in `/int21/`; finta Firebase). Batteria: `int-a01` 22 · `rev11` 17 · `rev14` 12 · `rev15` 19 · `rev16` 17 ·
  `rev17` 10 · `rev18` 37 · `rev19` 20 · `rev20` 11 · `ic-01-b5` 12 (attese aggiornate, non aggirate: `int-rev11` I02 «📦 Backup» a destra della targhetta, `int-rev14` 📜 escluso).
  🩺 **rev 21 (24/12/2026, Fase 1; Christian: «Prosegui con la Fase 1»)**: nella finestra «🩺 Errori» anche **Dipendenti** e **Rendicontazione progetti** passano da «non raccoglie
  ancora gli errori» al conteggio vero (`ER_APP` tutte `'r'` salvo Fogli ore `'f'`), perché Dipendenti ver252 e USOINT ver191 scrivono nel registro comune. `BK_REV` rev21.
  Su `main` dal 24/12/2026 con Dipendenti ver252 e USOINT ver191. **Provato**: `collaudo/int-rev21.cjs` **24/0** (I01-I06, confronto con la rev 20 in `/int20/`).
  🩺 **rev 20 (23/12/2026, Fase 1; Christian: «Porta e poi vai avanti»)**: nella finestra «🩺 Errori» le righe di **Collaboratori** e **Titolari P.IVA** passano da «non raccoglie ancora gli errori» al conteggio vero (`ER_APP`: `'r'`), perché Collaboratori rev 42 e Titolari P.IVA rev 13 scrivono nel registro comune (libreria v1). Restano «non raccoglie ancora» Dipendenti e Rendicontazione progetti. `BK_REV` rev20. ⚠️ Va su `main` insieme a Collaboratori rev 42 e Titolari P.IVA rev 13 (prima mentirebbe dicendo «nessun errore»). **Provato**: `collaudo/int-rev20.cjs` **11/0** (confronto con la rev 19 in `/int19/`; errore nato in Collaboratori dentro il riquadro che fa salire il pallino; 390px). Attese aggiornate, non aggirate: `int-rev19` N04 e N07 (Collaboratori e Titolari non più «non raccoglie»; revisione 19 o successiva), `int-rev11`, `int-rev14`, `int-rev15`, `int-rev16`, `int-rev17` (la revisione può essere 20 o successiva). Batteria a zero falliti: `int-a01` 22 · `rev11` 17 · `rev14` 12 · `rev15` 19 · `rev16` 17 · `rev17` 10 · `rev18` 37 · `rev19` 20 · `ic-01-b5` 12.
  🩺 **rev 19 (23/12/2026, Fase 1, P10; Christian: «Sì, avvia la Fase 1 con l'anteprima», «Nu\*» sull'anteprima)**: accanto a «📦 Backup» il pulsante **🩺** (sul computer solo il simbolo, così la barra resta larga come prima: 62px a 1280, 1440 e 1700 e i sei pulsanti senza scorrimento; sul telefono «🩺 Errori»), con un pallino rosso sull'angolo col numero degli errori degli ultimi 7 giorni (`erBadge`, aggiornato anche dall'evento `storage` quando un'app nel riquadro scrive un errore). Apre **«🩺 Errori raccolti in questo browser»** (`erApri`, `erDisegna`): una riga per app («✔ nessun errore», «N errori · l'ultimo il …», «non raccoglie ancora gli errori») e gli ultimi 30 errori (quando, app · revisione, che cosa, messaggio). Legge in **sola lettura** il registro comune `spazioireos_errori` (libreria comune v1: oggi lo scrive Anagrafiche) e quello di Fogli ore `fo_errlog` (solo ora e «mese chiuso o bloccato» / «non arrivato al database»; l'identificativo del foglio non si mostra). «📋 Copia per Claude» copia l'elenco (se il browser non lascia, lo mostra da copiare a mano); «🗑️ Svuota l'elenco» chiede conferma e toglie solo `spazioireos_errori` (il registro di Fogli ore resta all'app); «↩️ Chiudi», Esc. Niente cloud, nessun dato delle persone. `BK_REV` rev19. ⚠️ Diciture nuove, scritte da Claude e approvate con l'anteprima. **Provato**: `collaudo/int-rev19.cjs` **20/0** (confronto con la rev 18 in `/int18/`; errore scritto da Anagrafiche dentro la pagina che fa salire il pallino; 390px). Attese aggiornate, non aggirate: `int-rev14` (pulsante 🩺 e riquadro esclusi dal confronto), `int-rev15` e `int-rev18` (riquadro del backup cercato per id, revisione 18 o successiva). Batteria a zero falliti: `int-a01` 22 · `int-rev11` 17 · `rev14` 12 · `rev15` 19 · `rev16` 17 · `rev17` 10 · `rev18` 37 · `ic-01-b5` 12. ⚠️ Non provato su un browser vero.
  📦 **rev 18 (23/12/2026, Fase 0 del progetto di evoluzione, «Nu\*» sull'anteprima; su `main` dal 23/12/2026: «Nu\*»)**: il riquadro «📦 Backup» diventa **«📦 Backup di tutto il gestionale»**, in tre parti. **💻 Dati salvati in questo browser**: Collaboratori, come prima. **☁️ Dati salvati nel cloud (Firebase)**, letti in **sola lettura** (SDK Firebase 10.12.2 compat nella testata, `bkFbInit`, `bkLeggiProg`, `bkColl`, `bkPiano`): progetto `spazio-ireos-foglio-ore` con l'app predefinita (stessa sessione del browser delle app; serve l'amministratore, altrimenti «🔑 Collega» con mail e password) e progetto `rendicontazione-usoint` con l'app `usointegr` (accesso suo, poi ricordato dal browser). Un file per app **nel formato del pulsante di backup dell'app**, così si rimette col suo «Ripristina»/«Importa»: Fogli ore (sei collection, `__schema` 1, date in {seconds,nanoseconds}), Dipendenti (documento `report-ore-mensile/<uid>` con i modelli del cloud e del browser, vince il browser), Anagrafiche (`__app` «Foglio anagrafiche»), Titolari P.IVA (incarichi, **modello Word dal browser** — prima fuori da ogni backup — e, se si risponde sì, i documenti firmati interi), Rendicontazione progetti (chiavi `usoint*` da `users/<uid>/kv`). Senza collegamento Dipendenti e Rendicontazione restano la copia del browser e Titolari il solo modello (`incarichi:[]`: il ripristino di Titolari non cancella niente). Lettura negata o caduta: la riga lo dice e non offre il file. **🗂️ Backup già nel Drive**: data dell'ultimo «☁️ Backup nel Drive» riuscito da questo browser (`spazioireos_integrato_ultimodrive`, fuori dai dati) con avviso rosso oltre 7 giorni, e «🔄 Guarda nel Drive» che elenca la cartella «Gestionale Spazio Ireos». «⬇️ Scarica tutti» e «☁️ Backup nel Drive» prendono anche i file del cloud (una sola domanda sui documenti firmati). Nessuna scrittura nelle app né nei database, nessun `signOut`. `BK_REV` rev18. ⚠️ Diciture nuove, scritte da Claude e approvate con l'anteprima. **Provato**: `collaudo/int-rev18.cjs` **37/0** (finta Firebase e finto Drive; i file passano i controlli delle app: `foBackupControlla` di Fogli ore, `controllaBackup` di Anagrafiche e Titolari); attese aggiornate, non aggirate, in `int-rev11`, `int-rev14`, `int-rev15` (righe e pulsanti nuovi, ordine dei file), `int-rev17` (targhetta 17 o successiva). ⚠️ Non provato con Firebase vero né con Google vero.
  🪪 **Stessa rev 17 (20/12/2026, Christian: «Anagrafiche all'inizio»)**: il pulsante «🪪 Anagrafiche» passa **primo**; ordine: **Anagrafiche · Dipendenti · Collaboratori · Titolari P.IVA · Fogli ore (TS) · Rendicontazione progetti**. Solo l'ordine: scritte, sezioni, larghezze (barra 62px a 1280) e sezione d'avvio (Dipendenti) invariate. **Provato**: `int-rev17` N06-N07 (10/0), `int-rev16` P01 accetta Anagrafiche in testa (17/0), `int-a01` 22/0, `int-rev11` 17/0, `int-rev14` 12/0, `int-rev15` 19/0, `ic-01-b5` 12/0.
  🏁 **rev 17 (20/12/2026, Christian: «Dipendenti sia la sezione che si apre all'avvio»)**: all'avvio la pagina apre **sempre Dipendenti** (`apri('dipendenti')`);
  prima apriva l'ultima sezione usata (chiave `spazioireos_integrato_tab`, che si scrive ancora ma all'avvio non si legge più), di serie Collaboratori. Anche il
  ripiego per un nome di sezione sconosciuto è ora Dipendenti. Pulsanti, scritte e cosa apre ogni pulsante invariati. ⚠️ Scelta di Claude, dichiarata: «sempre»,
  anche se l'ultima volta si era su un'altra sezione. `BK_REV` rev17. **Provato**: `collaudo/int-rev17.cjs` **8/0** (confronto con la rev 16 in `/integrata16/`: là
  Collaboratori e, ricaricando, l'ultima sezione; qui Dipendenti anche dopo aver usato Fogli ore; gli altri pulsanti e il «non ricaricare» invariati; 0 errori);
  `int-a01` 22/0 (B13: ricaricando si apre Dipendenti), `int-rev11` 17/0, `int-rev14` 12/0 (I04: colori confrontati senza badare a quale pulsante è acceso),
  `int-rev15` 19/0, `int-rev16` 17/0 (P06: revisione 16 o successiva), `ic-01-b5` 12/0 (B5-01: sezione iniziale Dipendenti, poi si apre Collaboratori). Attese
  aggiornate, non aggirate.
  🔀 **rev 16 (20/12/2026, Christian: «Nell' intestazione del gestionale metti i pulsanti così ordinati: Dipendenti, Collaboratori, Titolari p.iva, Fogli ore (TS),
  Rendicontazioni progetti»; su `main` dal 20/12/2026: «Nu\*»)**: i sei pulsanti nell'ordine **Dipendenti · Collaboratori · Titolari P.IVA · Fogli ore (TS) · Rendicontazione progetti · Anagrafiche**
  (Anagrafiche, non nominata, resta in fondo: scelta di Claude). La scritta «Fogli ore» diventa **«Fogli ore (TS)»** (parole di Christian); le altre scritte,
  i titoli delle sezioni (`SEZIONI`), la sezione che si apre di serie (Collaboratori) e cosa apre ogni pulsante non cambiano. Per farci stare «(TS)» a 1280px,
  fra 1100 e 1300px le scritte dei pulsanti passano da 13,5 a **13px** (sopra il minimo di 12,5). `BK_REV` rev16. **Provato**: `collaudo/int-rev16.cjs` **17/0**
  (confronto con la rev 15 in `/integrata15/`: stessi pulsanti in altro ordine, stesse scritte salvo «(TS)», stesse sezioni; barra 62px su una riga e fila che non
  scorre a 1280, 1440 e 1700px; 390px; ogni pulsante apre la sua app; 0 errori); `int-a01` 22/0 (B06: 13px a 1280), `int-rev11` 17/0, `int-rev14` 12/0 (I02: confronto
  senza l'ordine e senza «(TS)»), `int-rev15` 19/0 (D01, D07: revisione 15 o successiva), `ic-01-b5` 12/0. Attese aggiornate, non aggirate.
  ☁️ **rev 15 (20/12/2026, Christian: «Entrambi» alla proposta dei backup settimanali nel Drive)**: nel riquadro «📦 Backup» il pulsante **«☁️ Backup nel Drive»**
  (`bkDrive`, `bkToken`, `bkCartella`, `bkCarica`; Google Identity `gsi/client` nella testata): accesso Google col permesso `drive.file` e lo **stesso client di
  Collaboratori** (`BK_DRIVE_CLIENT`), quindi vede e usa la cartella **«Gestionale Spazio Ireos»** creata dal backup su Drive di Collaboratori (se non c'è la crea).
  Carica **un file nuovo per app** (gli stessi di «Scarica tutti», stesso nome «Backup di tutto - ‹app› - ggmmmaa - rev15 - HH.MM.json»), **mai sovrascrive**;
  dopo ogni file controlla che la dimensione nel Drive sia quella giusta. Esito sotto le righe (`#bk-esito`): «✅ Caricati nel Drive …» oppure «⚠️ NON caricati: …»
  col motivo (risposta del Drive, file arrivato a metà, sessione scaduta, Google non caricato). Il pulsante compare solo se nel browser ci sono dati; un solo
  accesso per sessione; doppio clic = un solo giro; nelle app non si scrive niente. In più, l'**attività pianificata del lunedì alle 8.44** («Controllo backup
  settimanali nel Drive», sessione nuova con notifica sul telefono) guarda nel Drive se ci sono i backup della settimana. ⚠️ Diciture nuove, scritte da Claude:
  il pulsante, la riga di spiegazione, gli esiti. ⚠️ Non provato con Google vero (finto Drive al banco). **Provato**: `collaudo/int-rev15.cjs` **19/0** (confronto con
  la rev 14 in `/integrata14/`); `int-a01-integrata` 22/0, `int-rev11` 17/0, `int-rev14` 12/0 (I01, I02, I07: il pulsante nuovo e la revisione nel nome del file;
  attese aggiornate, non aggirate), `ic-01-b5` 12/0.
  🎨 **rev 14 (19/12/2026, Christian: colori dei pulsanti uguali in tutte le app e icone sui pulsanti tortora; «Nu\*» sull'anteprima)**: in fondo alla pagina lo
  stesso script delle app (ES5, `colTipo`, `colGiro`, MutationObserver, attributo `data-col`): «📦 Backup», «⬇️ Scarica», «⬇️ Scarica tutti» (file di backup, non Excel)
  e «↩️ Chiudi» tortora `#d8cdb0` con scritta morello `#5b2a6b`; i sei pulsanti delle sezioni (classe `btn`) restano come sono (barra ambra, scritte melanzana, rev 9).
  Icone nuove scelte da Claude: ⬇️ (era ⬇) e ↩️ davanti a «Chiudi». `BK_REV` rev14. Barra ancora 62px a 1280px, «📦 Backup» alto 23px come prima. **Provato**:
  `collaudo/int-rev14.cjs` **12/0** (confronto con la rev 13 in `/integrata13/`); `int-a01-integrata` 22/0, `int-rev11` 17/0, `ic-01-b5` 12/0.
  🔗 **rev 13 (14/12/2026, Christian: «Ho creato il repository titolari-piva https://github.com/spazioireos/titolari-p.iva.git» → «Correggi tu il pulsante della
  pagina integrata»)**: il repository si chiama **`titolari-p.iva`** (col punto), quindi il pulsante «🧾 Titolari P.IVA» apre ora
  `https://spazioireos.github.io/titolari-p.iva/` (era `…/titolari-piva/`, che non esiste). `BK_REV` rev13. Nient'altro cambia. Banco comune: `localizza.py`
  mappa anche `…/titolari-p.iva/` su `../tpiva/`, `prepara-comune.sh` legge il repository `titolari-p.iva`. **Provato**: `int-a01-integrata` 22/0, `int-rev11`
  17/0, `ic-01-b5` 12/0; il pulsante apre la pagina «Titolari di partita IVA» nel riquadro, 0 errori.
  🧾 **rev 12 (14/12/2026, Christian: sezione «Titolari di partita IVA», «Nu\*»)**: sesto pulsante **«🧾 Titolari P.IVA»** (apre
  `https://spazioireos.github.io/titolari-piva/`, la webapp nuova del repository `titolari-piva`, che Christian deve ancora creare); perché i sei pulsanti
  stiano su una riga, fra 1100 e 1440px carattere 14px e spazi più stretti, fino a 1300px 13,5px e titolo 15px (misurato: barra 62px e nessuno scorrimento
  a 1280, 1440 e 1700; sotto 1100 la fila scorre di lato come prima; altezze minime 48px invariate). `BK_REV` rev12 (nomi dei file del «📦 Backup»).
  ⚠️ Dicitura nuova, scritta da Claude: «Titolari P.IVA» (accorciata: «Titolari di partita IVA» non ci stava). **Provato**: `collaudo/int-a01-integrata.cjs`
  **22/0** (B04 sei pulsanti, B06 misure a 1280: attese aggiornate, non aggirate), `int-rev11` 17/0 (I04 accetta rev 11 o successive), `ic-01-b5` 12/0.
  Il banco comune serve anche `tpiva/` (`prepara-comune.sh`, `localizza.py`).
  📦 **rev 11 (11/12/2026, F2 dell'audit del 10/12, Christian: «sì per gli altri F e P»; su `main` dall'11/12/2026: «Nu\*»)**: sotto la targhetta della revisione il pulsante
  **«📦 Backup»** (classe `bk-mini`, 23px su computer per non allargare la barra: resta 62px su una riga; 40px sul telefono) apre un riquadro che scarica,
  dal localStorage di QUESTO browser (stesso sito delle app), un file per app **nello stesso formato del backup dell'app**: Collaboratori `opoc-3`
  (come `pacchetto()`: operatori, modello, listino, belfiore), Rendicontazione progetti `{__schema:1, __app:"USOINT", chiavi usoint*}`, Dipendenti
  (stato della copia locale + `modelli`, `version` 4). Si rimettono col «Ripristina»/«Importa» di quell'app. Una riga per app con quanti dati ci sono e da
  dove vengono (Rendicontazione e Dipendenti: copia di questo browser, la copia del cloud si scarica dentro l'app); «nessun dato salvato in questo browser»
  se mancano; Fogli ore e Anagrafiche: solo cloud, backup dentro l'app. «⬇ Scarica tutti» (il browser può chiedere il permesso per più file). Nomi
  «Backup di tutto - ‹app› - ggmmmaa - rev11 - HH.MM.json». Non scrive niente. ⚠️ Diciture nuove, scritte da Claude: pulsante, titolo e testi del riquadro.
  **Provato**: `collaudo/int-rev11.cjs` **17/0** (confronto con la rev 10 in `/int10/`; il file di Collaboratori è identico al backup dell'app salvo la data,
  e il suo ripristino lo accetta; USOINT lo riconosce e chiede conferma; Dipendenti lo importa davvero; 1280 e 390px); `int-a01-integrata` 22/0,
  `ic-01-b5` 12/0, `ic-01-b7` 10/0.
  🔤 **rev 10 (04/12/2026, Christian: «l'intestazione SPAZIO IREOS GESTIONALE INTEGRATO abbia i pulsanti a lato, sì da compattare tutto in una riga. usa il
  font LEELAWADEE»)**: titolo, targhetta e cinque pulsanti su **una riga** (barra 62px a 1280 e 1700, era 91); carattere `'Leelawadee UI', Leelawadee`
  (c'è solo su Windows; altrove resta Inter). Per farci stare tutto: fra 1100 e 1440px titolo 17px e pulsanti 15px, fino a 1300px titolo 16px; sotto 1100
  la fila scorre di lato dentro la barra; sul telefono il titolo resta sulla sua riga. Altezze minime dei pulsanti e telaio invariati. **Provato**:
  `collaudo/int-a01-integrata.cjs` **22/0** (B05 e B06 aggiornati alla riga unica), `ic-01-b5-integrata` 12/0.
  🟨 **rev 9 (03/12/2026, Christian: «Chiamalo solo Anagrafiche», poi «Nu\* però l'intestazione sia color ambra e scritte in viola melanzana grassetto. Le linguette stiano su una sola riga»)**:
  quinto pulsante **«🪪 Anagrafiche»** (apre `https://spazioireos.github.io/anagrafiche/`, il Foglio anagrafiche); barra **ambra** `#fbbf24` con titolo, targhetta e
  pulsanti in **viola melanzana** `#4a1942` grassetto (pulsante acceso bianco col bordo melanzana); i pulsanti stanno su **una sola riga**: sul computer
  sotto il titolo (barra 91px a 1280 e 1700), sul telefono la fila scorre di lato dentro la barra (112px a 390, prima 224) e il pulsante acceso si porta
  in vista da solo (`segna`). Misure dei caratteri, altezze minime dei pulsanti, telaio senza altezze fisse e comportamento delle sezioni identici.
  ⚠️ Dicitura «Anagrafiche» di Christian. **Provato**: `collaudo/int-a01-integrata.cjs` **22/0** (B04, B05, B11-B13 aggiornati al quinto pulsante; nuovi B05b e la
  riga unica in B14), `ic-01-b5-integrata` 12/0. Il banco comune serve anche `anag/` (`prepara-comune.sh`, `localizza.py`).
  Prima: `rev 8 · 21nov26` (su `main` dal 21/11/2026: «Main»).
  🔤 **rev 8 (21/11/2026, Christian: «5 sistema»)**: la targhetta passa da 12 a **12,5px** (§10.6). Nient'altro.
  🔄 **L'app arriva sempre fresca** (rev 5, 05/11/2026, scelta **A** di Christian dopo che aveva
  visto la ver90 quando su Pages c'era già la ver92). L'indirizzo dentro l'`iframe` era **sempre
  identico**, quindi il browser serviva la **copia in memoria**: si vedevano versioni vecchie per
  ore, e un semplice ricaricamento della pagina integrata non bastava. Ora `fresco(url)` aggiunge
  **`?v=<orario>`**, diverso a ogni apertura.
  - ⚠️ **L'indirizzo di base non cambia**, quindi accesso Firebase, PIN e `localStorage` delle app
    **restano dove sono**: il parametro non cambia l'origine.
  - ⚠️ **Si riscarica solo il file dell'app** (da 212 a 480 KB): React, Babel, Firebase e le altre
    librerie hanno indirizzi fissi e restano in memoria.
  - ⚠️ L'`iframe` parte da **`about:blank`** e non più dall'indirizzo di Collaboratori: con il
    codice variabile l'app sarebbe stata scaricata **due volte** a ogni apertura (prima la copia
    vecchia dell'indirizzo fisso, poi quella fresca). **Provato: una richiesta sola.**
  - ⚠️ **Ripremere il pulsante della sezione già aperta NON ricarica niente**, com'era prima: in
    quell'app potrebbero esserci modifiche non ancora salvate con il 💾. Per riprendere l'app
    fresca si passa a un'altra sezione e si torna indietro.
  - **Scartata l'opzione B** (un pulsante «↻ Ricarica l'app» e cache normale): Christian ha scelto
    la A, «il senso della pagina integrata è non doverci pensare». Non riproporla.
  Dalla rev 4 titolo e pulsanti sono più grandi (16px, alti 48px) per la lettura comoda.
  Layout a colonna con flexbox e **nessuna altezza fissa**: la barra si adatta da sé se i
  pulsanti vanno a capo (con altezza fissa, su tablet la seconda riga di pulsanti finiva
  nascosta sotto l app).
- 🌐 **Il sito pubblico di QUESTO repository (USOINT e pagina integrata) si pubblica da `main`** (verificato il 03/12/2026 dalle esecuzioni
  «pages build and deployment»: l'ultima è da `main` il 02/12/2026, e i salvataggi del 03/12 sul ramo di lavoro non hanno fatto partire nessuna
  pubblicazione). Dal 27/11 al 02/12/2026 si pubblicava invece dal ramo di lavoro `claude/integrated-app-feasibility-8d1wg0`: la sorgente l'ha
  riportata su `main` Christian (Settings → Pages). Quindi, come nelle altre app, **sul ramo si lavora e si prova, online va solo ciò che arriva su
  `main` col suo «main»/«Nu\*»**.
- **Dati**: Firebase progetto `rendicontazione-usoint`, percorso `users/{uid}/kv/<chiave>`
  (specchio di localStorage). Chiavi: `usoint-idx`, `usoint-p-<id>`, `usoint-orelav`,
  `usoint-tariffe`, `usoint-simul`, **`usoint-codici`** (dalla ver136: codice operatore → riga).
  Accesso mail+password.
- **Numero di revisione**: costante `const VER` (riga ~67), mostrata in **tre punti** (Home,
  scheda progetto, Riepilogo operatori). **Attuale: ver193 · 27dic26 — portata su `main` il 27/12/2026 («Nu\*»)** (libreria comune v3; prima su `main` la ver192). Prima: **ver192 · 26dic26 — portata su `main` il 26/12/2026 insieme a Dipendenti ver254 e Collaboratori rev 45 («nu\*»)** (registro delle modifiche). Prima: **ver191 · 24dic26 — portata su `main` il 24/12/2026 insieme a Dipendenti ver252 e alla pagina integrata rev 21 («Main per tutte e tre»)** (libreria comune v1). Prima: **ver190 · 20dic26 — approvata da Christian e portata su `main` il 20/12/2026 («Procedi» dopo l'anteprima)** (codice operatore di Anagrafiche; prima su `main` la ver189). Prima: **ver189 · 19dic26 — portata su `main` il 19/12/2026 («Nu\* online e main»)** (icone sui pulsanti tortora; prima su `main` la ver188). Prima: **ver188 · 18dic26 — approvata da Christian e portata su `main` il 19/12/2026 («Porta, nu\*»)** (ogni «Annulla» morello con scritta gialla; prima su `main` la ver187). Prima: **ver187 · 18dic26 — approvata da Christian e portata su `main` il 18/12/2026 («ok, porta su main e passa a Dipendenti»)** (prima su `main` la ver186). Prima: **ver186 · 18dic26 — approvata da Christian e portata su `main` il 18/12/2026 insieme a ver184 e ver185 («porta su main, cioè online, USOINT ver184, ver185 e ver186 insieme»)** (prima su `main` la ver183). Prima: **ver185 · 18dic26** (su `main` con la ver186). Prima: **ver184 · 18dic26** (su `main` con la ver186). Prima: **ver183 · 17dic26 — chiesta da Christian e portata su `main` il 17/12/2026 («Ver183 subito su main»)** (prima su `main` la ver182). Prima: **ver182 · 17dic26 — approvata da Christian e portata su `main` il 17/12/2026 («Nu\*»)** (prima su `main` la ver181). Prima: **ver181 · 17dic26 — approvata da Christian e portata su `main` il 17/12/2026 («metti su main cio' che hai fatto»)** (su `main` la ver180). Prima: **ver180 · 17dic26 — approvata da Christian e portata su `main` il 17/12/2026 («Preparo la correzione di USOINT così, mettendo online»)** (prima su `main` la ver179). Prima: **ver179 · 16dic26 — approvata da Christian e portata su `main` il 16/12/2026 («Tutto su main»)** (prima su `main` la ver178). Prima: **ver178 · 13dic26 — approvata da Christian e portata su `main` il 14/12/2026 («Passa su main»)** (prima su `main` la ver177). Prima: **ver177 · 11dic26 — approvata da Christian e portata su `main` il 12/12/2026 («Nu\*»)** (prima su `main` la ver176). Prima: **ver176 · 09dic26 — approvata da Christian e portata su `main` il 09/12/2026 («Porta»)** (prima su `main` la ver175). Prima: **ver175 · 09dic26 — chiesta da Christian e portata su `main` il 09/12/2026 («Togli le due colonne e riprendi il collaudo», poi «Nu\*»)** (prima su `main` la ver174). Prima: **ver174 · 09dic26 — approvata da Christian e portata su `main` il 09/12/2026 insieme alla ver173 («Nu\* per tutto»)** (prima su `main` la ver172). Prima: **ver172 · 09dic26 — approvata da Christian e portata su `main` il 09/12/2026 («Nu\*»)** (prima su `main` la ver171). Prima: **ver171 · 09dic26 — approvata da Christian e portata su `main` il 09/12/2026 («Nu\*»)** (prima su `main` la ver170). Prima: **ver170 · 09dic26 — approvata da Christian e portata su `main` il 09/12/2026 («Nu\*»)** (prima su `main` la ver169). Prima: **ver169 · 09dic26 — approvata da Christian e portata su `main` il 09/12/2026 («Nu\* per metterla online»)** (prima su `main` la ver168). Prima: **ver168 · 09dic26 — approvata da Christian e portata su `main` il 09/12/2026 («Nu\*»)** (prima su `main` la ver167). Prima: **ver167 · 09dic26 — approvata da Christian e portata su `main` il 09/12/2026 («Nu\*»)** (prima su `main` la ver166). Prima: **ver166 · 09dic26 — approvata da Christian e portata su `main` il 09/12/2026 («Nu\*»)** (prima su `main` la ver165). Prima: **ver165 · 09dic26 — approvata da Christian e portata su `main` il 09/12/2026 («Nu\* per portarla su main»)** (prima su `main` la ver164). Prima: **ver164 · 05dic26 — approvata da Christian e portata su `main` il 05/12/2026 («Nu\*»)** (prima su `main` la ver163). Prima: **ver163 · 04dic26 — approvata da Christian e portata su `main` il 05/12/2026 («Nu\*»)** (prima su `main` la ver162). Prima: **ver162 · 28nov26 — approvata da Christian e portata su `main` il 28/11/2026 («Nu\*»)** (prima su `main` la ver161, approvata il 28/11/2026: «Nu\* per mettere la ver161 online e su main») (prima su `main` la ver160, approvata il 28/11/2026 insieme alla ver159: «Nu\* per pubblicare ver159 e ver160 sul sito e su main») (prima su `main` la ver158, approvata il 28/11/2026: «Nu\* dalla ver154 alla ver158») (prima su `main` la ver153, approvata il 27/11/2026: «Nu\*», insieme alla ver152) (prima su `main` la ver151, approvata il 27/11/2026: «Lascia ver151 online») (prima su `main` la ver150, approvata il 27/11/2026: «Sì, main») (prima su `main` la ver149, approvata il 27/11/2026: «Nu\* e main», insieme alla ver148) (prima su `main` la ver147, approvata da Christian il 23/11/2026: «main») (prima su `main` la ver146, approvata da Christian il 23/11/2026: «main per ver146»; prima su `main` la ver145, approvata da Christian il 23/11/2026: «main»; prima su `main` la ver144, approvata da Christian il 22/11/2026: «Main»; prima su `main` la ver143, approvata da Christian il 21/11/2026: «Main»; prima la ver142). `VER` finisce anche nei
  nomi dei file esportati: incrementarla, non affiancarle un secondo numero.
- **Strutture utili**: `usoint-orelav` = `{ [norm(nome)]: { [anno]: [12 numeri] } }` (ore
  lavorate, indice 0 = gennaio; `norm` = minuscolo, trim, spazi singoli).
  Ore rendicontate: `agg.data[k].years[anno][mese]` (totale) e
  `agg.data[k].prjM[titoloProgetto][anno][mese]` (per progetto), indice mese 0-based.
- **Cofinanziamento in percentuale** (da ver119, 31/10/2026): sopra la griglia del budget c'è una
  riga di scelta — *diverso per ogni voce* (com'era prima: si scrive l'importo finanziato voce per
  voce) oppure *unico per tutte le voci* con una **percentuale a carico di Spazio Ireos**. Il
  pulsante **"Applica a tutte le voci"** riscrive `cofin` di tutte le voci di `personnel` e `beni`
  come `importo × %/100` (per il personale `importo = oreT × eur`, per i beni `forf`), previa
  **conferma** che dice quante voci cambieranno. In modalità *unico*, cambiando `oreT`/`eur` di una
  voce di personale o `forf` di una voce di beni il suo `cofin` **si ricalcola da sé** (innesto
  dentro `uP`/`uB`). Nuovi campi nel progetto: **`cofinMode`** ("voce" o "pct") e **`cofinPct`**.
  Il motore di rendicontazione **non è stato toccato**: cambia solo *chi scrive* `cofin`, che
  resta un importo come prima. Funzioni: `cofR2`, `cofPctVal`, `cofAttiva`, `cofApplicaTutte`,
  `cofQuanteVoci`, `cofChiediEApplica`.
- 🔢 **ARROTONDAMENTO: usare SEMPRE `R2`, mai `Math.round(x*100)/100`** (da ver120, 03/11/2026,
  segnalato da Christian con un caso vero). Il computer non tiene i decimali in modo esatto:
  `67,5 × 22,99` vale **1551,8249999999998**, e il vecchio `Math.round(x*100)/100` — come pure
  `toFixed(2)` — lo buttava **giù** a `1551,82` invece di `1551,83`. Succede ogni volta che il
  terzo decimale è esattamente 5 (altri casi provati: 162,5×22,99 → 3.735,87 invece di 3.735,88;
  0,615 → 0,61; 2,675 → 2,67).
  **`R2(v,dec)`** (accanto a `grp`) ripulisce con `toPrecision(12)` prima di arrotondare. È stata
  messa in **84 punti** (tutti i `Math.round(...*100)/100` del file) e dentro **`grp`** e **`fP`**,
  che prima formattavano con `toFixed` sul numero sporco.
  ⚠️ **Due conseguenze da sapere**: alcuni importi ora escono **un centesimo più alti** di prima
  (è il valore giusto, ma uno stampato vecchio e uno nuovo possono differire); e sui **negativi**
  l'arrotondamento è ora **simmetrico** (−1551,825 → −1551,83; prima dava −1551,82), cioè
  arrotondamento commerciale, lo stesso dei positivi.
  Il **motore di rendicontazione non è stato toccato**: cambia solo *come si arrotonda*, non
  *cosa si calcola*. ✅ **Lo stesso difetto è stato poi corretto anche nelle altre tre app** lo
  stesso 03/11/2026: **Dipendenti ver74** (32 punti + `fmt2`/`fmt3`), **Fogli ore rev 5**
  (14 punti + `fmtDec`), **Collaboratori rev 6** (4 punti + tutte le funzioni che scrivono i
  numeri). ⚠️ Questa riga diceva «non ancora corrette»: **era rimasta indietro**, corretta con
  l'audit generale del 07/11/2026 (verificato: `R2` è definita in tutte e quattro le app e non
  resta nessun `Math.round(x*100)/100` su importi).
- 📌 **PROMEMORIA PERMANENTE (Christian, 25/11/2026: «È perfetto così e ricordamelo ogni volta»)**: ogni volta che si parla
  delle ore di USOINT, del Riepilogo operatori, dei Riepiloghi o del cedolino, **ricordare a Christian** che per i **mensilizzati
  da ottobre 2026** USOINT legge le **ore pagate a cedolino** (ordinarie + supplementari, `cedOre`), calcolate da Dipendenti a
  ogni 💾 con lo **stesso conto** dello schema del «🖨️ Report PDF A4 per le paghe» (non legge il PDF); per gli altri e per i mesi
  prima di ottobre 2026 somma le celle del Tabellone. Dalla ver203 la differenza con le ore scritte è al più qualche minuto
  (esempio di ottobre 2026: 80,49 contro 80,50). Decisione del 15/11/2026 («in usoint devono andare le ore pagate come da cedolino»),
  **confermata il 25/11/2026: non cambiarla e non riproporla.**
- **Funzioni presenti**: import automatico (SOLA LETTURA) delle ore lavorate dal database dei
  Dipendenti tramite una **seconda app Firebase** chiamata "dip"; tabella compatta della scheda
  operatore (Lavorate | una colonna per progetto | Tot. rendicontate | Avanzo).
- 🛡️ **ver193 (27/12/2026; Christian: «Nu\*» al passaggio delle app alla libreria comune v3, una alla volta, dopo Fogli ore; su `main` dal 27/12/2026: «Nu\*»)**: unica modifica, si carica la **libreria comune v3** (`…/comune/v3/gestionale.js`) al posto della v2: la riprova delle righe del registro rimaste in attesa nel browser non le manda più due volte (collaudo del 27/12, B14-C7: con la v2 due riprova insieme scrivevano 4 righe invece di 2; in USOINT succede anche con più chiavi salvate nello stesso giro, perché `usoRegScrivi` fa partire una riprova per ogni chiave). Le righe in attesa lasciate dalla ver192 (v2, senza segno «k») si mandano una volta sola. `usoRegRighe`, `usoRegScrivi`, pagina, motore, dati invariati; targhette «ver193 · 27dic26»; nessuna dicitura nuova. **Provato**: `collaudo/uso-ver193.cjs` **14/0** (banco comune 8340, confronto con la ver192 in `comune/.banco/uso192`: là 4 righe; tre cicli con 2 righe; ordine dei lavori e 💾 del lavoro con una riga ciascuno e rev ver193; registro rifiutato → in attesa → una riga sola anche con una riprova in più; riga della v2; senza libreria; testo e larghezza identici a 1280 e 390px; 0 errori). ⚠️ Attesa aggiornata, non aggirata: `uso-ver192` (blocca `gestionale-v*.js`). ⚠️ Non verificato con Firebase vero.
- 📜 **ver192 (26/12/2026, Fase 2, passo 2b; Christian: «La riga c'è, prepara il passo 2b»; su `main` dal 26/12/2026: «nu\*»)**: libreria comune **v2**. In `LS.set`, a ogni
  scrittura nel cloud (con l'accesso fatto, insieme alla scrittura di `users/<uid>/kv/<chiave>`), righe in `users/<uid>/registro` (`usoRegRighe`, `usoRegScrivi`; base del
  confronto = il valore che c'era prima della prima scrittura non ancora mandata, `usoRegVecchio`): «nuovo lavoro», «lavoro eliminato», «modifica elenco dei lavori»,
  «ordine dei lavori» (frecce della Home), «salvataggio lavoro» (campi del lavoro e voce per voce: «Personale N («NOME») — Ore tot.», «… — annualità 1 · MAR», «Beni e
  servizi N — …», «Fattura N — …»), «Tariffario costi orari», «ore lavorate», «simulazione», «codici operatore». Se non si scrive, la riga resta in attesa nel browser e
  parte alla scrittura dopo; l'avviso «⚠ Registro delle modifiche non scritto …» non copre «⚠ Errore sincronizzazione cloud» (trovato da `uso-a01-dati` S02 e corretto).
  Senza accesso al cloud (solo browser) niente registro. Senza la libreria v2 l'app salva come prima. Le righe si leggono col «📜» della pagina integrata (rev 22).
  ⚠️ Diciture nuove, scritte da Claude: azioni ed etichette del registro, l'avviso. **Provato**: `collaudo/uso-ver192.cjs` **10/0** (confronto con la ver191 in
  `/uso191/`); batteria in `collaudo/LEGGIMI.md`. ⚠️ Non verificato con Firebase vero.
- 🧩 **ver191 (24/12/2026, Fase 1, P10; Christian: «Prosegui con la Fase 1»)**: usa la **libreria comune v1** (`<script>` di
  `https://spazioireos.github.io/rendicontazione-usoint/comune/v1/gestionale.js` dopo Firebase): `GSI.errori.avvia("Rendicontazione progetti", VER)` dopo `VER` (il nome è
  quello della riga del «🩺» della pagina integrata) e `gsiErr(tipo, e)` (accanto a `LS`), chiamata in `LS.set` non riuscito, nelle scritture e cancellazioni nel cloud non
  riuscite, nella riprova delle chiavi sospese («salvataggio»), nell'import dai Dipendenti non riuscito («database»/«pagina») e in `componentDidCatch` dell'ErrorBoundary
  («pagina»: React non passa quegli errori alla finestra). Sempre con `if (window.GSI…)`: **senza libreria l'app funziona come prima**. Targhette «ver191 · 24dic26».
  Pagina, pulsanti, motore e dati invariati; nessuna dicitura nuova. **Provato**: `collaudo/int-rev21.cjs` (U01-U09, confronto con la ver190 in `comune/.banco/uso190`).
  ⚠️ Non verificato con Firebase vero.
- 🚫 **DECISIONE DI CHRISTIAN (24/12/2026)**: in Fogli ore la riga ambra «ℹ️ Ferie e permessi si assegnano solo se li hai maturati…» della chiusura del mese **resta com'è**: proposta di aggiungere «solo per arrivare alle ore del contratto … le ore in più diventerebbero straordinario» respinta («la frase non va bene. Lascia come prima»). Non riproporla.
- 🚫 **DECISIONE DI CHRISTIAN (24/12/2026: «Ore dei collaboratori portate in USOINT, abbinate col codice operatore non lo voglio»)**: il progetto 16 dell'audit
  (ore di Collaboratori lette da USOINT) è **tolto dalla Fase 1**. Le ore dei collaboratori in USOINT restano scritte a mano. Non riproporlo.
- 🔖 **ver190 (20/12/2026, Christian: «ok 3» alla proposta del collaudo integrato, poi «Sì, prepara l'anteprima»; su `main` dal 20/12/2026: «Procedi»)**:
  **codice operatore di Anagrafiche** (lo stesso della sigla di Dipendenti). Le persone di Anagrafiche (collection `anagrafiche`, progetto `spazio-ireos-foglio-ore`)
  si leggono in **sola lettura** con l'accesso «dip» già usato per le ore dei Dipendenti (`ANA_OP`, `anaOpLeggi`, `anaOpPer`, hook `useAnaOp`; al più una lettura al minuto,
  riletta dopo l'accesso nel Riepilogo), **solo in memoria** (niente localStorage, niente cloud). Nel **budget**, accanto al nome: pastiglia grigia col codice (classe
  `uso-cod-pill`) se in Anagrafiche c'è una sola persona con quel nome; **tendina gialla bordo ambra** (`uso-cod-sel`) «— scegli —» / «ROS1 · 1980» / «… (archiviata)» se
  ce ne sono due o più (archiviate comprese). Campo nuovo della riga **`cod`**: scrivendo il nome si mette da solo se la persona è una sola, altrimenti si svuota e si sceglie
  dalla tendina; si salva col 💾. **Riepilogo operatori**: un nome si **divide** per codice quando le righe con quel nome portano due o più codici diversi, oppure quando in
  Anagrafiche ci sono due o più persone con quel nome: la chiave della persona diventa `norm(nome)+"#"+codice` (`"#?"` se il codice non è scelto, etichetta «NOME · COD» /
  «NOME · codice da scegliere»), e le ore lavorate si tengono con quella chiave; riquadro giallo `uso-omon-cod` «👥 Persone con lo stesso nome, tenute distinte col codice di
  Anagrafiche: …» con «⚠ Codice da scegliere nel budget … per: …» e «⚠ Ore lavorate registrate senza codice (prima della divisione) per: …». **Import dai Dipendenti**: una
  scheda con la sigla va sulla riga che finisce con «#SIGLA» (prima due omonimi in Dipendenti erano bloccati, ver132). **Senza omonimi niente cambia**: chiave `norm(nome)`,
  stesse ore, stesso `usoint-orelav` (misurato contro la ver189). Senza Anagrafiche leggibile: niente tendine, restano le pastiglie dei codici già salvati, e due codici
  diversi salvati bastano a dividere. ⚠️ Diciture nuove, scritte da Claude: la tendina, i suggerimenti, il riquadro. ⚠️ Non provato con Firebase vero né con i dati veri di
  Anagrafiche (al banco persone inventate). **Provato**: `collaudo/uso-ver190.cjs` **27/0** (confronto con la ver189 in `/uso189/`; `uso-a01-lib.cjs` accetta `foDocs`).
- 🙂 **ver189 (19/12/2026, Christian: «Per i pulsanti tortora usa delle iconcine carine di fianco al nome, se possibile.» → «Nu\* online e main»)**: solo i pulsanti tortora
  (`data-col=alt`) fuori dalle tabelle e dalla vista dei mesi (`table`, `.uso-mesi-scroll`) prendono un'icona colorata accanto al nome, messa dallo script dei colori (funzione
  nuova `colIcona`, chiamata da `colGiro`; tabelle `ICO_G`/`ICO_T`, stesso codice di Collaboratori rev 40, Fogli ore rev 48, Dipendenti ver245): «← » → ⬅️, «+ » → ➕, ✔ → ✅,
  ✎ → ✏️, ⇢ → ➡️, ↻ → 🔄…, e Logout 🚪. Solo il testo del pulsante, una volta; colori, funzioni, larghezze invariati. ⚠️ Icone scelte da Claude. **Provato**:
  `collaudo/uso-ver189.cjs` **37/0** (confronto con la ver188 in `/uso188/`: Home, budget, vista dei mesi, Riepilogo operatori a 1280 e 390px; stessi pulsanti salvo le icone,
  stessi colori e `data-col`, cambiano solo i tortora fuori da tabelle e mesi, larghezza identica, nessuna icona doppia, 0 errori). Batteria a zero falliti: `uso-a01-base` 36 · `budget` 41 ·
  `riep` 48 · `dati` 33 · `graf` 50 · `int-a01` 22 · `uso-cess` 16 · `uso-ver139…188` (tranne `uso-ver174`, che chiede il banco `/uso173/` non più presente). ⚠️ Attese aggiornate, non
  aggirate: i pulsanti si cercano senza il simbolo davanti (o con tutte e due le forme) in 21 script; `uso-ver187`/`188` tolgono le icone prima del confronto delle scritte;
  `uso-ver167` S05b (la cornice del legame è un'ombra interna dalla ver186) e `uso-ver173` V07 («✔ Imposta subentro» tortora dalla ver187), attese invecchiate già prima.
- 🟣 **ver188 (18/12/2026, Christian: «Annulla, se presente, sia sempre morello»; su `main` dal 19/12/2026: «Porta, nu\*»)**: solo colori. Nello script dei colori
  della ver187 una regola in più (`colTipo`): un pulsante con «Annulla» nella scritta prende **`data-col=ann`**: fondo morello `#5b2a6b`, scritta gialla `#ffe600`,
  bordo 2px `#3b1846`, peso 800 (come `bAnnulla` della ver181); da non utilizzabile grigiolino. Cambiano l'«Annulla» del modulo «+ Nuovo Progetto» (era
  tortora) e «↩ Annulla» dei trasferimenti nella Riassegnazione (era tortora); gli «Annulla» già morello (modifica del cartellino, proposta dal preventivo) restano
  `keep`, esattamente come prima (la regola viene dopo il controllo «già morello»). Testi, funzioni, larghezze invariati. Contrasto giallo su morello 8,33:1.
  **Provato**: `collaudo/uso-ver188.cjs` **16/0** (confronto con la ver187 in `/uso187/`: scritte e colori di tutti gli altri pulsanti identici in Home e budget,
  «Annulla» largo come prima e che chiude senza creare niente, «↩ Annulla» che chiede ancora conferma, 390px, 0 errori).
- 🎨 **ver187 (18/12/2026, Christian: «in tutti i progetti ove ci sono report excel da caricare o scaricare il pulsante sia verde ral 6037, se vi sono word il
  pulsante sia blu ral 5005. Eventuali altri pulsanti già non segnalati, siano color tortora ral 1020 con scritta bianca o morello» → «restano come sono i pulsanti
  per i quali già ti ho chiesto specifiche modifiche, ad esempio SALVA» → «il colore del carattere nei pulsanti tortora è C. Elimina divenga rosso #960018 con
  scritta a tuo gusto» → «ok» sull'anteprima; su `main` dal 18/12/2026: «ok, porta su main e passa a Dipendenti»)**: solo colori dei pulsanti, testi e funzioni invariati. Uno `<script>` semplice
  prima di `</body>` (fuori da React) dà a ogni `<button>` l'attributo **`data-col`** (`colTipo`, `colGiro`, MutationObserver con un giro per fotogramma; si
  ricalcola solo se cambia scritta o titolo) e un foglio di stile con `!important` lo colora: **`xls`** Excel (scritta con «Excel»/«xlsx») verde RAL 6037 `#008B29`,
  scritta bianca, bordo `#00611d`; **`doc`** Word blu RAL 5005 `#154889` (in USOINT nessuno); **`del`** cancellare («Elimina», «🗑», «−» davanti, «Svuota», «Togli»,
  ✕ col titolo «Elimina…») rosso `#960018`, scritta bianca (Christian: «scritta a tuo gusto»), bordo `#5e000f`; **`alt`** tutti gli altri tortora chiaro `#d8cdb0`,
  scritta morello `#5b2a6b` grassetto, bordo `#a08f65` (scelta «C»: il RAL 1020 pieno con la scritta morello si leggeva poco); non utilizzabili grigiolini
  `#e5e7eb`/`#9ca3af`/`#cbd5e1`. **`keep`** (come prima): Salva rosso e Annulla morello (riconosciuti dal colore), «Salvato», «Carica preventivo Excel», linguette
  degli anni e BUDGET/PREVENTIVO, 🔓 LIBERO / 🔒 VINCOLO, la fila dei nomi del Riepilogo (`.uso-pulsp-b`), le frecce piccole della griglia (▲▼ fuori da
  `.uso-sposta`), ✏️, ✎ da solo, Cess./CESSAZ./FINE INCARICO/SUB., pulsanti senza scritta. Cambiano quindi anche i «✔ Conferma» (erano verdi) e le ✕ che
  chiudono (tortora). Contrasto: morello su tortora 6,7:1, bianco su #960018 9,1:1. Un attributo `data-col-tieni` su un pulsante lo lascia com'è.
  **Provato**: `collaudo/uso-ver187.cjs` **22/0** (confronto con la ver186 in `/uso186/`); batteria USOINT sulla ver187 a zero falliti (39 script, elenco in `collaudo/LEGGIMI.md`). ⚠️ Non verificato su Firebase vero.
- ⛔ **ver186 (18/12/2026; su `main` dal 18/12/2026 con ver184 e ver185: «porta su main, cioè online, USOINT ver184, ver185 e ver186 insieme»)**, tre richieste di Christian:
  1. **«IN USOINT bloccami se sforo il preventivo vincolato (vedo che c'è già un punto esclamativo presente, ma va rafforzata la cosa)»**. Nel lavoro
     **VINCOLATO**, nella vista MESI, una cella di ore (personale) o di importo (beni) che fa superare il budget dell'anno della voce **non entra**
     (`vinGuard(tipo,i,yi,mi,v)`, chiamata prima di `uPM`/`uBM`): l'app interroga il motore (`cP`/`cB`, non toccati) col valore nuovo; se l'anno della
     cella o un anno dopo diventa sforato, cerca il massimo che ci sta (al più 4 decimali) e chiede «⛔ Budget vincolato superato · Nel ‹anno› il budget
     di «NOME — voce» permette al massimo X h a ‹MES›. Hai scritto Y h. OK = scrivo X h · Annulla = la cella resta com'era»; se non resta niente, solo
     l'avviso «… non permette di aggiungere altro … La cella resta com'era». Abbassare non chiede niente; nel **libero** niente cambia. In cima al
     **budget** e al **foglio dell'anno** la fascia rossa **«⛔ Voci oltre il budget vincolato (N)»** (`bannerSforo`, classe `uso-sforo`) con una riga per
     voce e anno («• NOME — voce · 2026: +5,00 h», «• voce · 2026: + € 30,00») e «Togli le ore o gli importi in più. Da qui in avanti le celle che superano il
     budget di una voce non vengono accettate.»; il «!» del budget passa da arancio a **rosso** `#dc2626`. ⚠️ Non bloccati (dichiarato): cambiare il costo
     orario, abbassare Ore tot./annualità nel budget, la spalmatura. I dati già oltre il budget restano come sono (li segnala la fascia).
  2. **«non voglio assolutamente disallineamenti grafici»** (schermata della vista MESI con le colonne dei beni spostate rispetto al personale). Causa: le
     due tabelle stavano in **due riquadri che scorrono di lato ognuno per conto suo**. Ora scorrono **insieme** (classe `uso-mesi-scroll`, `mesiSync`);
     la colonna «Stato» (ultima) è larga 64 px in tutte e due (era 44: «✓ 71,50 disp.» e «R: € 3.649,24» uscivano dalla tabella e allungavano uno solo dei due
     scorrimenti) e va a capo invece di uscire; la tabella dei beni ha la stessa cornice di quella del personale; la cornice colorata del legame (ver167) è
     un'ombra interna (spostava le colonne del personale di 2,5 px). Misurato sui 9 lavori veri (23 fogli-anno) a 1280 e 1920 px: scarto 0 da fermi,
     scorsi e in fondo.
  3. **«in usoint consenti sempre 4 decimali massimo negli importi e nelle ore»** e **«APPAIANO sempre 4 decimali massimo … e in quant'altro»**: nelle
     caselle (`NumIn`, `TarIn`, `LavIn`, `SimIn`, le domande del costo orario) il quinto decimale non entra (`taglia4`) e il numero si tiene a 4 decimali
     (prima: importi arrotondati a 2, €/ora e Tariffario a 6, ore senza limite); a video al più 4 (`fmt4`; `fmtOreN` e `fmtPrec` arrivavano a 6); negli
     Excel le celle numeriche si scrivono a 4 decimali (`xa4`: si leggono a 2 come prima). `parseNum` legge un punto con al più 4 cifre dopo come decimale
     («18.3333» incollato = 18,3333; prima 183.333). I dati già salvati con più decimali restano, si vedono a 4.
  ⚠️ Diciture nuove, scritte da Claude: le due domande del blocco, la fascia rossa. **Provato**: `collaudo/uso-ver186.cjs` **31/0** (confronto con la ver185 in
  `/uso185/`).
- 📥 **ver185 (18/12/2026, Christian: «Permettimi anche di caricare un file Excel con il preventivo e far sì che tu mi faccia una proposta di autocompilazione
  delle voci» → «1, nella vista budget 2, si aggiungono 3, sì»; su `main` dal 18/12/2026 con la ver186)**: nella vista **BUDGET**, sopra la riga
  «Cofinanziamento:», il pulsante **«📥 Carica preventivo Excel»** (verde RAL 6037 `#008B29`, scritta bianca; classe `uso-prev-b`, casella nascosta
  `uso-prev-file`, .xlsx/.xls/.xlsm/.ods). Il file si legge **nel browser** con SheetJS (già caricata) e **non si salva**. Funzioni globali `prevNum`
  (numero all'italiana o vero) e **`prevLeggi(righe)`**: riga d'intestazione = la prima delle prime 40 con «COSTO UNITARIO» o «IMPORTO ORARIO»; colonne
  Descrizione (o VOCE), UNITÀ DI MISURA, QUANTITÀ, COSTO UNITARIO, TOTALE; se c'è una colonna «SPAZIO IREOS» (preventivi in ATS) si prendono il suo TOTALE
  e la sua QUOTA COF., altrimenti il TOTALE e la quota di cofinanziamento della riga; si ferma ai «COSTI INDIRETTI»; salta righe vuote, «Descrizione»,
  «TOTALE …» e importi a 0. Unità «Ore» → **personale** (€/ora = costo unitario del preventivo, ore = importo ÷ €/ora); il resto → **beni e servizi**
  (importo). Si legge il primo foglio che ha voci. Al posto della proposta compare il riquadro **«📥 Proposta dal preventivo «file»»** (`uso-prev-box`):
  tabella con spunta, Sezione, Voce (dal file), Ore, €/ora, Importo, Cofinanziato; le voci uguali a una del budget (stesso nome e importo entro 5 centesimi)
  sono segnate **«già nel budget»** e partono non spuntate; totale delle spuntate. **«✔ Inserisci le voci spuntate (N)»** (`prevInserisci`) le **aggiunge**
  (non sostituisce: riempie prima le righe vuote del budget, poi ne aggiunge) con `voce`, `oreT`/`eur` o `forf`, `cofin` e il totale sulla prima annualità
  (`annPrima`, `aAuto:true`, ver160); il **nome della persona** resta da scrivere; serve 💾. «Annulla» (morello, `bAnnulla`) chiude senza scrivere.
  File non Excel o senza voci: avviso e niente cambia. ⚠️ Con il cofinanziamento «unico per tutte le voci» si scrive quello del file; «Applica a tutte le
  voci» lo riscrive con la percentuale (lo dice la riga di spiegazione). Motore e conti non toccati. ⚠️ Diciture nuove, scritte da Claude: pulsante, riga di aiuto,
  titolo e spiegazione del riquadro, intestazioni, «già nel budget», i pulsanti e gli avvisi. Sul **PEF vero di EXQUBI24** (solo nello scratchpad): 5 voci,
  3 di personale e 2 di beni, come il foglio USOINT di quel progetto. **Provato**: `collaudo/uso-ver185.cjs` **20/0** con preventivi INVENTATI
  (`collaudo/genera-preventivo-prova.py`: in ATS con legenda, semplice, vuoto), confronto con la ver184 in `/uso184/`.
- ↕️ **ver184 (18/12/2026, Christian: «Consenti nella home di usoint di far salire e scendere i box con i progetti a mio piacimento»; su `main` dal
  18/12/2026 con la ver186)**: nella Home, in ogni cartellino, prima di «📋 Duplica», due frecce **▲ / ▼** (classe `uso-sposta`, alte 32px, blu `#1d4ed8` su
  `#eff6ff`; spente grigie: ▲ del primo e ▼ dell'ultimo). Una freccia **scambia il lavoro col vicino nell'elenco che si vede** (con la ricerca attiva, il
  vicino fra quelli trovati) e salva subito l'elenco `usoint-idx` con `sI`, come Duplica ed Elimina: timbro della ver131 compreso (con due schede la vecchia
  riceve l'avviso), anche nel cloud. Funzione `mv(id, altro)` in App, prop `onMove` di `Dash`. I lavori non cambiano, solo l'ordine. Le frecce non compaiono
  con un solo lavoro visibile né sul cartellino in modifica (✏️). Sotto i 600px stanno una sopra l'altra. ⚠️ Diciture nuove, scritte da Claude: i
  suggerimenti «Sposta su» / «Sposta giù». **Provato**: `collaudo/uso-ver184.cjs` **21/0** (confronto con la ver183 in `/uso183/`; ordine a video, in
  localStorage, nel cloud e dopo il ricaricamento; ricerca; due schede; 390px).
- 🔁 **ver183 (17/12/2026, Christian: «Ver183 subito su main», dopo «In usoint ho inserito per Calza importo 2024 da 24 EUR e non lo ritrovo uguale nel 2025»)**:
  la ver182 portava il costo orario agli anni dopo ma si fermava al primo anno impostato da lui (`eurOk` senza `eurAuto`): un costo confermato per sbaglio
  (27,20 nel 2025 e nel 2026) bloccava il 24 del 2024. Ora, cambiando il costo di un anno (✔ Conferma, ✎ Cambia, doppio clic / «⇢ dal mese…», ✕ di un
  cambio, casella gialla del costo dell'anno solo se il valore cambia), se negli anni dopo ci sono anni impostati da lui con un costo diverso (anche un solo
  mese) dal costo di dicembre dell'anno cambiato, l'app chiede: «Anche questi anni di NOME hanno un costo orario impostato da te: • 2025: € 27,20 • 2026:
  € 27,20 … Li porto a € 24,00, come il 2024? OK = sì: diventano € 24,00, grigi («Costo portato dal 2024») [, e i cambi durante l'anno si tolgono].
  Annulla = restano come sono. Serve 💾 per salvare.» OK → quegli anni prendono il costo (`eurA`, `eurOk`, `eurAuto`) e i loro cambi `eurDal` si tolgono;
  gli anni impostati da lui con lo stesso costo restano come sono e non fermano il passaggio. Annulla → come la ver182. Funzioni nuove **`manualiDopo`**
  (accanto a `portaCosto`, che ha il quinto parametro facoltativo `forza` = anni da portare), `chiediPorta`, `conPorta` (i cinque punti che cambiano il
  costo passano da qui; la domanda si fa prima di `upd`, sui dati del momento). Saltati come prima il Tariffario centrale e gli anni senza servizio.
  **Il motore non cambia** (`rateM`, `cP` identici). ⚠️ Dicitura nuova, scritta da Claude: la domanda. **Provato**: `collaudo/uso-ver183.cjs` **17/0**
  (confronto con la ver182 in `/uso182/`: là il 2025 resta 27,20 senza domande); audit `unit` superati, `prop158` 0 differenze, `vfa180` 11/0.
- 💾 **ver182 (17/12/2026, su `main` dal 17/12/2026: «Nu\*»)**, due richieste di Christian:
  1. **«Su usoint Salva si riaccende dopo che ho salvato (non resta cioè grigiolino)»**. Scheda del lavoro: il «💾 Salva» resta **«✓ Salvato» grigiolino e
     disabilitato finché i dati del lavoro non cambiano** (prima tornava rosso 1,5 s dopo il salvataggio). Come: all'apertura e a ogni salvataggio riuscito
     si ricorda il lavoro (`snapRef` = JSON dei dati); un effetto su `data` confronta e mette `saved` e `_dirtyKV` (quindi tornando ai valori di prima torna
     grigiolino, e entrare e uscire da una casella senza cambiare non lo accende più). **All'apertura parte rosso solo se l'elenco della Home non è allineato**
     al lavoro (titolo, dal/al, vincolo: stato `disall`, lo stesso confronto del riallineamento di `save`, ver139/140); salvando si riallinea e diventa grigiolino.
     Simulazione e ore lavorate già seguivano la regola; corretto: una casella «Lavorate» lasciata uguale non lo riaccende più (`setLavV` esce se il valore non
     cambia). **Tariffario**: una casella vuota lasciata vuota riaccendeva il 💾 (misurato sulla ver181): ora no. Timbro (ver131), avviso alla chiusura, «←»
     con modifiche non salvate (ver133) e riquadro dell'import non salvato (sempre rosso) invariati. ⚠️ Scelta di Claude, dichiarata: se all'apertura
     l'app scrive in memoria annualità automatiche nuove della ver160 (`aAuto` che nei dati salvati non c'era), anche quelle si salvano solo col 💾, quindi il
     pulsante parte rosso (`_autoNuovo`); dopo il primo salvataggio parte grigiolino. Motore e conti (`rateM`, `cP`, `cB`, `costoProp`, `costoDaConf`,
     `fondiEsauriti`) identici alla ver181, confrontati testo per testo.
  2. **Costo orario contrattuale portato agli anni dopo** (Christian: «io devo avere la possibilità di cambiare sin dall'inizio nella vista anni e mesi l'importo
     orario contrattuale della persona incaricata; detto importo può rimanere uguale a quello del budget oppure essere da me modificato; se modificato deve
     ritrovarsi così anche nell'anno successivo (grigiolino), ferma restando sempre la mia possibilità di cambiarlo nuovamente»). Funzione nuova **`portaCosto(p,
     X, cy, cRate)`** (accanto a `rateM`), chiamata dopo ogni costo impostato da Christian nell'anno X: «✎ Cambia» e «✔ Conferma» (`confCosto`), doppio clic /
     «⇢ dal mese…» (`chiediDal`, anno intero e da un mese), la ✕ di un cambio (`setDal`) e la casella gialla del costo dell'anno (`uPEA`). Se il costo di
     dicembre dell'anno X (`rateM(p,X,11)`) è diverso dal budget, oppure dopo X ci sono anni automatici, gli anni dopo **non impostati da lui** (senza `eurOk`, o
     con il campo nuovo **`eurAuto`**) prendono `eurA` = costo di dicembre dell'anno prima, `eurOk` e `eurAuto`; si ferma al primo anno impostato da lui
     (`eurOk` senza `eurAuto`), salta gli anni del Tariffario centrale e quelli in cui la persona non è in servizio (`assenteAnno`). Cambiando lui un anno
     automatico, quell'anno perde `eurAuto` (`senzaAuto`) e da lì partono i suoi anni dopo. Confermato uguale al budget senza anni automatici dopo: niente
     cambia (ver169). A video gli anni automatici sono grigi come un anno confermato (niente ✔/✎), col suggerimento **«Costo portato dal ‹anno›: doppio clic
     per cambiarlo.»** (`portaDa`). **Il motore non cambia** (`rateM`, `cP` identici): si scrivono solo i dati, col 💾. ⚠️ I lavori già salvati non si
     riscrivono da soli all'apertura: gli anni dopo si portano al prossimo costo impostato. ⚠️ Cambiando il €/ora del budget gli anni automatici non lo seguono.
  ⚠️ Dicitura nuova, scritta da Claude: «Costo portato dal ‹anno›: doppio clic per cambiarlo.» (testo di Christian nella richiesta). **Provato**:
  `collaudo/uso-ver182.cjs` **31/0** (confronto con la ver181 in `/uso181/`). ⚠️ Attese aggiornate, non aggirate: `uso-ver179` S02/S03/S07/S14 (Salva grigiolino
  all'apertura e dopo il salvataggio), `uso-ver169` S04-S07 (il 2026 di GAMMA prende 24 da sé e non è più da confermare), `uso-ver157` (si preme il 💾 solo se
  c'è da salvare), `uso-ver181` V01 (targhetta letta dal file), `uso-ver139` N01 e `uso-ver140` (senza modifiche il 💾 è disabilitato: si controlla invece
  di premerlo). Audit delle formule: `unit` superati, `prop158` 0 differenze, `vfa180` 11/0.
- 🔴 **ver181 (17/12/2026, Christian: «fai subito i Salva spostati in alto a destra del loro riquadro (usa il rosso acceso come colore pulsante) e «Annulla»
  lascialo in fondo con pulsante morello e scritta gialla. Se non utilizzabili siano grigiolini»; prima: «in tutte le app il pulsante SALVA stesse in alto a destra
  della pagina o del box o della tabella interessata, purchè ovviamente in posizione non nascosta e non nascondente»; su `main` dal 17/12/2026: «metti su main cio' che hai fatto»)**: solo
  posizione e aspetto dei pulsanti; testi, funzioni, dati e calcoli invariati.
  1. **Home, modifica del lavoro (✏️)**: «✓ Salva» passa dalla fine della riga di modifica (dopo i colori) all'**angolo in alto a destra della scheda del lavoro**:
     in modifica la colonna di destra della scheda va in colonna, «✓ Salva» in cima e «📋 Duplica» / «🗑 Elimina» in fondo (stessi pulsanti, solo spostati in basso
     mentre si modifica); aspetto pieno `bSalva` (15px, alto 40px; nella ver179 solo i colori). **«Annulla»** resta in fondo alla riga di modifica, con l'aspetto
     nuovo **`bAnnulla`** (funzione accanto a `bSalva`): fondo morello `#5b2a6b`, scritta gialla `#ffe600`, bordo 2px `#3b1846`, peso 800, 14px, alto almeno 36px,
     angoli 8px; non utilizzabile grigiolino `#e5e7eb`/`#9ca3af`/`#cbd5e1` (oggi non c'è un caso in cui lo sia).
  2. **Riepilogo operatori, riquadro dell'import non salvato**: «💾 Salva ore lavorate» in alto a destra del riquadro giallo (classe `uso-lav-avv`, `row-reverse` +
     `flex-wrap`: il pulsante viene prima, il testo a sinistra o, sul telefono, sotto). Prima stava dopo il testo (a 390px sotto, in basso).
  3. **Simulatore di spalmatura**: «💾 Salva simulazione» in alto a destra del riquadro (classe `uso-sim-testa`, `row-reverse`): sul computer come prima (ultimo a
     destra, dopo «🗑 Svuota simulazione»), sul telefono in cima al riquadro invece che da solo a sinistra in fondo alla testata.
  4. **Già in alto a destra, non toccati**: «💾 Salva» della scheda del lavoro e del Tariffario (ver179), «💾 Salva ore lavorate» della tabella delle ore lavorate
     (testata del riquadro).
  **Non toccati** (come nella ver179): l'«Annulla» della conferma di eliminazione del lavoro (cancellazione) e quello del modulo «+ Nuovo Progetto» (ha «✓ Crea», non
  un Salva), «✔ Conferma» dei costi orari, «✔ Imposta subentro», «Applica a tutte le voci», «↩ Annulla» dei trasferimenti, le finestre `confirm`/`prompt`.
  **Provato**: `collaudo/uso-ver181.cjs` **18/0** (confronto con la ver180 in `/uso180/`). Nessuna dicitura nuova.
- 🗓️ **ver180 (17/12/2026, Christian: «se cambio, mi dice da che mese. io ho detto gennaio, ma il progetto è iniziato dopo … perché non ho alert??», «mi lascia
  tra l'altro il precedente importo sbagliato da 27 euro», poi «Preparo la correzione di USOINT così, mettendo online»)**: vista MESI, cambio del costo orario
  (doppio clic sulla casella grigia «€/ora eff.» o «⇢ dal mese…», funzione `chiediDal`). Il difetto: un costo dell'anno confermato per sbaglio (`eurA`, es. 27) non
  si poteva più correggere (la casella grigia fa solo cambi «dal mese»), il mese proposto era quello di oggi (un «dal DIC € 27» accettato per sbaglio valeva anche
  negli anni dopo) e la domanda non sapeva quando parte il lavoro. Ora: (1) il mese proposto è il **primo mese in cui la persona lavora in quell'anno** (avvio del
  progetto `cy[yi].fm`, o il mese del subentro); la domanda lo dice («Nel ‹anno› il lavoro di NOME parte da ‹mese› (N): scrivendo N o un mese prima, il costo vale
  per tutto il ‹anno›»); (2) scegliendo quel mese **o uno prima**, il costo diventa il **costo dell'intero anno**: scrive `eurA[yi]` e `eurOk[yi]` e toglie i cambi
  `eurDal` di quell'anno; se sostituisce un valore diverso chiede prima («€ … diventa il costo orario di NOME per tutto il ‹anno› … Sostituisce: • costo del ‹anno›:
  € … • cambio dal ‹MES›: € …»); (3) scegliendo un mese a metà, se nello stesso anno ci sono già cambi **dopo**, li elenca: OK li toglie, Annulla li lascia. Il
  «✎ Cambia» della ver169, il Tariffario, la ✕ dei cambi e il motore (`rateM`, `cP`) non sono toccati. ⚠️ Diciture nuove, scritte da Claude: la riga aggiunta alla
  domanda del mese e le due domande. **Provato**: `collaudo/uso-ver180.cjs` **18/0** (confronto con la ver179 in `/uso179/`: là propone dicembre e il 27 resta).
- 🔴 **ver179 (16/12/2026, Christian: «d'ora in poi in tutte le app il pulsante salva sia in rosso vivo e scritta gialla in alto a dx, ben visibile e si schiarisca o
  diventi grigiolino se non utilizzabile», poi «parti» sull'anteprima)**: solo aspetto e posizione del pulsante **principale** del salvataggio, uguale in tutte le app.
  Funzione nuova **`bSalva(ok)`** (accanto a `bSm`): utilizzabile fondo `#e10600`, scritta `#ffe600`, bordo 2px `#7f0000`, peso 900, 15px, alto almeno 40px, imbottitura
  8px 18px, angoli 8px, ombra `0 2px 6px rgba(0,0,0,.3)`; non utilizzabile grigiolino `#e5e7eb`, scritta `#9ca3af`, bordo `#cbd5e1`, niente ombra, `disabled`.
  1. **Scheda del lavoro**: «💾 Salva» (era azzurrino `bSm` fra «📊 Residui» ed «📊 Excel») è ora l'**ultimo a destra** della barra in alto (dopo BUDGET/PREVENTIVO, o
     dopo «📅 Proroga» nella vista dei mesi), `margin-left:auto` così sul telefono, quando la barra va a capo, resta a destra. Grigiolino e disabilitato mentre dice
     «✓ Salvato» (1,5 s dopo un salvataggio riuscito, come prima); per il resto è rosso e si può premere anche senza modifiche (serve, per esempio, al riallineamento
     dell'elenco della ver139/140). `save`, timbro (ver131), avviso alla chiusura e «←» con modifiche non salvate (ver133) invariati.
  2. **Tariffario costi orari**: stesso aspetto; lì «✓ Salvato» vuol dire niente da salvare (stato `saved` vero dall'apertura), quindi grigiolino e disabilitato
     finché non si cambia un costo. Era viola `#6d28d9`. Già in alto a destra.
  Testi invariati. **Non toccati** i pulsanti dentro i moduli e «💾 Salva ore lavorate» del Riepilogo operatori. **Provato**: `collaudo/uso-ver179.cjs` **17/0** (confronto con
  la ver178 in `/uso178/`; colori calcolati, posizione nella barra e nella vista dei mesi, salvataggio in localStorage e nella finta Firebase, «✓ Salvato» grigio e disabilitato
  poi di nuovo rosso, «←» con modifiche non salvate, Tariffario grigio senza modifiche e rosso dopo, 390px senza scorrimento laterale, 0 errori). Batteria a zero falliti:
  `uso-a01-base` 36 · `budget` 41 · `riep` 48 · `dati` 33 · `graf` 50 · `int-a01` 22 · `uso-cess` 16 · `uso-ver139…178` (40 script). ⚠️ `uso-ver156` e `uso-ver174` si confrontano
  con la ver155 e la ver173, che non esistono come commit a sé (uscite insieme alla ver156 e alla ver174): girate con la ver154 e la ver172 al loro posto, 21/0 e 15/0.
  Nessuna attesa da aggiornare. ⚠️ Non verificato con Firebase vero né su un telefono vero.
  ➕ **Stessa ver179, seconda parte** (Christian: «adegua anche i vari box o pagine delle app» → «Tutti i Salva»): stesso aspetto (`bSalva`) anche su
  **«💾 Salva ore lavorate»** del riquadro dell'import dai Dipendenti (Riepilogo operatori, sempre rosso: compare solo quando ci sono ore da salvare) e su quello sotto la
  tabella delle ore lavorate (grigiolino e disabilitato mentre dice «✓ Salvato»), e su **«💾 Salva simulazione»** del simulatore di spalmatura (grigiolino e disabilitato
  mentre dice «✓ Salvato»; resta a sinistra, accanto a «🗑 Svuota simulazione»). **«✓ Salva»** della modifica del cartellino nella Home: solo i colori (rosso, scritta
  gialla, bordo 2px, 900), misure di `bSm` invariate perché sta in una riga compatta. Testi, posizioni e funzioni invariati.
  **Non toccati** (non sono salvataggi di un riquadro, da decidere con Christian se servisse): «✔ Conferma» dei costi orari e «✔ Conferma tutti i proposti del …» (ver169),
  «Applica a tutte le voci» (cofinanziamento), «✔ Imposta subentro», «Allinea», «Trasferisci», i «Conferma» delle cancellazioni, «Crea», Registrati/Accedi; «💾 Backup dati»
  e «📂 Ripristina backup» non sono salvataggi. **Provato**: `collaudo/uso-ver179b.cjs` **12/0** (confronto con la ver178 in `/uso178/`: colori di ogni pulsante, e ognuno
  salva ancora: ore lavorate importate e scritte, simulazione, cartellino della Home; 390px; 0 errori). Batteria rieseguita a zero falliti, la stessa di sopra più
  `uso-ver179` 17 · `uso-ver179b` 12.
- 📊 **ver178 (13/12/2026, Christian: «Nu\* per quanto rimane da fare», cioè l'adeguamento degli Excel allo standard A4 del §10.9 deciso il 12/12)**: i tre
  Excel passano da SheetJS a **ExcelJS 4.4.0** (caricata solo al clic, modulo `xa4` uguale a Fogli ore / Dipendenti, più `xuReport`/`xuFoglio`, che
  traducono le righe e gli stili scritti per SheetJS, e `xuTab`). Ogni foglio: A4 (orizzontale o verticale secondo la larghezza), una pagina in larghezza,
  intestazione ripetuta, «Pagina N di M», autore Christian. **Nessun numero cambia** e nomi dei file uguali.
  1. **«📊 Excel» del progetto** (`exportXls`): prima pochi fogli larghissimi (fino a 30 colonne), ora **«Budget personale»** e **«Budget beni»** con la riga
     TOTALE, per ogni anno **«AAAA ore»**, **«AAAA €»** e **«AAAA beni»**, poi **«Riepilogo»** e **«Fatture»** (data vera gg/mm/aa, «Totale fatturato»).
  2. **Riepilogo operatori** («📄 Excel» di una persona e di «TUTTE LE PERSONE»): stesse tabelle e stessi colori, in A4.
  ⚠️ Diciture nuove, scritte da Claude: i nomi dei fogli nuovi, «— ore» / «— euro» / «— beni» nei titoli, «Dati al …», «Totale fatturato». **Provato**:
  `collaudo/uso-ver178.cjs` **18/0** (confronto con la ver177 in `/uso177/`: tutti i numeri e tutte le scritte della ver177 ci sono ancora, i titoli
  divisi per foglio e le date diventate date vere a parte; impostazioni di stampa; LibreOffice → PDF in A4). ⚠️ Attesa aggiornata, non aggirata:
  `uso-a01-budget` D34/D36 (il primo foglio si chiama «Budget personale»).
- 🌫️ **ver177 (11/12/2026, Christian: «quando in USOINT certifico le 0 ore flaggando, lasciale un po' più sbiadite»; su `main` dal 12/12/2026: «Nu\*»)**: vista MESI, righe del
  **personale**: una cella certificata ✓ (bloccata, `certBox`, ver158) con **0 ore** è sbiadita (opacità 0,45, classe `uso-cert-zero`; sesto
  parametro facoltativo `sbiad` di `certBox`). Con ore > 0 resta come prima; il pallino verde ✓ non è sbiadito; i **beni/servizi** non cambiano
  (Christian ha parlato di ore); colori, doppio clic per togliere la ✓, dati e calcoli invariati. **Provato**: `collaudo/uso-ver177.cjs` **10/0**
  (confronto con la ver176 in `/uso176/`, 1500 e 390px); `uso-a01-*`, `int-a01`, `uso-ver151`, `uso-ver158` a zero falliti; `uso-ver176` 18/0 (F01
  ora legge la targhetta dal file: attesa aggiornata, non aggirata).
- 🧭 **ver176 (09/12/2026, Christian: «La parte sottostante le voci, vista budget, può essere graficamente resa più comprensibile e resa più snella?»,
  «I colori sono omogeneizzabili considerando i miei vari input e comandi?» e «REVISIONE GRAFICA E SEMPLIFICAZIONE DELLA PARTE INFERIORE DELLA WEB APP …
  Procedi direttamente con l'implementazione»)**: solo la parte **sotto le voci** della scheda del progetto; testata, linguette, voci e **calcoli non toccati**.
  1. **Barra «Vai a:»** (classe `uso-vai`) prima della riassegnazione: 📋 Riassegnazione (solo nel budget e se c'è un cessato) · 📊 Riepilogo per anno ·
     💶 Chi mette i soldi · 📄 Saldo da fatturare · 🧾 Fatture · ▲ Torna su (scorrono alla sezione: id `uso-s-riass`, `uso-s-anno`, `uso-s-soldi`,
     `uso-s-cons`, `uso-s-fatt`).
  2. **Sezioni uguali** (classe `uso-sez`: riquadro bianco, bordo `#cbd5e1`, angoli 10 px, titolo 16 px `uso-sez-tit`, riga di spiegazione 12,5 px
     `uso-sez-sub`); **tolte le due righe nere** di separazione.
  3. **Riassegnazione residui**: chi è già a posto (tipo di fine scelto, subentro impostato al giorno dopo, niente residui, nessun trasferimento
     sbagliato) è **chiuso in una riga verde** col riassunto («✓ NOME — CESSAZ. CON SUBENTRO (gg/mm/aaaa) · subentra … dal … · trasferiti € …») e il
     pulsante **«▾ Dettagli e modifica»** (riapre tutto com'era; «▴ Chiudi i dettagli»). Componente nuovo **`Pieg`** (accanto a `NumIn`). Chi ha
     residui, avvisi o scelte da fare resta aperto. Scritte da 8-11 px portate a 12,5 px, tendine e pulsanti alti almeno 30 px (classe `uso-riass`).
  4. **Chi mette i soldi**: riquadro «Soldi del Committente» con bordo 2 px verde/rosso senza bagliore (il **verde elettrico** resta solo sul SALDO
     FINALE DA FATTURARE); «CONSUNTIVO FINALE» con bordo 2 px; la spiegazione del metodo va sotto **«ⓘ Come si calcola il saldo»** (a scomparsa);
     etichette dei quattro riquadri da 9 a 12,5 px.
  5. **Fatturazione**: «+ Aggiungi fattura» blu pieno, alto 34 px (classe `uso-fatt-add`); la ✕ più grande (30 px) col suggerimento «Elimina questa
     fattura»; scritte dei riepiloghi a 12,5 px.
  Colori secondo le regole di Christian: giallino + bordo ambra = da compilare, grigio = automatico, verdino = a posto/subentri, rosso solo per errori e
  cancellazioni, blu per i titoli. ⚠️ Diciture nuove, scritte da Claude: le righe di spiegazione delle sezioni, «Vai a:» e i suoi pulsanti, «Dettagli e
  modifica», «Chiudi i dettagli», «ⓘ Come si calcola il saldo», «Elimina questa fattura». Titoli di sezione con l'icona davanti; «RIEPILOGO PER ANNO»
  diventa «Riepilogo per anno». **Provato**: `collaudo/uso-ver176.cjs` **18/0** (confronto con la ver175 in `/uso175/`: gli importi della parte inferiore
  identici, 70 su 70; riga chiusa, riapertura, «↩ Annulla» e «Trasferisci» nella riga aperta, aggiunta ed eliminazione di una fattura, niente sotto i
  12,5 px fuori dalle tabelle, 390 px senza scorrimento laterale, 0 errori). Anteprime sui dati veri (solo nello scratchpad).
- ✂️ **ver175 (09/12/2026, Christian: «Togli le due colonne e riprendi il collaudo»; su `main` dal 09/12/2026)**: Riepilogo operatori → TUTTE LE PERSONE,
  tabella di prima «Tutti gli operatori — ore per anno civile»: tolte le colonne **«Tot. lavorate»** e **«Differenza»** (sommavano le lavorate di tutti gli
  anni importati con le rendicontate di tutti gli anni: numeri che mescolavano anni diversi) e la riga sotto che le spiegava. Restano Operatore, gli anni e
  «Tot. rendic.»; clic sul nome apre la scheda come prima. Lavorate e avanzo si leggono, anno per anno, nelle tabelle DIPENDENTI / ALTRI OPERATORI della
  ver174 (invariate). ⚠️ **L'Excel «tutti gli operatori» (📄 Excel) NON è stato toccato**: ha ancora le sue colonne lavorate/differenza. **Provato**:
  `collaudo/uso-ver175.cjs` **10/0** (confronto con la ver174 in `/uso174/`); `uso-ver174` R10 e `uso-a01-riep` R14 aggiornati (attese, non aggirate).
- 👥 **ver174 (09/12/2026, Christian: «In usoint ho le ore di dipendenti e collaboratori presi dalle relative webapp? Riesco a capire quante ore di un
  lavoratore ho usato e posso usare per rendicontare? Se si, rendi ben chiaro e visibile la tabella prodotta» e «C'è la tabella riepilogo di tutte le persone,
  in particolare i dipendenti, facilmente fruibile e comprensibile?» → «Nu\* per tutto»; su `main` dal 09/12/2026)**: **Riepilogo operatori**.
  Scheda della persona: sopra la tabella mese per mese tre riquadri dell'anno (classe `uso-riass-ore`): **«Lavorate nel ‹anno›»** (con «arrivate da
  Dipendenti» / «scritte a mano» / «nessuna ora lavorata: scrivile nella colonna «Lavorate» qui sotto»), **«Rendicontate nel ‹anno›»** (su tutti i progetti o
  solo quello del filtro), **«Avanzo: ore ancora da rendicontare»** (verde se > 0, rosso «ATTENZIONE: hai rendicontato più ore di quelle lavorate»); caratteri
  13 px nelle celle e 12,5 nelle intestazioni (erano 11); Avanzo verde/rosso/grigio (il positivo era ambra); sotto «Lavorate» «(Dipendenti)» solo per chi
  arriva da Dipendenti (provenienza `uso-import-orig`), altrimenti «(scritte a mano)»; la scheda si apre sull'**anno di oggi** se la persona ci ha ore (prima
  sull'ultimo anno con dati, spesso solo ore future). **TUTTE LE PERSONE**: in cima, con un anno da scegliere (di serie l'anno di oggi; stesso stato `cmpY`),
  due tabelle **«👔 DIPENDENTI — ‹anno›»** (ore da Dipendenti; per i mensilizzati da ottobre 2026 le ore pagate a cedolino) e **«🧾 ALTRI OPERATORI
  (collaboratori) — ‹anno›»** (ore scritte a mano; «da scrivere» se mancano), colonne Lavorate · Rendicontate · Avanzo (ancora da rendicontare) · barra
  «Quanto è rendicontato» in %, totale per gruppo; un dipendente senza ore nell'anno ha lavorate 0,00 e avanzo negativo rosso; clic sul nome apre la scheda.
  La tabella di prima «Tutti gli operatori — ore per anno civile» **resta** (Christian non ha chiesto di toglierla): «Differenza» ora verde/rosso/grigio e sotto
  una riga che spiega i colori e il «Tot. lavorate» vuoto. ⚠️ Le sue «Tot. lavorate» e «Differenza» sommano tutti gli anni (le lavorate ci sono solo per gli
  anni importati): segnalato a Christian. **Nessun calcolo, dato o import toccati.** ⚠️ Diciture nuove, scritte da Claude: titoli e testi dei riquadri e delle
  due tabelle, «(scritte a mano)», «da scrivere», la riga sotto la tabella di prima. **Provato**: `collaudo/uso-ver174.cjs` **15/0** (confronto con la ver173 in `/uso173/`).
- 🎨 **ver173 (09/12/2026, Christian: «Graficamente modificheresti in usoint le voci (nomi e ruoli) vista budget?» → «Anteprima di tutti e quattro», poi «I
  subentri vanno in verdino. Armonizza e omogeneizza i colori della webapp» → «Nu\* per tutto»; su `main` dal 09/12/2026)**: PERSONALE — Budget, cella «Ruolo /
  Nominativo»: (1) la tendina dell'inquadramento sta subito accanto al ruolo, nella stessa posizione in tutte le righe (prima saltava fino a 300 px a destra
  nelle righe dei subentranti), e accanto c'è «SUB. gg/mm»; (2) la casella del nome è larga come quella del ruolo (232/204 px; carattere sempre 9 px, scelta
  della ver149); (3) le pastiglie dei subentranti diventano una sola **«ricevuti € …»** (classe `uso-ricevuti`; euro del «Trasferisci», altrimenti «Budget
  ric.€»): ore e % d'origine e «Budget ric.€» stanno nel suggerimento; «⚠ origine da rifare» resta visibile; (4) «Cess.» e l'etichetta della cessazione da 7 a
  8,5 px, stessi colori. **Subentri in verdino** (come «SUBENTRATO il» della ver166: `#dcfce7` / `#86efac` / `#15803d`): «↳», «SUB.», «ricevuti», la pastiglia
  degli importi ricevuti dei beni, e nella Riassegnazione il riquadro «Tipo di fine / ↳ Subentra», «↳ Subentra», «dal», «ora: …», «✔ Imposta subentro»,
  «Allinea». **Colori armonizzati** (da 162 a 145 tinte): grigi di bordo `#d0d5dd #c8ced6 #c0cad8 #b0bcc8 #b0b8c0` → `#cbd5e1`; grigi di sfondo `#e8ecf0 #f0f4f8
  #f1f3f5 #eef2f7` → `#f1f5f9`; `#111827` → `#0f172a`; `#ecfdf5` → `#f0fdf4`; `#fff8e1 #fff7e6` → `#fffbeb`; `#eac87a` → `#fde68a`; `#fbe4e4` → `#fde8e8`;
  `#1e40af` → `#1d4ed8`; bordo delle caselle da compilare `#F0E68C` (kaki) → `#f59e0b` (ambra, §10.6). **Non toccati**: colori dei progetti, degli anni (YCT/YCH),
  dei ruoli (PAL), dei legami (LEG_COL, ver167: le scritte «🔗 SUBENTRA / AL POSTO DI» restano nel colore del gruppo), Finanz./Cofin., crimson dei fondi esauriti,
  pastiglie AVVIATO/SUBENTRATO/CESSATO, semafori, rosso delle cancellazioni. **Nessun dato o calcolo toccato.** **Provato**: `collaudo/uso-ver173.cjs` **11/0**
  (confronto con la ver172 in `/uso172/`).
- 📊 **ver172 (09/12/2026, Christian: «In ver171 non mi tornano i tuoi conteggi se vado nella scheda Residui» → «Nu\*»; su `main` dal 09/12/2026)**: nella
  scheda **«📊 Residui»** (riepilogo per voce a fine progetto) la colonna Stato diceva «Disponibile» per ruoli che i fogli degli anni danno «FONDI ESAURITI»
  (ver171: resta il 49,99% del costo orario o meno): lì «Esaurito» scattava solo a 0,01 €. Ora un ruolo del personale è **«✓ Esaurito (resto € …: meno di
  mezz'ora)»** quando almeno una sua riga ha `fondiEsauriti` (stessa funzione dei fogli, sull'ultima annualità) e nessun'altra riga del ruolo ha ancora euro
  (> 0,005) senza esaurimento; se il residuo è negativo resta «! Sforato». La legenda aggiunge «, oppure resta meno di mezz'ora di lavoro (il 49,99% del costo
  orario o meno)». **Importi identici** (Speso e Residuo non cambiano); beni e servizi non toccati. ⚠️ Diciture nuove, scritte da Claude: lo stato e la frase
  della legenda. **Sui dati veri** (backup delle 17.25, solo nello scratchpad): 5 ruoli passano da «Disponibile» a «Esaurito», nessun altro cambia; Speso +
  Residuo = budget assegnato in tutti i ruoli tranne DOPOSCUOLA MUN3 (annualità di FRUTAZ 71,5 h contro 148 h in «Ore tot.», dato già segnalato il 04/12) e
  8 centesimi su AGEMIUP COORDINATORE (annualità 18,33 h). **Provato**: `collaudo/uso-ver172.cjs` **10/0** (confronto con la ver171 in `/uso171/`).
- 🟥 **ver171 (09/12/2026, Christian: «l'esaurimento dei fondi è considerabile tale quando manca il 49,99% del costo orario dell'ultimo anno dell'ultima
  persona che svolge il ruolo x: esempio: costo orario ultimo anno di x nel ruolo y 25 euro, esaurimento quando mancano 12,4975 euro»)**: in
  `fondiEsauriti` (ver166) il ruolo è esaurito nel mese in cui il disponibile in euro dell'anno scende al **49,99% del costo orario o meno** (prima: a zero).
  Costo orario = quello di dicembre di quell'anno per quella persona (`rM[11]` del motore, che segue Tariffario, costo dell'anno e cambi «dal mese»);
  soglia `R2(0,4999 × costo, 4)`, confronto esatto (12,50 € rimasti con soglia 12,4975 non è esaurito). Se un anno parte già sotto la soglia vale
  l'esaurimento di prima, come per il disponibile a zero. Il suggerimento della scritta crimson ora dice quanto resta e la soglia («… è sceso a € 12,25:
  è il 49,99% del costo orario o meno (€ 12,4975), quindi non basta per un'altra mezz'ora di lavoro»). Nessun calcolo del motore toccato.
  ⚠️ Dicitura nuova, scritta da Claude: il suggerimento. **Sui dati veri** (backup delle 17.25, solo nello scratchpad): 4 fogli-anno su 23 cambiano, 6
  ruoli in più segnati esauriti. Su `main` dal 09/12/2026: «Nu\*». **Provato**: `collaudo/uso-ver171.cjs` **10/0** (confronto con la ver170 in `/uso170/`: 25 €/h con 12,25 e 12,50 €
  rimasti, 30 €/h con 15,00 e 14,70 €, fondi a zero come prima). Batteria USOINT sulla ver171 a zero falliti (40 script).
- ⚠️ **ver170 (09/12/2026, Christian, dopo il caso dei 900 € finiti sulla riga sbagliata: «ripristinato, ma questo non deve mai più accadere» → proposta → «Nu\*»)**:
  nel riquadro «Riassegnazione residui di operatori cessati»: (1) il **«Trasferisci»** verso una riga che **non è il subentrante** del cessato (o, se non c'è
  subentrante, verso una riga con **un'altra qualifica**) chiede conferma con un avviso in testa: «⚠⚠ ATTENZIONE: il subentrante di «NOME — qualifica» è
  «…», NON «…». Controlla di aver scelto la riga giusta…» (funzione `destAvv`, nel vincolato e nel libero); verso il subentrante la domanda è quella di
  prima. (2) Un trasferimento in euro **già fatto** che non risulta arrivato al subentrante (nome diverso, qualifica registrata diversa o, per i
  trasferimenti senza qualifica registrata fra righe con lo stesso nome, euro ricevuti dal subentrante in quell'anno minori dell'importo) è segnato in
  **rosso** accanto al «↩ Annulla»: «⚠ Non è andato al subentrante («…»): se è un errore premi «↩ Annulla» e rifai il «Trasferisci».» (`trsErr`, `trsAvv`,
  classe `uso-trs-err`; nella riga dell'anno già trasferito del vincolato la riga non è sbiadita se c'è l'avviso). Esclusi i passaggi convertiti dalla
  ver159. Nessun calcolo né dato toccato. ⚠️ Diciture nuove, scritte da Claude: l'avviso della domanda e la riga rossa. **Provato**:
  `collaudo/uso-ver170.cjs` **11/0** (confronto con la ver169 in `/uso169/`: il caso del 09/12 segnato, annullo, avviso verso la riga sbagliata e verso
  un'altra persona, nessun avviso verso il subentrante). Batteria USOINT sulla ver170 a zero falliti (39 script: `uso-a01-*`, `int-a01`, `uso-cess`, `uso-ver139…170`).
- ✔ **ver169 (09/12/2026, Christian: «io vorrei scriverlo la prima volta di avvio del servizio da parte di x o di y: tu mi proponi il costo da budget,
  io te lo confermo o lo cambio; puo' essere che di anno in anno cambi o anche durante l'anno» → «Ogni anno devo confermare il costo dell'anno prima che tu
  proponi … ricorda che è possibile anche modificare NELL'ANNO» e, per chi subentra, «Quello di chi è cessato da confermare. se non confermo chiedimelo
  insistentemente»; su `main` dal 09/12/2026: «Nu\* per metterla online»)**: **costo orario da confermare anno per anno**. Dato nuovo nella riga del personale **`eurOk`** = `{ ‹anno-indice›: true }`. Per ogni
  persona con nome, in ogni anno in cui è in servizio fino all'anno di oggi (`costoDaConf`; esclusi gli anni del Tariffario centrale), finché l'anno non è
  confermato: nella vista MESI la casella «€/ora eff.» è gialla (rossa per i subentranti) con il costo proposto («€ 23,00 ?», classe `uso-costo-conf`) e i
  pulsanti **«✔ Conferma»** e **«✎ Cambia»**; in cima al budget e al foglio dell'anno il riquadro **«⚠ Costi orari da confermare»** (`uso-costi-conf`,
  rosso se c'è un subentrante, 🔴 accanto ai subentranti) con le stesse azioni e, per anno, «✔ Conferma tutti i proposti del ‹anno›» (non i subentranti,
  che si confermano uno per uno). **Proposta** (`costoProp`): il costo già scritto per quell'anno, se c'è; altrimenti il costo di dicembre dell'anno prima;
  nel primo anno di servizio il costo del budget o, per chi subentra, quello che aveva chi è cessato nel mese della cessazione. **Confermare** (`confCosto`,
  `cambiaCosto`) scrive `eurA[anno]` e `eurOk[anno]`; poi la casella è grigia e il cambio durante l'anno resta col doppio clic / «⇢ dal mese…».
  ⚠️ **Finché non si conferma i conti usano il costo di adesso** (il motore non è toccato); sui dati veri (backup delle 17.25) 72 conferme da fare, 3 con
  una proposta diversa dal costo di adesso (subentranti oggi a 0 €/h). ⚠️ Diciture nuove, scritte da Claude: il riquadro, «✔ Conferma», «✎ Cambia»,
  «✔ Conferma tutti i proposti del …», le domande e i suggerimenti. **Provato**: `collaudo/uso-ver169.cjs` **9/0** (confronto con la ver168 in `/uso168/`). Una casella confermata a 0 €/h resta scrivibile; il suggerimento della casella grigia è quello di prima con in coda «Costo del ‹anno› confermato da te.». ⚠️ Attese aggiornate, non aggirate: `uso-ver155`, `uso-ver157`, `uso-ver158` partono con i costi dell'anno già confermati (`eurOk`). Batteria USOINT sulla ver169 a zero falliti: `uso-a01-*`, `int-a01`, `uso-cess`, `uso-ver139…169` (36 script).
- ↩ **ver168 (09/12/2026, Christian: «ho impostato il subentro di … ma le ore sembrano non più disponibili» → proposta → «Nu\*»)**: nel
  lavoro c'erano **due righe con lo stesso nome** (la stessa persona su due qualifiche) e il «Trasferisci» del residuo era finito sulla prima, non su quella
  del subentrante: la tendina mostrava solo i nomi e partiva sempre dal primo operatore. Ora nel riquadro «Riassegnazione residui di operatori cessati»:
  (1) la tendina del «Trasferisci» parte dal **subentrante** (`subentranteDi`) e, quando due righe hanno lo stesso nome, accanto al nome c'è la
  **qualifica** («NOME — EDUCATORE (…)», funzioni `_nmK`, `_nDup`), anche nella domanda di conferma, nella riga «✓ Trasferito … a NOME — qualifica» e nella tendina «↳ Subentra» (con «ora: …» e la domanda di «✔ Imposta subentro»);
  (2) ogni trasferimento in euro (non quelli convertiti dalla ver159) ha **«↩ Annulla»** (`annTrs`, `annBtn`): con conferma, toglie la voce da `trasf` del
  cedente (il residuo torna) e toglie gli euro da `ricEur`/`ricBlk` della riga che li aveva ricevuti; la riga si trova per nome, qualifica (se registrata)
  ed euro ricevuti sufficienti; se le righe possibili sono zero o più di una non fa niente e lo dice; (3) `trasferisciEuro` registra anche la qualifica
  del destinatario (`av`) e la % d'origine (`io`). Nessun calcolo toccato. ⚠️ Diciture nuove, scritte da Claude: «↩ Annulla», la domanda, i tre avvisi.
  **Provato**: `collaudo/uso-ver168.cjs` **12/0** (confronto con la ver167 in `/uso167/`); sul backup vero delle 16.42 (solo nello scratchpad) l'annullo
  riporta i 900 € al cedente e il nuovo «Trasferisci» li mette sulla riga giusta. Batteria USOINT 36 script a zero falliti (`uso-ver149`: nella riga del
  trasferimento sono sbiadite le scritte e non il pulsante, attesa aggiornata non aggirata).
- ➕ **ver167 (09/12/2026, Christian, dopo «quando qualcuno cessa nel ruolo, cosa succede?» → «devo poi andare sotto e dire chi subentra?» →
  «devi crearmi tu subito i box sotto ricordandomi di compilare e poi di andare sotto a confermare che è il subentrante»)**: nel PERSONALE — Budget,
  segnando una cessazione nuova col tipo **«CESSAZ. CON SUBENTRO»** l'app **aggiunge subito sotto** la riga del subentrante (`mkP`, stessa qualifica
  e inquadramento, nome ed €/ora vuoti, campo nuovo **`daSub`** = nome del cessato) e lo dice con un avviso («Ho aggiunto sotto … 1) Nella riga nuova
  scrivi il NOME e il €/ORA … 2) Poi, più sotto, nel riquadro «Riassegnazione residui di operatori cessati», accanto a «↳ Subentra» scegli il suo nome e
  premi «✔ Imposta subentro». Serve 💾 per salvare.»). Finché il subentro non è impostato: riquadro giallo sotto il titolo «PERSONALE — Budget»
  (classe `uso-promemoria-sub`) con lo stesso promemoria, casella del nome evidenziata («⚠ NOME del subentrante»), «Ore tot.» grigia «da trasf.» come
  per i subentranti (`subOn` conta anche `daSub`), e nel riquadro Riassegnazione la tendina «↳ Subentra» già su quella riga. Premuto «✔ Imposta
  subentro» il promemoria sparisce. Con «FINE INCARICO PER ESAURIM. €», o se c'è già un subentrante, nessuna riga nuova. **Nessun calcolo toccato.**
  ⚠️ Diciture nuove, scritte da Claude: l'avviso, il promemoria, «⚠ NOME del subentrante». ⚠️ Vale solo per le cessazioni nuove (non per chi è già
  cessato). **Stessa ver167** (Christian: «rendi chiari anche nelle annualità i lavoratori legati (cioè cessato e subentrato/i) dimodochè mi sia
  chiaro»): nei fogli degli anni (vista MESI) le persone legate da un subentro, anche a catena, hanno la **stessa cornice colorata a sinistra** della
  cella del nome (6px, un colore per gruppo da `LEG_COL`; funzione nuova **`legamiSub(P)`**, accanto a `subentranteDi`) e sotto le date le scritte
  **«🔗 SUBENTRA: NOME (dal gg/mm/aaaa)»** sul cessato e **«🔗 AL POSTO DI: NOME (cessato il gg/mm/aaaa)»** sul subentrante («— da confermare» per
  la riga nata da sola e non ancora confermata). Solo vista. ⚠️ Diciture nuove, scritte da Claude: le due scritte. **Provato**:
  `collaudo/uso-ver167.cjs` **9/0** (confronto con la ver166 in `/uso166/`); batteria USOINT 25 script a zero falliti (`uso-ver156` V07: la riga si sceglie dal nome iniziale, attesa aggiornata non aggirata).
- 🟥 **ver166 (09/12/2026, Christian: «subentrato mettilo in verdino»; «se qualcuno ha esaurito disponibilità euro con la propria qualifica segna
  pure quello (in rosso crimson: RUOLO CON FONDI ESAURITI DA APR26)» → «intendo che devi tu indicare il mese giusto»; «le celle mensili orarie della
  persona con ruolo dai fondi esauriti dal mese x metti le celle in grigiolino e al posto del trattino scrivi FONDI DEL RUOLO ESAURITI»; «compaia solo
  su chi è l'incaricato ultimo del ruolo, quindi non a un avviato poi cessato se l'indisponibilità è arrivata quando costui era ormai cessato»)**:
  vista MESI. (1) Pastiglia «SUBENTRATO il» **verdina** `#dcfce7` (era azzurrina). (2) Funzione nuova **`fondiEsauriti(p, pc, cy, yi, P, i)`**
  (accanto a `assenteAnno`): mese in cui la spesa dell'anno (mesi compilabili, `mI` del motore) raggiunge il **disponibile in euro** dell'anno (`avE`
  del motore `cP`: budget + ricevuti − ceduti + riporto); se in un anno il disponibile è 0 (libero già speso, vincolato con lo sforo che si porta
  dietro) vale l'esaurimento di un anno prima; un anno con disponibile nuovo e non esaurito lo azzera. Sotto la qualifica la scritta crimson `#DC143C`
  **«RUOLO CON FONDI ESAURITI DA MMMAA»** (il ruolo è quello scritto nel budget, il mese lo calcola l'app; classe `uso-fondi-esauriti`). (3) I mesi
  **dopo** quello dell'esaurimento, se **vuoti**, sono grigi `#e2e8f0` non compilabili con **«FONDI DEL RUOLO ESAURITI»** (classe
  `uso-cella-fondi`); un mese che ha già ore resta com'è (si vede lo sforo); si riapre da solo se il disponibile aumenta. (4) **Solo l'ultimo
  incaricato**: chi è cessato con un subentrante (`subentranteDi`) non ha né scritta né celle; chi è cessato senza subentrante le ha solo se i fondi
  sono finiti entro il mese della cessazione. **Nessun calcolo né dato toccato** (legge il motore). ⚠️ Diciture di Christian; scritti da Claude i
  suggerimenti. ⚠️ Scelta di Claude: il mese dell'esaurimento resta compilabile, si bloccano i mesi dopo. **Provato**: `collaudo/uso-ver166.cjs`
  **14/0** (confronto con la ver165 in `/uso165/`; libero, vincolato, anno dopo, ore già scritte oltre i fondi, cessato con e senza subentrante); batteria USOINT 22 script a zero falliti. La scritta compare anche su chi è già segnato «FINE INCARICO PER ESAURIM. €» (lasciata così col «Nu\*»).
- 🩶 **ver165 (09/12/2026, Christian: «se un lavoratore non è presente in una annata …» → «puoi lasciare ma metti tutti i mesi/anno in grigiolino
  ineditabile. inoltre, per ogni persona, nei fogli anni, scrivi sempre data di avvio, subentro e cessazione» → «ogni anno metti tutti indicandone
  qualifica, data di avvio o di subentro, data di cessazione; e nei mesi di non presenza va tutto reso grigiolino e ineditabile»)**: vista MESI.
  Tutte le persone restano in ogni anno. Funzione nuova **`assenteAnno(p, anno)`** (accanto a `cessFase`): vero se la persona è cessata in un anno
  prima o subentra in un anno dopo; allora i 12 mesi e il «€/ora eff.» sono grigi `#e2e8f0` «—» non compilabili (suggerimento «… nel ‹anno› non è
  in servizio …»). I **mesi dopo la cessazione** dell'anno della cessazione passano dal rosa `#fbe4e4` al **grigio** (stessi colori dei mesi prima
  del subentro, che erano già grigi). Sotto il nome, al posto del solo ruolo: **«Qualifica: RUOLO (inquadramento)»** (classe `uso-qual-op`) e
  **«AVVIATO il gg/mm/aaaa»** (inizio del lavoro, per il titolare iniziale) oppure **«SUBENTRATO il gg/mm/aaaa»**, poi **«CESSATO il gg/mm/aaaa»** oppure **«MAI CESSATO»**,
  in pastiglie: AVVIATO azzurro `#bfdbfe` (`uso-pill-avv`), SUBENTRATO azzurrino `#e0f2fe` (`uso-pill-sub`; verdino dalla ver166), CESSATO rosso tenue `#fde8e8`
  (`uso-pill-cess`), MAI CESSATO senza sfondo (`uso-pill-mai`; scelta di Claude) (classe della riga `uso-date-op`; diciture e colori di Christian:
  «no. le diciture sono: AVVIO il …, SUBENTRATO il …, CESSATO il …», «AVVIATO il», «se non è mai cessato scrivi MAI CESSATO. AVVIATO IL abbia
  sfondo azzurro, CESSATO IL abbia sfondo rosso tenue; SUBENTRATO il abbia sfondo azzurrino»).
  **Solo vista**: nessun dato, calcolo o export toccato; le voci dei beni/servizi cessate restano rosa. ⚠️ Diciture nuove, scritte da Claude:
  «Qualifica:» e i suggerimenti. **Provato**: `collaudo/uso-ver165.cjs` **16/0** (confronto con la ver164 in `/uso164/`, 1500 e 390px); batteria USOINT a zero falliti (`uso-ver164` P01: la data della targhetta ora si legge dal file; `uso-ver148` e `uso-ver158` V10: la riga delle date sta a parte; attese aggiornate, non aggirate).
- 👆 **ver164 (05/12/2026, Christian: «Quando apro Riepilogo operatori in usoint compare di default [il primo in ordine alfabetico] … Servirebbe che
  ciò non accada, ma ci sia un'eventuale pulsantiera subito, da cui agire»; su `main` dal 05/12/2026: «Nu\*»)**: il **Riepilogo operatori** si apre **senza nessuno scelto**: la tendina dice
  «— scegli un operatore —» e al posto della scheda c'è «Scegli un operatore: tocca il suo nome.» con la **pulsantiera** (classi `uso-pulsp`,
  `uso-sceglip`, `uso-pulsp-b`): «👥 TUTTE LE PERSONE» e un pulsante per ogni nome, in ordine alfabetico. Toccando un nome si apre la sua scheda come
  prima; la tendina resta. `cur`/`curK` non ripiegano più sulla prima persona. Senza nessuno scelto il pulsante «📄 Excel» non compare (prima non
  faceva niente). L'import da Dipendenti e il 💾 delle ore lavorate non cambiano. ⚠️ Diciture nuove, scritte da Claude: «— scegli un operatore —»,
  «Scegli un operatore: tocca il suo nome.», «👥 TUTTE LE PERSONE» (come la voce della tendina). **Provato**: `collaudo/uso-ver164.cjs` **14/0**
  (confronto con la ver163 in `/uso163/`, 390px, 0 errori).
- ⚠️ **ver163 (04/12/2026, proposta I1 del collaudo integrato del 04/12, Christian: «I1 e I3 ok, I2 no»; su `main` dal 05/12/2026: «Nu\*»)**: nella **Home**, sotto i due pulsanti, un
  avviso giallo (classe `uso-avviso-lav`, componente `AvvisoLavorate`) quando Dipendenti è stato salvato (`cedOreAgg` del suo documento) **dopo**
  l'ultimo aggiornamento delle ore lavorate fatto qui: «⚠️ Le ore lavorate di USOINT potrebbero essere vecchie. Dipendenti è stato salvato il … , dopo
  l'ultimo aggiornamento delle ore lavorate fatto qui (il …). Apri il Riepilogo operatori: le ore si rileggono da sole; se sono cambiate premi 💾 Salva
  ore lavorate.» col pulsante **«👥 Apri il Riepilogo operatori»**. L'ultimo aggiornamento è il marcatore **`uso-lav-dip`** (chiave di servizio di questo
  browser, **fuori dal backup e dal cloud** come `uso-import-orig`; `lavDipLeggi`/`lavDipScrivi`): si scrive al **💾 Salva ore lavorate** e quando
  l'import non trova niente da cambiare (ref `_cedAggRef`). Solo lettura del documento di Dipendenti con l'accesso «dip» già fatto (configurazione
  `AVV_DIP_CFG`, copia di `_dipCfg`, che resta dentro `RiepilogoPersone`); senza accesso, senza `cedOreAgg` o con la lettura caduta: nessun avviso.
  **Le ore non si salvano da sole** (decisione della ver132). ⚠️ Su un altro computer il marcatore non c'è: l'avviso compare finché non si apre il
  Riepilogo una volta. ⚠️ Diciture nuove, scritte da Claude: l'avviso e il pulsante. **Provato**: `collaudo/uso-ver163.cjs` **22/0** (confronto con la ver162 in
  `/uso162/`; 3 giri con ore cambiate, Dipendenti risalvato senza ore cambiate, senza accesso «dip», 390px). 🐞 Trovato dalla prova e corretto prima
  del salvataggio: la prima stesura chiamava il marcatore come una variabile già esistente (`_dipAggRef`) e l'abbinamento delle persone si rompeva
  (controllo H01b). Batteria USOINT e collegamenti rieseguiti a zero falliti.
- 🗂️ **ver162 (28/11/2026, Christian: «2b» dopo l'esempio VERDI/ROSSI; su `main` dal 28/11/2026: «Nu\*»)**: le annualità vuote = totale sulla prima annualità
  (ver160) valgono anche per le righe **cessate** (personale e beni/servizi), purché non abbiano passato ore col sistema vecchio. Funzione nuova
  **`cessLibero(r, L)`**: vero se la riga non è cessata, oppure se non ha nessun `trasf` senza `eur` (trasferimento in ore registrato) e nessun'altra riga
  della stessa sezione (`L`) ha `recBlk` (ore/importi ricevuti col sistema vecchio). `annAutoP(p,P)` / `annAutoB(b,B)` prendono un secondo argomento
  facoltativo (la sezione); senza, un cessato entra solo col segno `_annOk:true` (lo mette il Riepilogo operatori su una copia, mai salvato). Usate al
  caricamento del lavoro, in `uP`/`uB` (Ore tot./Importo che cambiano) e nel Riepilogo operatori. Il caso ROSSI (ore passate col sistema vecchio) resta
  escluso: le ore non contano due volte. **Sui dati veri nessun numero cambia** (nessuno degli 11 cessati ha le annualità vuote; e2e 252/252).
  **Provato**: `collaudo/uso-ver162.cjs` **8/0** (confronto con la ver161 in `/uso161/`); `uso-ver160` A01-A06 aggiornati (la riga cessata BETA,
  senza passaggi, ora entra); batteria USOINT 31 gruppi a zero falliti; `audit-formule` 0 differenze. ⚠️ Non provato a video il Riepilogo operatori
  con un cessato a annualità vuote mai salvato (caso assente nei dati veri).
- ⛔ **ver161 (28/11/2026, Christian: «3, scatti!» sull'allarme «sforato» negli anni senza budget; su `main` dal 28/11/2026: «Nu\* per mettere la ver161
  online e su main»)**: nel lavoro **vincolato** il ⛔ scatta anche quando si spende in un anno che non ha budget (né ore/importo nell'annualità né euro
  ricevuti) e non resta niente dall'anno prima. Motore: `cP` `ov=vin&&(oA>0||ricY>0||oE>0.005)&&…`, `cB` `ov=vin&&(iA>0||iE>0.005)&&iE>iD`. Il riquadro
  «Stato» della vista mesi (`StsP`, `StsB`) mostrava solo «R: …» grigio negli anni senza budget: ora mostra il ⛔ quando c'è (`(yc.oA<=0&&!yc.ov)`).
  ⚠️ Se l'anno prima avanza qualcosa, il riporto copre la spesa e il ⛔ non compare (giusto). Nel **libero** niente cambia. **Sui dati veri nessun numero
  e nessun ⛔ cambia.** **Provato**: `collaudo/uso-ver161.cjs` **10/0** (confronto con la ver160 in `/uso160/`); batteria USOINT 30 gruppi a zero falliti;
  `audit-formule/prop158.cjs` (ricalcolo indipendente `indip.cjs` aggiornato) 0 differenze; dati veri 0 differenze.
- 📅 **ver160 (28/11/2026, Christian: «quando tutte le annualità di una riga sono vuote, il totale vale come se fosse scritto sulla prima annualità,
  e lo mostra in grigio» e «l'allarme «sforato» scatta sempre»; su `main` dal 28/11/2026 insieme alla ver159: «Nu\* per pubblicare ver159 e ver160 sul sito e su main»)**:
  1. **Annualità vuote = totale sulla prima annualità.** Funzioni nuove `annVuote`, `annAutoP(p)` (riga NON cessata, Ore tot. > 0, annualità tutte 0),
     `annAutoB(b)` (beni: Importo > 0), `annPrima`. Il motore (`cP`, `cB`) usa il totale sulla prima annualità per quelle righe (vale anche fuori dalla
     scheda, es. Riepilogo operatori); aprendo il lavoro il totale si scrive sulla prima annualità col segno `aAuto:true` (resta in memoria finché non si
     preme 💾) e la cella è **grigia** («Automatico: … Doppio clic per scriverle a mano.»). Cambiando Ore tot./Importo la cella automatica segue; scrivendo
     un'annualità, col «⇥ spalma» o col doppio clic il segno si toglie. ⚠️ **Le righe cessate restano fuori**, di proposito: annualità a 0 su un cessato
     possono voler dire ore cedute col sistema vecchio, e rimettergli il totale lo conterebbe due volte. Vale anche nei vincolati con più anni.
     **Sui dati veri** (dopo la conversione della ver159): Previsto per anno = Previsto del progetto in 8 lavori su 8 (uno a 0,07 € per un'annualità
     scritta 18,33 invece di 18,3333).
  2. **«Sforato» scatta sempre**: tolta la soglia di 1 € della ver159 (punto 2), si torna al conto al centesimo della ver158.
  3. **Subentrante giusto anche con la stessa persona cessata su due voci** (trovato guardando l'anteprima sui dati veri): `subentranteDi` cercava il
     primo subentrante col nome del cessato (`subentroDi`) o, per i dati di prima, con la data del giorno dopo; con la stessa persona cessata su due voci
     e due subentranti dallo stesso giorno, tutte e due le righe prendevano il primo. Ora, a parità, vale la stessa voce. **Provato**:
     `collaudo/uso-ver160b.cjs` (confronto con la ver159).
  4. **«⇥ spalma» su un'annualità automatica non chiede conferma** (le ore le aveva messe l'app, non l'utente): trovato da `uso-a01-budget` D15.
  **Batteria sulla ver160**: `uso-a01-*`, `int-a01`, `uso-cess`, `uso-ver139…160`, `uso-ver158b`, `uso-ver159b`, `uso-ver160b` a zero falliti;
  `audit-formule/prop158.cjs` 0 differenze; dati veri 252/252.
  ⚠️ Dicitura nuova, scritta da Claude: il suggerimento della cella automatica. **Provato**: `collaudo/uso-ver160.cjs` (confronto con la ver159 in
  `/uso159/`); `uso-ver159.cjs` V13 aggiornato (0,47 € oltre = ⛔); `audit-formule/indip.cjs` con la regola delle annualità vuote; dati veri 252/252.
- 🔁 **ver159 (28/11/2026, V Formule App sui dati veri e risposte di Christian «voglio un sistema uniforme» → «1 sì, 2 libero, 3 LOMB, 4b,
  5 sì, 6 sì», e «quando imposto il subentro sbiadisci la cella»; su `main` dal 28/11/2026 insieme alla ver160)**:
  1. **Passaggi di ore del sistema vecchio portati nel sistema nuovo** (una regola sola per tutti i progetti: chi cede tiene le sue ore di budget,
     chi subentra riceve euro e li spende al proprio costo orario). Prima della ver149 il passaggio spostava ORE: il cedente perdeva annualità e il
     subentrante riceveva ore in `aOre` con `recBlk` (ore + % d'origine) e `budgetRic`, spesso con €/ora di budget 0. Dalla ver156 quelle ore valevano
     0 € (residui negativi) e il Previsto per anno perdeva il loro valore (in un lavoro vero la somma degli anni era 6.470,74 € sotto il totale; questo
     c'era già nella ver153). Funzioni nuove `vecchiPassaggi(P)` (si converte solo se UN cessato dello stesso lavoro torna esatto: euro ricevuti = ore ×
     suo €/ora entro 5 centesimi, a parità la stessa voce, e sue annualità + ore = sue Ore tot. entro 0,01 h; altrimenti «Da sistemare a mano» col
     motivo) e `convertiPassaggi(d)` (al cedente: ore rimesse nelle annualità e `trasf {k, a, imp, ore, il:"", eur:true, conv:true}`; al subentrante:
     `aOre` a 0, `ricEur[anno]`, `ricBlk [{imp, Iorig}]` con la % calcolata come `trasferisciEuro`, `recBlk []`, `ricevute 0`, `budgetRic 0`,
     `subentroDi`). Nel riquadro «Riassegnazione residui» c'è «🔁 Passaggi di ore fatti col sistema vecchio» con l'elenco e il pulsante
     **«🔁 Converti nel sistema di oggi»** (conferma che elenca i passaggi; definitiva solo col 💾). **Sui dati veri** (backup del 28/11, nel Drive):
     6 passaggi convertibili in 3 lavori, 4 righe da sistemare a mano; costi e finanziato **identici** in tutte le righe; Previsto per anno = Previsto
     del progetto nei tre lavori; un residuo passa da −48,75 h a +84,69 h.
  2. ~~**«Sforato» ignora gli scarti sotto 1 €** (4b)~~ — **tolto nella ver160** prima della pubblicazione (Christian: «l'allarme «sforato» scatta
     sempre»).
  3. **Date nel fuso locale** (5): funzione `dLoc` per «AAAA-MM-GG» in `calcCY`, `cessFase`, `isMeseCessato`, `isMesePreSubentro` e nelle date della
     Home. Prima `new Date("2024-05-01")` era in ora UTC: con un fuso americano un lavoro da maggio apriva aprile e la cessazione slittava di un mese.
  4. **Rettifiche del finanziamento col Tariffario** (6): `debtAdj` e il pulsante dell'anticipo valutano le voci con `applyTar`, come il resto
     dell'app (prima senza: con un Tariffario diverso dal costo dell'anno l'anticipo era sbagliato; sui dati veri non cambiava niente).
  5. **Subentro già impostato sbiadito** nel riquadro Riassegnazione (tendina, «dal», data e «✔ Imposta subentro» a opacità 0,45; scegliendo un
     altro nome torna normale).
  ⚠️ Diciture nuove, scritte da Claude: il riquadro dei passaggi vecchi, il pulsante, la domanda, i motivi «da sistemare a mano», il suggerimento
  della tendina sbiadita. **Provato**: `collaudo/uso-ver159.cjs` (confronto con la ver158 in `/uso158/`); `audit-formule/reale-conversione.cjs` e
  `reale-e2e-reale.cjs` sul backup vero (252/252, anche dopo la conversione); `rett159.cjs` (anticipo col Tariffario: ver159 24/24, ver158 3 diversi).
  **Risposte 2 e 3**: per due lavori l'elenco della Home era rimasto indietro rispetto al lavoro (vincolo e titolo); i valori giusti sono quelli del
  lavoro, e l'elenco si riallinea aprendo il lavoro e premendo 💾 (lo fa `save` dalla ver139/140).
- ↕️ **ver158 (28/11/2026, Christian: «Graficamente, nella vista mesi, ove vi sono i nominativi, incolonna le scritte interne alla cella,
  abbassando notevolmente l'interlinea»; su `main` dal 28/11/2026 con le ver154-158: «Nu\* dalla ver154 alla ver158»)**: solo aspetto, righe del personale della vista MESI.
  Nominativo: nome, etichetta della cessazione («CESSAZ. CON SUBENTRO 31/05») e ruolo **uno sotto l'altro** (prima l'etichetta stava accanto
  al nome) con interlinea 1, e il **nome in grassetto** (Christian: «Graficamente metti i nomi in grassetto»; peso 800, era 600); «Ore max»: numero, «−X h» e «da togliere» su righe proprie dentro la cella (prima uscivano a destra sulla
  colonna dopo); «€/ora eff.»: i cambi «dal mese» e il pulsante «⇢ dal mese…» sotto la casella (nella ver157 il pulsante si sovrapponeva a
  «Ore max»); celle dei mesi: € / f / c con interlinea 1 (era 1,2). Christian: «Aumenta … i punti del font nelle celle delle ore … e nelle celle che contengono
  l'importo orario»: ore dei mesi da 10 a **13px** (casella da 48 a 58px, così «120,50» ci sta), «€/ora eff.» (casella gialla e grigia) da 9 a **12px**, il lucchetto del Tariffario da 9 a
  **11px** (va a capo dentro la cella), «€/ora prev.» da 10 a **12px**. Misure dei caratteri, colori, diciture, dati e calcoli invariati.
  Misurato: righe da 57-58 a 55-56px.
  🔒 **Celle certificate ✓ bloccate** (Christian: «La cella certificata con la spunta deve essere difficilmente modificabile, per evitare
  errori»): nella vista MESI una cella di ore (personale) o di importo (beni/servizi) con la ✓ non è più una casella: è grigia col bordo verde e
  mostra il valore (`certBox`). **Doppio clic** → «La cella di ‹MES› ‹anno› (‹nome›) è certificata ✓ ed è bloccata per evitare errori. Per
  correggerla devo togliere la certificazione ✓ (dopo la potrai rimettere). Procedo?» → OK toglie la ✓ (`togliCert`) e la cella torna
  scrivibile col valore di prima; Annulla non cambia niente. Il clic sulla ✓ per toglierla chiedeva già conferma (invariato).
  🧮 **Simulatore di spalmatura** (conseguenza della ver157): le ore simulate si valutano col costo del mese (`meta.rateM`, dai `rM` del
  motore), anche nell'Excel del simulatore; con un costo unico è lo stesso numero di prima. Misurato: 5 h a GEN (10 €) + 5 h a LUG (15 € dal
  LUG) = € 125,00 (ver157: € 100,00).
  🔎 **V Formule App (28/11/2026, Christian: «Sulla webapp Usoint … U v formule app*»)**: trovato e corretto **un** difetto, nato con la ver157.
  Con un costo che cambia «dal mese», le **ore che restano** (`oR` del motore) si contavano sulle ore (disponibile ÷ costo di fine anno − ore
  fatte) e non sugli euro: nell'**Excel dell'anno** la colonna «Res.€» (`oR × costo`) diceva **−1.200 €** mentre a video il residuo era
  **−600 €**. Ora `oR = euro rimasti ÷ costo di fine anno` (decisione A4 di Christian; con un costo unico è lo stesso numero di prima, misurato su
  3.000 casi) e l'Excel scrive in «Res.€» lo stesso residuo della vista mesi (`resEuroCalc`). Prove dell'audit in `collaudo/audit-formule/`:
  `prop158.cjs` (motore contro ricalcolo indipendente `indip.cjs` + proprietà, ~5.000 casi, 0 differenze; tre mutazioni del motore scoperte),
  `e2e158.cjs` (30 progetti casuali aperti nell'app: riepilogo per anno, previsto, consuntivo, saldo, 720/720), `excel158.cjs` (8/0).
  📏 **Vm\* di Christian prima del «main»** («nel box materiali non sono mai scritti importi orari … lì gli importi arrivano anche a 4 cifre
  più due decimali»): le misure più grandi (ore 13px, €/ora 12px) valgono **solo per il personale**; le celle dei **beni/servizi** restano a
  10px, larghe 66px, come nella ver153. Misurato con `collaudo/uso-ver158b.cjs` **8/0** a 1500 e 390px: 9.999,99, 1.234,56 e la cella
  certificata ✓ stanno nella cella; nel personale 150,50 · 999,99 · 88,25 (13px) e 123,45 €/ora (12px) pure. ⚠️ Un importo a **5 cifre**
  (99.999,99 in un mese) sporge di 1px: **identico alla ver155**, non toccato.
  ⚠️ Diciture nuove, scritte da Claude: la domanda e il suggerimento della cella certificata. **Provato**: `collaudo/uso-ver158.cjs` **14/0**
  (confronto con la ver157 in `/uso157/`); batteria USOINT sulla ver158 a zero falliti (`uso-a01-*`, `int-a01`, `uso-cess`, `uso-ver139…157`);
  `audit-formule/unit.cjs` superati; motore identico alla ver156 senza cambi «dal mese» (3.000 casi). ⚠️ **Attese aggiornate, non aggirate**:
  `uso-a01-budget` D19 e `uso-ver139` cercano la casella delle ore larga 58px (era 48).
- 📅 **ver157 (27/11/2026, audit delle formule A5 A6, Christian: «il cambio vale dal mese (più semplice)», «il Tariffario non tocca più i
  mesi già lavorati prima del cambio. Meglio ancora, lo risolve A6»; «Ok ver156, procedi con ver157»; su `main` dal 28/11/2026 con le ver154-158: «Nu\* dalla ver154 alla ver158»)**:
  1. **Costo orario che cambia dal mese** (dato nuovo nella riga del personale **`eurDal`** = `[{yi, m, eur}]`): vale dal mese `m` dell'anno
     `yi` in poi, **anche negli anni dopo**, finché un anno non ha il suo costo scritto (`eurA`) o un cambio successivo. Funzione **`rateM(p,yi,m)`**
     = costo del mese. Nella vista MESI, sotto «€/ora eff.»: pulsante **«⇢ dal mese…»** (chiede costo e mese, di serie il mese di oggi
     nell'anno in corso) e l'elenco dei cambi dell'anno «dal LUG € 15,00 ✕» (la ✕ chiede conferma). Il doppio clic sulla casella grigia ora
     apre la stessa domanda (prima metteva un costo per tutto l'anno). La casella grigia mostra il costo di gennaio, anche se arriva da un
     cambio dell'anno prima. La casella gialla del costo dell'anno (`eurA`) resta com'era.
  2. **Motore `cP`**: il costo dell'anno è la somma mese per mese (ore × `rateM`); il finanziamento si consuma in euro; le ore che restano
     si contano col costo di fine anno (`rFine`); nell'anno `rM` (12 costi) e `mI` per mese. **Con un costo unico i numeri sono identici
     alla ver156** (misurato: 3.000 casi casuali, zero differenze su ore, costi, finanziato, residui, sforato, totali).
  3. **Tariffario** (A5): scrivendo un costo l'app chiede **da quale mese** vale (di serie il mese di oggi nell'anno in corso, gennaio negli
     altri); si salva `{eur, dal}` (numero se vale da gennaio, come prima) e sotto la casella compare «dal SET»; nel progetto il lucchetto dice
     «🔒 € 18,00 dal SET» e i mesi prima restano col costo di prima. Il cambio del Tariffario vale **solo per quell'anno** (`solo:true`). I
     costi già scritti nel Tariffario (numeri) valgono tutto l'anno, come prima. Funzioni `tarV`, `tarDal`, `centralDal`.
  4. **Le celle dei mesi** (costo € sotto le ore) e l'**Excel** usano il costo del mese. ⚠️ Corretto di conseguenza un difetto di prima: la
     cella del mese **non** guardava il Tariffario (misurato sulla ver156: Tariffario 18 €/h, cella «€ 200,00» a 10 €/h mentre il riepilogo
     contava 360). Nella colonna «Ore max» le «h da togliere» si contano dagli euro sforati ÷ costo di fine anno (con un costo unico è lo
     stesso numero di prima).
  ⚠️ Diciture nuove, scritte da Claude: «⇢ dal mese…», le due domande, gli avvisi, «dal ‹MES› € …», la frase aggiunta in cima al Tariffario.
  **Provato**: `collaudo/uso-ver157.cjs` **19/0** (confronto con la ver156 in `/uso156/`); `audit-formule/motore.cjs` ora estrae anche
  `rateM`, `tarV`, `tarDal`; `audit-formule/unit.cjs` tutti superati. ⚠️ **Attese aggiornate, non aggirate**: `uso-ver141` (il Tariffario chiede
  il mese: si risponde 1) e `uso-ver155` E03 (il doppio clic sul costo grigio ora fa un cambio «dal mese»).
- 💶 **ver156 (27/11/2026, audit delle formule A2 A3 A4 A7 A8, decisioni di Christian: «il «Previsto» resta sempre quello del budget
  approvato. Chi va via e chi arriva non lo cambia mai», «a Luca arrivano i 500 €. Le sue ore si calcolano quando scrivi il suo costo orario
  nella vista mesi», «l'allarme guarda gli euro», «ok l'avviso», «se io dico che Gino cessa al 30/06/26 e subentra Mario, Mario è assodato
  che sia dal 1/7»; su `main` dal 28/11/2026 con le ver154-158: «Nu\* dalla ver154 alla ver158»)**:
  1. **Il «Trasferisci» passa EURO, non ore** (`trasferisciEuro`): nel cedente si registra `trasf {k, a, imp, ore, il, eur:true}` e le sue ore
     di budget (`aOre`) **non cambiano**; nel destinatario `ricEur[anno]` += euro e `ricBlk` [{imp, Iorig}] (la % di finanziamento del
     cedente). Le ore del destinatario = euro ÷ **il suo** costo orario della vista mesi (`eurA`, poi `eur`); senza costo orario «riceve € …:
     le ore si vedranno quando scrivi il suo costo orario nella vista mesi». Il **Previsto** dell'anno (quota Committente) non cambia più.
  2. **Residui e «sforato» in euro** (motore `cP`): per anno `iAlloc` = ore di budget × costo di budget + euro ricevuti − euro ceduti; `avE` =
     iAlloc + riporto (in euro); residuo `resE` = avE − speso; **sforato** se lo speso supera avE; le ore che restano = euro rimasti ÷ costo
     orario dell'anno; tetto del finanziato `finMax`. Il riquadro Riassegnazione mostra il residuo in euro con le «ore non lavorate» come
     indicazione. ⚠️ **Il finanziato, i costi e il consuntivo non cambiano** quando non ci sono trasferimenti né costi dell'anno diversi da
     quelli di budget (misurato contro la ver155).
  3. **Data di subentro automatica** (A8): è sempre il **giorno dopo la cessazione**, grigia; spostando la cessazione si sposta anche il
     subentro (con avviso); a chi è già subentrante il «Trasferisci» non richiede il subentro. **A7**: se nei dati di prima la data non è il
     giorno dopo, avviso «⚠ La data di subentro di … non è il giorno dopo la cessazione …» col pulsante **«Allinea»**.
  ⚠️ **Trasferimenti fatti in ore prima della ver156** restano come sono (ore in `aOre`/`budgetRic` del destinatario). ⚠️ Diciture nuove,
  scritte da Claude: i messaggi del Trasferisci, l'avviso A7, «Allinea», «+€ … @ …%», le note del riquadro. **Provato**:
  `collaudo/uso-ver156.cjs` **21/0** (confronto con la ver155 in `/uso155/`). Batteria sulla ver156 a zero falliti: `uso-a01-base` 36 ·
  `budget` 41 · `riep` 48 · `dati` 33 · `graf` 50 · `int-a01` 20 · `uso-cess` 16 · `uso-ver139…155`. ⚠️ **Attese aggiornate, non aggirate**:
  `uso-a01-riep` (le ore da Dipendenti sono grigie dalla ver155: si correggono col doppio clic), `uso-ver149` (data di subentro automatica),
  `uso-ver152`/`153`/`155` (il Trasferisci passa euro: «€ 3.800,00 ric.», `ricEur`, «+€ … @ …%»).
- ▦ **ver155 (27/11/2026, Christian: «quando non devo compilare io ma le cose sono automatiche, non lasciare mai le celle gialline» e
  «le cose che non sono da compilare non vanno mai in giallino, anche se potrei farlo»; su `main` dal 28/11/2026 con le ver154-158: «Nu\* dalla ver154 alla ver158»)**:
  caselle con un valore messo dall'app **grigie** (funzione `grAuto`, stesso grigio della ver152):
  1. **Budget ric.€** del subentrante (budget): grigia, mostra `budgetRic` oppure, se è 0, la somma degli importi `trasf` registrati dai
     cedenti verso quel nome (`ricDaTrasf`, ver149); «—» per i trasferimenti di prima della ver149. Solo a video: il motore non cambia.
  2. **€ Finanz.** di personale e beni: grigia col cofinanziamento «unico per tutte le voci» (`cofAttiva`); con «diverso per ogni voce»
     resta scrivibile.
  3. **€/ora eff.** della vista mesi: grigio quando è quello del budget (`eurA` dell'anno vuoto ed `eur` > 0); **doppio clic** → domanda
     col costo dell'anno (`uPEA`). Il subentrante senza costo orario resta da compilare (giallo/rosso come prima).
  4. **Lavorate** del Riepilogo operatori: grigie per chi è in Dipendenti (provenienza `uso-import-orig` dell'import, anche non salvata),
     mesi vuoti compresi; restano gialle per chi non è in Dipendenti o dove c'è un numero scritto a mano; **doppio clic** per correggere.
  ⚠️ Diciture nuove, scritte da Claude: i suggerimenti delle caselle grigie e le due domande del doppio clic. **Provato**:
  `collaudo/uso-ver155.cjs` **12/0** (confronto con la ver154 in `/uso154/`).
- 💶 **ver154 (27/11/2026, audit delle formule, anomalia A1; Christian: «a1, è corretto perché il finanziatore non mette mai più
  dell'impegnato»; su `main` dal 28/11/2026 con le ver154-158: «Nu\* dalla ver154 alla ver158»)**: nel riquadro **CONSUNTIVO FINALE** il «Finanziato che ti spetta» era
  speso − tua quota **senza tetto**: con lo speso oltre il budget superava la quota del Committente (misurato: budget 2.000 €, Committente
  1.600 €, speso 3.250 € → saldo **2.850 €**, mentre nella stessa pagina «Quota Committente», «Speso finanziato» e «Da fatturare ancora»
  dicevano 1.600 €). Ora `finSpetta` si ferma a `finMaxCom` = totale progetto − quota tua prevista, e compare la riga rossa «⚠ Lo speso
  supera il budget: il Committente non mette mai più dell'impegnato (€ …). La parte oltre (€ …) resta a tuo carico, insieme alla tua quota.»
  Sotto il budget e a budget pari **nessun numero cambia** (misurato contro la ver153). Nessun altro calcolo toccato. ⚠️ Dicitura nuova,
  scritta da Claude: la riga rossa. **Provato**: `collaudo/uso-ver154.cjs` **8/0** (confronto con la ver153 in `/uso153/`; con acconti:
  1.600 − 500 = 1.100; fatturato 2.000 → «HAI GIÀ FATTURATO IN PIÙ» 400). Gli script dell'audit stanno in `collaudo/audit-formule/`.
- ✋ **ver153 (27/11/2026, Christian: «se opto per la fine dell'incarico di una persona, mi si propone comunque la tendina con i possibili
  subentranti, cosa non possibile, quindi ingannevole» e «Rendi grigie, per i subentranti, anche le caselle delle annualità»; su `main` dal 27/11/2026
  insieme alla ver152: «Nu\*»; la riga dei residui col «→ destinatario Trasferisci» resta, Christian: «Lasciarla: il residuo si può dare a
  qualcun altro»)**:
  1. Riquadro Riassegnazione: con **«FINE INCARICO PER ESAURIM. €»** non c'è la riga «↳ Subentra: [tendina] dal …»; al suo posto «Nessun
     subentrante: l'incarico finisce per esaurimento degli importi.»; se un subentrante risulta ancora legato, «⚠ Risulta ancora un subentrante:
     NOME dal … [Togli]». Dopo «Trasferisci» `proponiSubentro` **non** chiede il subentro (`cessTipo==="esaur"`). Con «CESSAZ. CON SUBENTRO» o
     senza tipo tutto come prima. ⚠️ Le righe dei residui col loro «→ [destinatario] Trasferisci» restano (in attesa di decisione).
  2. Budget: per i subentranti (stessa regola della ver152: data di subentro o trasferimento ricevuto, senza ore proprie scritte a mano) anche le
     **caselle delle annualità** sono grigie e non scrivibili, con le ore che vi ha scritto il trasferimento.
  ⚠️ Diciture nuove, scritte da Claude: le due frasi del punto 1 e il suggerimento delle annualità. **Provato**: `collaudo/uso-ver153.cjs`
  **13/0** (confronto con la ver152 in `/uso152/`).
- ▭ **ver152 (27/11/2026, Christian: «le celle gialline ci sono! Mi ingannano e mi portano a scrivere» → «Ore tot. e € Finanz.»; su `main` dal
  27/11/2026 insieme alla ver153: «Nu\*»)**: nel PERSONALE — Budget, per chi **subentra** (ha la data di
  subentro o ha ricevuto un trasferimento) **«Ore tot.»** è una casella grigia non scrivibile con «da trasf.» o le ore ricevute («190,00 ric.»)
  e **«€ Finanz.»** è grigia «—»; il suggerimento spiega che le ore arrivano dal «Trasferisci» e che scritte lì si sommerebbero al budget.
  «€/ora» resta giallina (serve al trasferimento; dopo il trasferimento con Ore tot. a 0 resta il «—» di prima). Se in una di queste righe c'è
  già un numero scritto a mano (Ore tot. > 0) la casella resta scrivibile con un **⚠**. Nessun dato o calcolo cambia (variabili `recS`,
  `subOn`, `subG`, `subW`, `TIT_SUB`). ⚠️ Diciture nuove, scritte da Claude: «da trasf.», «… ric.», i due suggerimenti. **Provato**:
  `collaudo/uso-ver152.cjs` **10/0** (confronto con la ver151 in `/uso151/`).
- 🔒 **ver151 (27/11/2026; su `main` dal 27/11/2026: «Lascia ver151 online»)**, due richieste di Christian:
  1. **«nelle celle ore, se confermo una cella con lo 0,00 la stessa si blocca per evitare compilazioni sbagliate»** (scelte: «Vista mesi»,
     «Doppio clic e conferma»): nella vista MESI di un anno, una cella di ore del personale o di importo dei beni/servizi in cui si **scrive** 0
     e si conferma diventa **«🔒 0,00»** grigia, non compilabile; **doppio clic** → «Sbloccare la cella di ‹MES› ‹anno› (‹nome›)? Era stata
     confermata a 0,00 …» → torna compilabile. Entrare e uscire da una cella vuota senza scrivere **non** blocca; svuotare una cella neanche.
     Dato nuovo nella riga: **`zero`** = `{ "‹anno-indice›-‹mese›": true }` (personale e beni), scritto da `zP`/`zB` insieme al valore; il
     lucchetto si vede solo se il valore è 0. `NumIn` ha la prop facoltativa `onZero` (le altre caselle non la passano). Nessun calcolo cambia.
  2. **Tipo di fine** («Diciamo: FINE INCARICO PER ESAURIM. € e CESSAZ. CON SUBENTRO», «Scelgo io ogni volta»): segnando la fine, dopo la data
     l'app chiede «Che tipo di fine è? 1 = FINE INCARICO PER ESAURIM. € · 2 = CESSAZ. CON SUBENTRO» (altro → «Scrivi 1 oppure 2.», niente
     cessazione). Campo nuovo **`cessTipo`** (`esaur` | `sub`), scritto insieme a `cessato`; si cambia anche nel riquadro Riassegnazione
     («Tipo di fine:») e con la nuova data su «CESS.» di chi è già cessato; togliendo la cessazione si toglie anche il tipo. La scritta
     (`cessEtich`) va sul pulsante del budget, nei mesi («… gg/mm» e negli anni dopo) e nel riquadro. **Dati di prima senza tipo: resta
     «CESS.»** finché non lo si sceglie. Le voci dei **beni/servizi** non sono toccate. Il blocco delle celle dopo la data è lo stesso di prima.
  ⚠️ **Diciture**: le due di Christian; scritte da Claude la domanda del tipo, «Tipo di fine:», «— da scegliere —», il suggerimento e la domanda
  del lucchetto. **Provato**: `collaudo/uso-ver151.cjs` **22/0** (confronto con la ver150 in `/uso150/`).
- ↳ **ver150 (27/11/2026, Christian, di nuovo: «fai "rientrare" nella pagina del budget i subentranti, mentre i titolari dell'incarico iniziale
  stiano a sinistra … riduci il font stringendolo al 90%»; su `main` dal 27/11/2026: «Sì, main»)**: nella ver149 il rientro non si
  vedeva, anzi: la cella «Ruolo / Nominativo» è centrata (`Cell`, `justifyContent:center`) e la riga del subentrante, più lunga per le
  etichette («+190,00 h @ …», «SUB. gg/mm»), finiva **a sinistra** del titolare (misurato: 48 contro 72px). Ora quella cella è **allineata a
  sinistra** (`justifyContent:flex-start`, solo nel PERSONALE — Budget), al posto del ✓/! di budget c'è uno spazio fisso di 17px quando
  manca (così tutti i titolari partono dallo stesso punto) e il ↳ dei subentranti è largo 28px (ruolo 204px, nome 127px). Misurato: titolari a
  50px, subentranti a 76px, con o senza etichette. Ruolo senza la spaziatura fra le lettere (era 0,2px). **Nessun dato, calcolo o dicitura
  toccati.** **Provato**: `collaudo/uso-ver150.cjs` **6/0** (confronto con la ver149 congelata in `/uso149/`).
- 🔁 **ver149 (27/11/2026, Christian: «allertami quando magari cesso una persona già cessata, ricordandomi: data già inserita e subentrante
  scelto», «fai "rientrare" nella pagina del budget i subentranti … riduci il font stringendolo al 90%», «la data di subentro chiedimela nella
  sezione apposita … Riassegnazione residui di operatori cessati, non farmela mettere in PERSONALE — Budget», «se un importo è stato trasferito,
  segna a chi e sbiadisci la parte con nome e importo»; scelte: «Solo etichetta», «Dal subentrante», «nomi e disciplina afferente», «Avvisa e
  chiede»; su `main` dal 27/11/2026: «Nu\* e main»)**:
  1. **Subentro nel riquadro «Riassegnazione residui di operatori cessati»**: per ogni cessato una riga «↳ Subentra: [operatore] dal [data]
     ✔ Imposta subentro», con la data proposta al giorno dopo la cessazione, «ora: NOME dal …» e «Togli». Campo nuovo nel subentrante
     **`subentroDi`** (nome del cessato), scritto insieme a `subentro` in una sola copia dello stato (anche da `proponiSubentro` dopo un
     trasferimento). Cambiando subentrante, a quello di prima si toglie la data. Chi subentra a chi: `subentranteDi(P,i)` (prima `subentroDi`,
     poi, per i dati di prima, la data di subentro al giorno dopo la cessazione). Nel **budget** il pulsante «Sub.» è **tolto**: resta
     l'etichetta di sola lettura «SUB. gg/mm». ⚠️ Chi entra a progetto iniziato senza sostituire un cessato non ha più un modo per bloccare i
     mesi prima (scelta di Christian); un subentro già scritto su chi non sostituisce nessuno resta, e si toglie solo dai dati.
  2. **Trasferimenti registrati**: `trasferisciOre` e `trasferisciLibero` scrivono nel cessato **`trasf`** = `[{k: anno-indice | "glob", a: nome
     del destinatario, imp, ore, il: data}]`. Il cessato resta nel riquadro anche a residui trasferiti: le righe fatte sono **sbiadite**
     (opacità 0,5) con «✓ Trasferito € … a NOME il gg/mm/aaaa (N h)», e il nome con «✓ residui trasferiti». Per i trasferimenti fatti
     prima della ver149: «✓ Trasferito a NOME (subentrante) — importo non registrato» se c'è il subentrante, altrimenti «(destinatario non
     registrato)». ⚠️ Il conto dei residui e i trasferimenti **non cambiano**.
  3. **«CESS.» su chi è già cessato**: ««NOME» è già cessata il gg/mm/aaaa. Subentrante scelto: … (dal …) / Nessun subentrante scelto. Vuoi
     cambiare o togliere la data di cessazione?»; OK → nuova data (casella vuota = togliere, con un'altra conferma); se c'è un subentrante, un
     avviso ricorda che la sua data di subentro resta. Prima il clic toglieva la cessazione senza domande.
  4. **Budget**: i subentranti rientrano (↳, larghezze ridotte di 16px) e **nome** (10 → 9px) e **ruolo/disciplina** (10,5 → 9,45px) sono al 90%
     per tutte le righe del personale.
  ⚠️ **Diciture nuove, scritte da Claude**: tutte le frasi qui sopra. **Provato**: `collaudo/uso-ver149.cjs` **22/0** (confronto con la ver148 in
  `/uso148/`); `uso-cess` aggiornato al nuovo «CESS.» (16/0).
- ✂️ **ver148 (27/11/2026, Christian: «perchè me li presenti cancellati se per esempio in un anno hanno comunque lavorato anche qualche mese?
  Vedi … totalmente cancellata nell'anno 2026» → «Nu\*»; su `main` dal 27/11/2026 insieme alla ver149)**: nella vista MESI di un anno il
  nome di chi è cessato si **barra** (fondo grigio, «CESS.») **solo negli anni interamente dopo la cessazione**; nell'anno della cessazione
  il nome resta normale con l'etichetta rossa **«CESS. gg/mm»** (suggerimento «Cessato il … : fino ad allora i mesi si compilano»).
  Funzione nuova `cessFase(cessato, anno)` (0 prima, 1 anno della cessazione, 2 dopo). **Le celle bloccate non cambiano** (dal mese dopo
  la cessazione, `isMeseCessato`), né i totali, l'Excel o il budget. ⚠️ Dicitura nuova, scritta da Claude: il suggerimento dell'etichetta.
  **Provato**: `collaudo/uso-ver148.cjs` **11/0** (confronto con la ver147 congelata in `/uso147/`, anni prima/durante/dopo).
- 📏 **ver147 (23/11/2026, Christian: «In USOINT dovremmo sistemare il dislivello grafico nelle pagine dei singoli anni … è una questione solo
  grafica»; su `main` dal 23/11/2026: «main»)**: nella vista MESI di un anno le colonne dei mesi dei **beni/servizi** non stavano sotto quelle del
  **personale** (la riga marrone dopo APR spostata di 52px, perché le prime colonne sommavano 516px sopra e 464px sotto). Ora la prima
  colonna dei beni («Voce di spesa») è larga **352** invece di 300: 352+88+76 = 516 come 200+52+82+82+52+48, e le colonne dopo DIC
  sommavano già uguale (364), quindi le due tabelle hanno la stessa larghezza e restano allineate anche quando si allargano. **Una sola
  misura toccata**: nessun dato, calcolo o dicitura. **Provato**: `collaudo/uso-ver147.cjs` **10/0** (confronto con la ver146 congelata in
  `/uso146/`: GEN a 535 sopra e 483 sotto; ver147: le 13 colonne nella stessa posizione a 390 · 1280 · 1700 · 2400px e in un progetto che
  parte ad aprile, nessuno scorrimento laterale nuovo, zero errori); `uso-a01-graf` 50/0, `uso-a01-budget` 41/0, `uso-a01-base` 36/0,
  `uso-ver146` 13/0 (la targhetta ora si legge dal file).
- 🔤 **ver146 (23/11/2026, proposta P4 dell'analisi delle interconnessioni, Christian: «p4 ok»; su `main` dal 23/11/2026: «main per ver146»)**: nel budget,
  la casella del **nome dell'operatore** suggerisce mentre si scrive i nomi già presenti nelle altre app (`<datalist id="uso-nomi-op">`,
  prop nuova `list` di `In`) e, se il nome **non corrisponde a nessuno**, la casella diventa **tratteggiata arancio** con un **⚠** al
  bordo destro (titolo «Nome non trovato: …»), così si vede subito un nome scritto diverso che nel Riepilogo operatori non si abbinerebbe.
  Funzioni nuove `nomiNoti()` (memoria di 30 s) e `nomeNonTrovato(nome)`, confronto con `normA` (accenti e apostrofo finale si
  equivalgono). **Fonti, tutte in SOLA LETTURA e nello stesso browser**: la copia locale di Dipendenti (`spazioireos_reportore_v1`),
  i nomi del documento di Dipendenti letti dall'ultimo import del Riepilogo (chiave di servizio nuova `uso-nomi-dip`, che non comincia
  per «usoint»: **fuori dal backup e dal cloud**) e Collaboratori (`spazioireos_opoc`). Niente si scrive nelle altre app. Se in questo
  browser non c'è nessun nome, l'avviso **non compare**. ⚠️ La prima stesura metteva un'etichetta «⚠ nome non trovato» accanto alla
  casella: allargava la cella e spostava il ruolo della stessa riga (visto nell'anteprima), sostituita prima del commit. ⚠️ **Dicitura
  nuova, scritta da Claude** (il titolo del ⚠). **Provato**: `collaudo/uso-ver146.cjs` **13/0** (3 cicli di scrittura del nome, nome
  aggiunto in Collaboratori, nome solo nel documento di Dipendenti, dati delle altre app identici, niente nel cloud); batteria
  `uso-a01-*`, `int-a01`, `uso-ver139/140/141/145` (in `uso-ver145` la targhetta ora si legge dal file), interconnessioni b3 22/0, b7 10/0.
- 🕐 **ver145 (23/11/2026, analisi delle interconnessioni chiesta da Christian; su `main` dal 23/11/2026: «main»)**: nel Riepilogo operatori,
  accanto a «importate ✓ … ore pagate a cedolino (N mesi)», si dice ora **da quale salvataggio di Dipendenti** vengono:
  «, dall'ultimo 💾 di Dipendenti del gg/mm/aaaa alle HH.MM» (letto da `cedOreAgg`, che Dipendenti scrive a ogni 💾 dalla ver176).
  Serve a vedere se le ore a cedolino sono vecchie (Dipendenti le ricalcola solo al 💾). Senza `cedOreAgg` o con una data guasta la
  frase resta quella di prima. ⚠️ **Dicitura nuova, scritta da Claude.** Nessun numero cambia. **Provato**: `collaudo/uso-ver145.cjs`
  **9/0** (3 cicli di ↻ dopo un nuovo 💾, documento senza data, data guasta, 79,33 salvato come prima); batteria `uso-a01-*`,
  `int-a01`, `uso-ver139/140/141`, interconnessioni b3 22/0, b5 12/0, b7 10/0, tutte senza falliti.
- 📶 **ver144 (22/11/2026, su `main` dal 22/11/2026: «Main», Christian: «1,2,3 ok»; collaudo B3-19)**: l'import delle ore dai Dipendenti con la
  linea caduta diceva «Import non riuscito (permessi)». Ora «(permessi)» solo se Firestore risponde `permission-denied`; con la linea
  caduta (`unavailable`, `deadline-exceeded`, «offline») **«Import non riuscito: non c'è collegamento, riprova quando torna la
  linea.»**; il resto «Import non riuscito». ⚠️ Dicitura adattata, scritta da Claude. Nient'altro cambia. **Provato**: `ic-01-b3` 22/0
  (B3-19 superato, B3-19b nuovo coi permessi negati), batteria `uso-a01-*`, `int-a01`, `uso-ver139/140/141` tutte a zero falliti.
- 🔐 **ver143 (21/11/2026, Christian: «1, Aggiungi avviso»; collaudo B9-04)**: il 💾 **«Salva ore lavorate»** del Riepilogo
  operatori controlla il **timbro** della ver131 come gli altri salvataggi: con due schede aperte, la seconda non cancella più in
  silenzio le ore lavorate salvate dalla prima (misurato prima: 21 → 11), ma chiede «Un'altra scheda ha salvato dopo di te … (le ore
  lavorate del Riepilogo operatori)». Riuscito, scrive il timbro. ⚠️ Il timbro è **uno per tutta l'app**: dopo un salvataggio delle
  ore lavorate, un'altra scheda che salva un lavoro riceve anche lei la domanda (prudente, voluto). Nient'altro cambia.
- 🔧 **ver142 e pagina integrata rev 7 (20/11/2026, risposte di Christian al collaudo integrato: «2, Christian», «5, correggi»,
  «6, correggi»)**:
  1. **Autore «Christian»** (era «Christian Canonica») nei tre Excel e nei `meta` della pagina.
  2. **Cofinanziamento per voce salvato al centesimo**: scrivendo il finanziato, `cofin = R2(max(0, importo − finanziato))` (prima
     poteva restare 551,8249999…). Solo le due caselle «finanziato» di personale e beni; il motore non è toccato.
  3. **Le ore lavorate non salvate del Riepilogo operatori fanno scattare l'avviso alla chiusura** (`window._lavNonSalvate`, letto
     dal `beforeunload` accanto a `_dirtyKV`): così anche cambiando sezione nella pagina integrata compare la domanda del browser,
     invece di perderle in silenzio (collaudo B5-11).
  4. **Pagina integrata rev 7**: pulsante acceso, titolo e sezione ricordata si aggiornano **solo quando la nuova app si è caricata**
     (`inArrivo`, `segna`, evento `load` dell'`iframe`). Rispondendo «Resta» all'avviso dell'app, il pulsante acceso resta quello
     dell'app che si vede e ripremere la sezione scelta riprova davvero (collaudo B5-04/B5-05). Se l'app vecchia si ricarica da sé
     dopo un «Resta», l'indirizzo letto (stesso sito) non è quello scelto e non si cambia niente. Il resto (indirizzo fresco,
     nessun ricaricamento ripremendo la sezione aperta, nessuna altezza fissa) è identico.
  **Nessuna dicitura nuova.** Provato: batteria `uso-a01-*`, `int-a01-integrata`, `uso-ver139/140/141`, interconnessioni `ic-01-b5`.
- ✍️ **ENTRANDO IN UNA CASELLA DI ORE O IMPORTI, IL CONTENUTO SI SELEZIONA TUTTO** (ver141, 19/11/2026,
  **approvata da Christian e portata su `main` il 19/11/2026: «main per le tre app»**; richiesta di Christian: «consenti, quando entro in una cella per compilare le ore, che
  la precedente scritta si selezioni tutta e io ci scriva sopra»).
  - **Dove**: le quattro caselle numeriche — **`NumIn`** (budget: ore, €/ora, importi, vista MESI), **`TarIn`**
    (Tariffario costi orari), **`LavIn`** (ore lavorate del Riepilogo operatori), **`SimIn`** (simulatore di
    spalmatura). Entrando con **clic, tocco o Tab** il testo mostrato è tutto selezionato e il primo tasto lo sostituisce.
    ⚠️ **Le caselle di testo** (titoli, nomi, mansioni) **non sono state toccate**.
  - **Come**: funzione nuova **`selTutto(el)`** (sopra `NumIn`), chiamata alla fine dei quattro `onFocus`. La selezione
    si fa **dopo il ridisegno** (`setTimeout 0` + `requestAnimationFrame`), perché `onFocus` cambia il testo mostrato
    (da «120,00» a «120»); il **primo mouseup** dopo l'ingresso non la toglie (un **secondo clic** posiziona il cursore
    come sempre); al **primo tasto** la selezione si fa subito e quelle rimandate si annullano, così **chi scrive subito
    dopo il clic non perde caratteri** (trovato dalla misura: la prima stesura, con `Ctrl+A` e «10.5» battuti di
    seguito, dava «0,50»).
  - ⚠️ **Le guardie di prima sono identiche**: il segno meno non entra (né battuto né incollato), il «.» diventa «,»,
    `onBlur` e il 💾 come prima. Entrare e uscire senza scrivere **non cambia niente**. **Nessuna dicitura nuova.**
    Motore di rendicontazione ed export non toccati.
  - **Provato in esecuzione** (`collaudo/uso-ver141.cjs`, **41 controlli su 41**, zero errori di pagina), col
    **confronto diretto** sulla ver140: là il clic lasciava il cursore dentro il numero (es. «120» → «880», «21,75» →
    «21,975»), qui per tutti e quattro i componenti: selezione completa al clic e col Tab, secondo clic che posiziona il
    cursore, «34» battuto subito dopo il clic che entra intero, «-» rifiutato, `Ctrl+A` + «10.5» → «10,5», valore nuovo
    salvato col 💾 (oreT 8 · tariffa 9 · lavorate FEB 7 · simulate FEB 5).
    ⚠️ **Provato solo con Chromium** (l'unico motore nel contenitore): Safari, Firefox e i telefoni veri **non sono stati
    provati**.
  - **Batteria rieseguita sulla ver141, ZERO falliti**: `uso-a01-base` **36/0** · `uso-a01-budget` **40/0** (+1
    parziale già noto) · `uso-a01-riep` **48/0** · `uso-a01-dati` **33/0** · `uso-a01-graf` **50/0** ·
    `int-a01-integrata` **20/0** · `uso-ver139` **23/0** · `uso-ver140` **15/0** · `uso-ver141` **41/0**.
    ⚠️ In `uso-a01-lib.cjs` `contesto()` accetta ora `dsf` (densità dei pixel, per le anteprime PNG): di serie 1, come prima.
- 🔒 **IL VINCOLO SEGUE ANCHE L'ELENCO, E UNA DUPLICA ANNULLATA NON LASCIA ORFANI** (ver140,
  19/11/2026, «Sì» di Christian ai due punti segnalati dalla ver139).
  - 🟡 **1 — il vincolo 🔒/🔓.** Si cambia dentro la scheda (`upd`), ma il cartellino della Home lo
    legge da `usoint-idx`: dopo il 💾 diceva ancora «Libero» per un lavoro vincolato (e viceversa).
    **Correzione**: `save` riallinea in `usoint-idx` anche `vincolo`, come titolo (ver133) e date
    (ver139). Se niente cambia l'elenco **non si riscrive** (misurato: identico carattere per
    carattere). Cadenza e colore restano quelli dell'elenco.
  - 🟡 **2 — Duplica annullata dal timbro.** `dp` scriveva `usoint-p-<nuovo id>` (anche nel cloud)
    **prima** che `sI` chiedesse il timbro, e apriva la copia anche annullando: restava un lavoro
    **orfano** che l'elenco non conosceva. **Correzione**: `dp` chiama `timbroControlla` **per
    prima cosa**, come `cr` e `dl`; annullando non scrive niente e non apre niente. Confermando,
    `timbroMio` prende il timbro nuovo e `sI` non chiede una seconda volta (misurato: un avviso).
    ⚠️ **Conseguenza dichiarata, preesistente (ver131)**: confermando «sovrascrivi», l'elenco di
    questa scheda sostituisce quello dell'altra, quindi una copia fatta **nell'altra scheda** esce
    dall'elenco (il suo `usoint-p-` resta). È ciò che l'avviso del timbro dice; non è stato toccato.
  - **Nessuna dicitura nuova.** Motore di rendicontazione ed export non toccati.
  - **Provato in esecuzione** (`collaudo/uso-ver140.cjs`, **15 superati su 15** + 1 riga solo
    segnalata, zero errori di pagina), col **confronto diretto** sulla ver139: là, dopo il 💾,
    `vincolo` restava `false` nell'elenco e la Duplica annullata lasciava **1 orfano** in
    `localStorage` e nel cloud con la copia aperta; qui `vincolo` `true` nell'elenco e nel cloud, il
    cartellino dice «Vincolo» anche dopo il ricaricamento, torna «Libero» rimettendo LIBERO, e la
    Duplica annullata non lascia **niente** (né in `localStorage` né nel cloud) e resta in Home.
  - **Batteria rieseguita sulla ver140, ZERO falliti**: `uso-ver139` **23/0** · `uso-a01-base`
    **36/0** · `uso-a01-budget` **40/0** (+1 parziale noto) · `uso-a01-riep` **48/0** ·
    `uso-a01-dati` **33/0** · `uso-a01-graf` **50/0** · `int-a01-integrata` **20/0** ·
    `uso-ver140` **15/0**. ⚠️ In `uso-ver139` il controllo **N06b** documentava il difetto chiuso
    oggi (era solo «segnalato»): ora **pretende** nessun orfano e nessuna scheda aperta.
    **Aggiornato, non aggirato.**
- 🔄 **LA HOME E L'ELENCO NON RESTANO PIÙ INDIETRO DOPO RINOMINA E PROROGA** (ver139,
  19/11/2026, Nu\* di Christian dopo il collaudo integrale del 19/11/2026: due difetti trovati da
  `uso-a01-base` C15-C16 e `uso-a01-budget` D33/D39/D40).
  - 🟠 **1 — dopo rinomina, 💾 e ← la Home mostrava il titolo VECCHIO**, e la prima operazione
    sull'elenco (`sI`: nuovo, duplica, elimina…) riscriveva il titolo vecchio in `usoint-idx`,
    **anche nel cloud**. Dalla ver133 `save` riallinea il titolo in `localStorage`, ma lo stato
    React dell'elenco (`projects` di `App`) restava quello di prima. **Correzione**: `tornaHome`
    in `App`, passata come `onBack` a `PV`: **tornando alla Home si rilegge `usoint-idx`** da
    `localStorage`, poi `setAid(null)`.
    - ⚠️ **Conseguenza dichiarata**: se nel frattempo un'altra scheda dello stesso browser ha
      salvato l'elenco, tornando alla Home si vede il **suo** elenco. Il timbro della ver131
      **avvisa lo stesso** alla prima operazione (misurato: nessun falso avviso con una scheda
      sola, avviso giusto con due).
  - 🟠 **2 — la 📅 Proroga non aggiornava l'elenco**: la data di fine cambiava nel lavoro ma non
    in `usoint-idx`, e il **Riepilogo operatori** (che prende le date dall'elenco) non vedeva le
    ore dell'anno aggiunto (misurato: le ore del 2028 mancavano). **Correzione**: `save` riallinea
    in `usoint-idx` anche **`start` e `end`**, come il titolo dalla ver133. Cadenza, colore e
    vincolo **restano quelli dell'elenco**. Se titolo e date coincidono l'elenco **non si
    riscrive** (misurato: identico carattere per carattere).
  - 🟡 **Segnalati e NON toccati** (fuori dalla richiesta) — ✅ **ENTRAMBI CHIUSI DALLA ver140**
    (Christian: «Sì»), vedi la scheda 🔒 qui sopra:
    1. il **vincolo** (🔒/🔓) si cambia dentro la scheda, ma l'elenco della Home lo legge da
       `usoint-idx`, che resta col valore vecchio: il cartellino può dire «Libero» per un lavoro
       vincolato (stessa famiglia di difetto, non corretto). Colore e cadenza invece no: il colore
       la Home lo legge dal lavoro, la cadenza si cambia solo dalla ✏️ della Home, che scrive tutti
       e due;
    2. **Duplica annullata dal timbro** (preesistente dalla ver131): `dp` scrive il lavoro copiato
       **prima** di chiedere e lo apre comunque, lasciando un `usoint-p-<id>` che l'elenco non
       conosce (misurato su ver138 e ver139: 1 orfano). `cr` e `dl` chiedono prima, `dp` no.
  - **Nessuna dicitura nuova.** Motore di rendicontazione ed export non toccati.
  - **Provato in esecuzione** (`collaudo/uso-ver139.cjs`, **22 superati su 22** + 2 righe solo
    segnalate, zero errori di pagina), col **confronto diretto** sulla copia della ver138: là il
    titolo vecchio a video e riscritto in `localStorage` e nel cloud dopo una Duplica, e la fine
    `2027-12-31` con il Riepilogo senza 2028; qui titolo nuovo ovunque, fine `2028-12-31` anche
    nel cloud, 9 h di GEN 2028 nel Riepilogo. Non regressione: avviso titoli doppi, uscita con
    modifiche non salvate, timbro fra due schede.
  - **Batteria `collaudo/` rieseguita sulla ver139, ZERO falliti**: `uso-a01-base` **36/0** ·
    `uso-a01-budget` **40/0** (+1 parziale già noto: `cofin` non arrotondato) · `uso-a01-riep`
    **48/0** · `uso-a01-dati` **33/0** · `uso-a01-graf` **50/0** (nessuno scorrimento laterale) ·
    `int-a01-integrata` **20/0** · `uso-ver139` **22/0**.
    ⚠️ C15, C16, D33, D39, D40 **documentavano i due difetti** (erano scritti «come dovrebbe
    essere» e fallivano sulla ver138): ora passano senza modifiche. ⚠️ Le **targhette** scritte a
    mano («ver138 · 15nov26», `ver138` nei nomi dei file e nel backup) ora si leggono dal file
    dell'app (`L.VER`, `L.TARGA` in `uso-a01-lib.cjs`). `int-a01-integrata` legge la porta da
    `PORTA`. **Aggiornate, non aggirate.**
- 🧾 **LE ORE LAVORATE DEI MENSILIZZATI SONO QUELLE PAGATE A CEDOLINO** (ver138, 15/11/2026,
  Christian: «**in usoint devono andare le ore pagate come da cedolino e quelle deve leggere.
  Lascia correre le retribuite erosive**»).
  - **Come**: Dipendenti (ver176) scrive a ogni 💾 nel suo documento `cedOre = { "AAAA-MM": {
    dipId: ore } }` = ordinarie a cedolino + supplementari, per i mensilizzati da ottobre 2026.
    `_dipImport` usa **quel numero** quando c'è (`cedPub`), altrimenti somma le celle come prima
    (non mensilizzati, mesi precedenti, Dipendenti non ancora risalvato). **Nessun motore copiato
    qui**: il conto resta uno solo, in Dipendenti.
  - **Esempio**: ottobre 2026, 82,50 h rese su 27 giorni senza assenze → «Lavorate» **79,33**
    (prima 82,50) — ⚠️ **superato: dalla ver182 di Dipendenti: 82,50, perché le ore sotto
    l'orario non vengono trattenute**; con le 8 malattie del caso vero (101,50 rese) → **98,34**.
  - **A video**, accanto a «importate ✓»: «— per i mensilizzati da ottobre 2026 sono le ore pagate
    a cedolino (N mesi)». ⚠️ **Dicitura nuova, scritta da Claude.**
  - ⚠️ Le **erosive** non arrivano qui (decisione di Christian). ⚠️ I numeri vengono dall'**ultimo
    💾 di Dipendenti**: se lì si cambia qualcosa senza salvare, USOINT legge quelli vecchi.
  - **Provato in esecuzione** (`ced176`, parte B, 7/0 su 7): 79,33 al posto di 82,50; settembre e
    l'altra persona come prima; senza `cedOre` tutto come la ver137; il riquadro lo dice; zero errori.
  - **Batteria rieseguita sulla ver138, ZERO falliti nuovi**: `mxus-A` **46/1** (il «Logout» già
    noto: da solo passa) · `B` **67/0** · `C` **53/0** · `D` **34/0** · `E` **29/0** · `F` **7/0** ·
    `H` **5/0** · `ver125` **10/0** · `ver126` **7/0** · `ver129a` **13/0** · `ver129b` **17/0** ·
    `ver129c` **19/1** (l'errore di pagina della ver128 di confronto, storico) · `ver129d` **6/0** ·
    `ver129t` **3/0** · `ver130us` **18/0** · `ver131us` **19/0** · `ver132us` **46/0** ·
    `ver133us` **22/0** · `ver134us` **21/0** · `ver135us` **19/0** · `ver136us` **17/0** ·
    `ver137us` **12/0** · `ced176` **17/0** · `fix-b2` **7/0** · `g11` **13/0**.
    ⚠️ In `ver137us` la targhetta era **scritta a mano** («ver137 · 12nov26»): ora si legge dal
    file. **Aggiornata, non aggirata.** ⚠️ `mxus-G` **non rieseguito**: confronta con la copia
    congelata della ver122 sulla porta 8201, che oggi serve un'altra app.

- 🔢 **UN NUMERO CON LO SPAZIO DAVANTI, O CHE COMINCIA COL PUNTO, NON VALE PIÙ ZERO**
  (ver137, 12/11/2026, risposta di Christian al punto **6** dell'elenco del sospeso:
  «**sistema**»).
  - 🟡 **Il difetto, misurato**: **`_dipNum`** — la funzione che legge una cella di
    Dipendenti durante l'import delle ore lavorate — cominciava con
    `if(!/^[0-9]/.test(sv))return 0`, cioè pretendeva che il **primo carattere** fosse una
    cifra. Quindi **« 4»** (con uno spazio davanti) e **«.5»** valevano **ZERO**, in
    silenzio: quelle ore non arrivavano in USOINT e finivano nell'**Avanzo** come se non fossero
    mai state fatte. ⚠️ **PREESISTENTE**, e **impatto misurato NULLO sui dati veri**
    (nessuna cella di quella forma): era una porta aperta, non un danno in corso.
  - **La correzione è una riga**: `String(v).trim()` e, accanto al controllo di prima, si ammette
    anche **il punto o la virgola iniziale** (`/^[.,][0-9]/`). Tutto il resto è identico.
  - ⚠️ **Perché quel controllo c'è**, e perché non si può togliere: nel campo `giorni` di
    Dipendenti convivono le **ore** e i **CODICI di assenza** (`FERIE`, `MAL`, `AN`, `--`,
    `FEST`, `MAT-OBB`, `ASP 0h`), che valgono **0 ore**. Senza il controllo, `parseFloat` di un
    codice darebbe `NaN`, e il **segno meno** passerebbe. **Misurato dopo la correzione**: tutti
    e otto i codici valgono ancora **0**, e `-3` e `-0,5` valgono ancora **0**.
  - **Provato in esecuzione** (`ver137us.cjs`, **12 controlli su 12**, zero errori di pagina): il
    confronto diretto con la **ver136** su **26 valori**, estraendo il testo vero della funzione
    dal file dell'app invece di riscriverla a mano. Cambiano **quattro** casi e **solo** quelli:
    | valore scritto | ver136 | **ver137** |
    |---|--:|--:|
    | `" 4"` (spazio davanti) | 0 | **4** |
    | `"  4,5  "` (spazi dai due lati) | 0 | **4,5** |
    | `".5"` | 0 | **0,5** |
    | `",5"` (virgola italiana) | 0 | **0,5** |
    Identici: `4` · `4,5` · `4.5` · `7,25` · `12` · `13` · `99` · `0.5` · `4h` · i numeri non
    testuali · e **zero** per gli otto codici, per i due negativi, per il vuoto e per il solo
    spazio.
  - **Batteria rieseguita sulla ver137, ZERO falliti nuovi**: `mxus-A` **47/0** · `B` **67/0** ·
    `C` **53/0** · `D` **34/0** · `E` **29/0** · `F` **7/0** · `G` **5/0** · `H` **5/0** ·
    `ver125` **10/0** · `ver126` **7/0** · `ver129a` **13/0** · `ver129b` **17/0** · `ver129c`
    **19/1** · `ver129d` **6/0** · `ver129t` **3/0** · `ver130us` **18/0** · `ver131us` **19/0**
    · `ver132us` **46/0** · `ver133us` **22/0** · `ver134us` **21/0** · `ver135us` **19/0** ·
    `ver136us` **17/0** · `ver137us` **12/0** · `fix-b2` **7/0** · `g11` **13/0**.
    ⚠️ L'unico fallito, in `ver129c`, è **un errore di pagina della ver128** (la versione di
    confronto), non di oggi: identico al record della ver129.
    🐞 **TRE INCIAMPI DEL BANCO DI PROVA, non dell'app, da ricordare:**
    1. la prima esecuzione girava su un banco **rigenerato prima** del cambio di versione, quindi
      `mxus-D` dava **31/3** lamentando la targhetta «ver136»: era vero, il banco serviva ancora
      la ver136. **Rigenerare il banco DOPO ogni modifica al file**, altrimenti si misura la
      versione di ieri;
    2. `mxus-A` in fila con gli altri dà **46/1** (««Logout» riporta alla schermata di accesso»);
      **da solo dà 47/0**, e il controllo che cade non ha niente a che vedere con le due righe
      cambiate. È una **fragilità dello script**, verificata rieseguendolo in isolamento;
    3. `mxus-G` e `ver125` non partivano affatto: `mxus-G` confronta con la **copia congelata sulla
      porta 8201**, che non era in funzione. **Il banco di confronto va avviato**, altrimenti lo
      script muore e sembra un difetto.
    ⚠️ In `ver125` l'attesa era **invecchiata dalla ver133**: uscire da una scheda con modifiche
    non salvate **chiede conferma** (§10.1), e lo script rispondeva «annulla», restando dentro la
    scheda e non trovando mai «Nuovo Progetto». Ora quel dialogo viene **accettato** e **non**
    conta fra gli avvisi che la prova A5 misura: **aggiornata, non aggirata** (10/0).

- 🔗 **IL CODICE OPERATORE: L'ABBINAMENTO NON DIPENDE PIÙ DAL NOME** (ver136, 11/11/2026,
  **TR-03** della riconciliazione delle urgenze; il codice nasce in **Dipendenti ver157**).
  - 🔴 **Il problema**: l'unico identificativo che attraversava il confine era il **NOME**,
    scritto a mano in due anagrafiche diverse. Le ver130 e ver132 lo avevano reso tollerante
    (accenti) e non silenzioso (omonimi), mai **sicuro**.
  - **Come funziona**: Dipendenti scrive in ogni scheda un **codice** di 4 caratteri (3 lettere
    del cognome + una cifra) **dentro il documento che questa app già legge** — quindi **nessun
    permesso nuovo, nessuna scrittura in più**. Qui si tiene la corrispondenza
    **codice → riga di USOINT** nella chiave nuova **`usoint-codici`**.
    - ⚠️ La chiave comincia per «usoint», quindi **entra nel backup JSON e nel cloud**: è il
      legame fra le due app, e perderlo vorrebbe dire rifare gli abbinamenti. (È il contrario
      delle chiavi di servizio `uso-timbro`, `uso-sospese-cloud` e `uso-import-orig`, che
      restano fuori.)
    - **La PRIMA volta** il legame non c'è: si abbina **col nome**, come si è sempre fatto, e si
      **registra**. Da lì in poi comanda il codice.
    - ⚠️ **Un codice NON si aggancia a una riga che non esiste**: agganciarlo vorrebbe dire
      congelare un abbinamento sbagliato. **Verificato.**
    - ⚠️ Il legame si scrive **col 💾**, come le ore (ver132) — tranne quando l'import non
      cambia nessuna ora: lì si scrive subito, perché non ci sarebbe nessun 💾 a portarlo.
    - **A video** un riquadro azzurro: «🔗 Codici agganciati: ALF1 → ALFA PROVA — da ora in poi
      l'abbinamento non dipende più dal nome.» ⚠️ **Dicitura nuova, scritta da Claude.**
  - ⚠️ **Che cosa NON risolve, detto chiaro**: qui gli operatori **non hanno un'anagrafica**,
    sono i nomi scritti nelle righe del budget. Il codice rende stabile il legame, ma **due
    omonimi dentro USOINT restano indistinguibili**: resta l'avviso della ver132.
  - **Provato in esecuzione** (`ver136us.cjs`, **17 controlli su 17**, zero errori di pagina): il
    primo import che aggancia `ALF1 → alfa prova` solo col 💾, anche nel cloud; chi non ha codice
    che resta fuori dalla mappa; e la prova che conta — **rinominando la persona in Dipendenti
    da capo a piedi**, le ore nuove **vanno sulla riga di sempre** (18,00) e **non nasce nessuna
    riga nuova**, mentre **senza codice** le stesse 18 ore **non arrivano** e la persona finisce
    fra i «Non abbinati». Più la **non regressione**: senza codici tutto come prima.

- 🛑 **L'IMPORT NON AZZERA PIÙ UN MESE DA SOLO: LO CHIEDE** (ver135, 11/11/2026, risposta di
  Christian a **US-14** della riconciliazione delle urgenze: «**non azzerare mai da solo e
  chiedere**»).
  - 🔴 **Il difetto, misurato**: se in Dipendenti un mese **perde le ore** — documento salvato a
    metà, oppure mese svuotato — qui quel mese veniva messo a **ZERO**. Misurato sulla ver134:
    gennaio **20,00 → 0,00**, con il riquadro che diceva «**Ore lavorate importate dai
    Dipendenti ✓ (1 operatori aggiornati)**» e la spunta **verde**, e **nessuna scritta** che
    dicesse che un mese era stato azzerato. Lo zero finiva poi nell'**Avanzo**.
    ⚠️ Era **PREESISTENTE** e lo aveva trovato il **collaudo delle interconnessioni del
    09/11/2026** (voce 5 dell'elenco di allora, classificata 🟠), ma era **sparita dai rapporti
    successivi senza esito**. È stata ritrovata dalla **riconciliazione delle urgenze**
    dell'11/11, rimisurata e **aggravata a 🔴**.
  - **La correzione**: elenco nuovo **`azzera[]`** accanto a `mano[]`, riempito quando
    `tot === 0` **e** in archivio c'è un valore **maggiore di zero**. Prima di scrivere, un
    `confirm` elenca le caselle («ALFA PROVA · 2026 GEN: 20,00 → 0»), dice le **due cause
    possibili** (il mese svuotato davvero, oppure un salvataggio rimasto a metà) e chiede.
    Rispondendo **annulla** le ore restano e la **provenienza non viene aggiornata**, quindi la
    domanda **torna al giro dopo** invece di sparire; compare il riquadro «⚠️ Mesi NON azzerati,
    lasciati con le loro ore: …». ⚠️ **Dicitura nuova, scritta da Claude.**
  - ⚠️ **NON è una riduzione**: 20 → 5 è una correzione legittima dei Dipendenti e passa **senza
    domande**, come prima (verificato). La domanda scatta **solo sull'azzeramento**.
  - ⚠️ **Le caselle già finite in `mano`** (ver132) **non si ripetono qui**: quella domanda mostra
    già «vecchio → 0» ed è la stessa decisione.
  - ⚠️ **Il primo import non chiede niente** (non c'è niente da azzerare), e un mese che in
    Dipendenti **non esiste più** resta «**orfano**» come dalla **ver129**, senza essere azzerato:
    sono due casi diversi e restano distinti (verificato).
  - 🐞 **UN MIO ERRORE TROVATO DALLA MISURA, NON DAL CODICE**: nel riquadro avevo scritto
    `\u26a0\ufe0f` dentro il **testo JSX**, dove **non è una sequenza di escape**: a video usciva
    scritto `\u26a0\ufe0f` invece dell'emoji. Babel compilava e `node --check` passava.
    Corretto col carattere vero. ⚠️ **Dentro una stringa JS l'escape funziona, dentro il testo
    JSX no**: è la stessa famiglia di trappole della ver139 di Dipendenti.
  - **Provato in esecuzione** (`ver135us.cjs`, **19 controlli su 19**, zero errori di pagina): il
    confronto diretto con la **ver134**, dove il mese veniva azzerato **senza nessuna domanda**;
    la domanda che nomina persona, mese e numero e spiega le due cause; **annulla** → le ore
    restano a video **e dopo il 💾**, con il riquadro che le elenca, mentre **l'altra persona
    viene importata lo stesso**; la domanda che **torna** al giro dopo; **OK** → il mese si azzera
    davvero e il riquadro non compare; e la **non regressione** su riduzione, primo import e mesi
    orfani.
  - **Batteria rieseguita sulla ver135, ZERO falliti nuovi**: `mxus-A` **47/0** · `B` **67/0** ·
    `C` **53/0** · `D` **34/0** · `E` **29/0** · `F` **7/0** · `G` **5/0** · `H` **5/0** ·
    `ver125` **10/0** · `ver126` **7/0** · `ver129a` **13/0** · `ver129b` **17/0** · `ver129c`
    **19/1** · `ver129d` **6/0** · `ver129t` **3/0** · `ver130us` **18/0** · `ver131us` **19/0** ·
    `ver132us` **46/0** · `ver133us` **22/0** · `ver134us` **21/0** · `ver135us` **19/0** ·
    `fix-b2` **7/0** · `g11` **13/0** · `ric-U14-U17` **4/0 + 1 aperto (US-17)**.
    ⚠️ L'unico fallito, in `ver129c`, è **un errore di pagina della ver128** (la versione di
    confronto), non di oggi.
    ⚠️ In **tre** script le attese erano invecchiate e sono state **aggiornate, non aggirate**:
    in `ver134us` la **versione scritta nel backup** (ora si legge dal file dell'app); in
    `mxus-G` il controllo che pretendeva che il contenuto si **accorciasse** (era scritto per la
    campagna della ver123: ora, fuori da quella, pretende che **non sia cresciuto**); e in
    `ric-U14-U17` la voce **US-14**, che **documentava il difetto chiuso oggi**.

- 🛡️ **UN FILE ROTTO NON ENTRA PIÙ, IL BACKUP DICE DI CHE SCHEMA È, E L'ELIMINAZIONE
  NOMINA IL LAVORO** (ver134, 11/11/2026, quattro risposte di Christian all'elenco del collaudo
  generale: punti **3** «chiudi», **5** «SÌ», **8** «se necessario togli», **9** «sì»).
  - 🔴 **3 — la guardia della ver121 validava la FORMA, non il CONTENUTO.** Contava gli elementi
    la cui **chiave** comincia per `usoint`, e basta. **Misurato prima di correggere**, con un
    file di una riga `{"usoint-idx":"12345"}`: la conferma diceva «Stai per rimettere **1
    elementi**…», poi «Rimessi 1 elementi **e scritti nel cloud (5)**»; al ricaricamento
    compariva «**Errore nell'applicazione — TypeError: (projects || []).forEach is not a
    function**»; «Reset e ricarica» puliva il browser **ma non il cloud**, e siccome `fbSync`
    all'accesso riscarica dal cloud, **rientrando l'app tornava rotta, su qualunque
    dispositivo**. ⚠️ **PREESISTENTE**, identico nella ver133.
    - **Ora si guarda dentro**: ogni valore deve essere **JSON leggibile**; `usoint-idx` deve
      essere un **elenco** i cui elementi sono oggetti con `id` **oppure** `title`; ogni
      `usoint-p-*` deve essere un oggetto; le altre chiavi un oggetto o niente. Al primo guasto
      l'app elenca i motivi (fino a sei) e dice: «**NON ho toccato niente, né nel browser né nel
      cloud.**» ⚠️ **Dicitura nuova, scritta da Claude.**
    - È il §10.1: «prima validare, poi — solo se valido — sovrascrivere». È lo stesso difetto che
      **Collaboratori** ha chiuso con la **rev 13** (`paionoOperatori`); qui l'effetto era peggiore
      perché si propagava al **cloud**.
  - 🔢 **5 — il backup porta il numero di schema.** Costante nuova **`USO_SCHEMA = 1`**, scritta
    nel file come `__schema` insieme a `__app`, `__ver` e `__creato`. Al ripristino: se **manca**
    (backup fatto prima della ver134) l'app **avvisa** e chiede conferma; se **non è un numero**
    o è **più alto** di quello dell'app **rifiuta**, perché non sa che cosa contiene.
    ⚠️ **Si incrementa SOLO quando cambia la forma dei dati**, non a ogni versione dell'app.
    ⚠️ Le quattro chiavi cominciano per `__`, quindi **il ripristino non le riscrive** in
    `localStorage`: i dati restano esattamente le chiavi `usoint*` di prima.
  - 🗑️ **9 — la conferma di eliminazione nomina il lavoro.** Prima erano due clic della **stessa**
    conferma in riga, che non diceva quale lavoro. Ora `dl` chiede: «**ELIMINARE il lavoro
    «‹titolo›» (dal → al)?** Si perdono il suo budget, le ore rendicontate, le fatture e
    tutto quello che contiene. L'operazione NON si annulla: per recuperarlo serve un 💾 Backup
    dati fatto prima.» ⚠️ La domanda arriva **prima** del controllo del timbro, così annullando
    non resta in giro niente. ⚠️ **Dicitura nuova, scritta da Claude.**
  - 🧹 **8 — `uso122.js` tolto dal repository.** Erano 381.405 byte di JavaScript compilato della
    **ver123**, entrati col commit `cf171dc`, **non usati da nessuno** e pubblicati su Pages.
    Nessun dato personale dentro (verificato prima di toglierlo).
  - **Provato in esecuzione** (`ver134us.cjs`, **21 controlli su 21**, zero errori di pagina): il
    confronto diretto con la **ver133**, dove `{"usoint-idx":"12345"}` **entrava**; sei file
    malfatti diversi tutti **rifiutati** con l'archivio **identico** e il cloud **intatto**; il
    backup che si scarica con `__schema 1 · USOINT · ver134`; un backup **vero** che si rimette
    ancora; uno di schema **99** rifiutato; uno **senza schema** che avvisa e si può rimettere; e
    la conferma dell'eliminazione che **nomina il lavoro**, con il lavoro che resta rispondendo
    **no** e sparisce rispondendo **sì**.
  - **Batteria rieseguita sulla ver134, ZERO falliti nuovi**: `mxus-A` **47/0** · `B` **67/0** ·
    `C` **53/0** · `D` **34/0** · `E` **29/0** · `F` **7/0** · `G` **5/0** · `H` **7/0** ·
    `ver125` **10/0** · `ver126` **7/0** · `ver129a` **13/0** · `ver129b` **17/0** · `ver129c`
    **19/1** · `ver129d` **6/0** · `ver129t` **3/0** · `ver130us` **18/0** · `ver131us` **19/0** ·
    `ver132us` **46/0** · `ver133us` **22/0** · `fix-b2` **7/0** · `g11` **13/0**.
    ⚠️ L'unico fallito, in `ver129c`, è **un errore di pagina della ver128** (la versione di
    confronto), non di oggi: identico al record della ver129.
    ⚠️ In **sette** script le attese erano invecchiate — la **targhetta** scritta a mano in
    `mxus-D`, `ver129t`, `ver130us`, `ver131us`, `ver132us` e `ver133us` (ora si legge la
    costante `VER` dal file dell'app, così non invecchia più) e, in `mxus-E`, il controllo che
    pretendeva che **tutte** le chiavi del backup cominciassero per `usoint`, mentre dalla ver134
    ci sono anche le quattro di servizio. **Aggiornate, non aggirate.**

- 🔴 **COLLAUDO GENERALE DEL 11/11/2026 — UN DIFETTO GRAVE PREESISTENTE, TROVATO E NON
  CORRETTO** (serve la decisione di Christian). Per il resto la ver133 ha retto: **665 controlli
  superati**, batteria storica rieseguita per intero (i «falliti» sono **targhette scritte a
  mano** in 5 script e l'irraggiungibilità dei link live), **zero errori di pagina**, grafica
  confermata (griglia del budget **356 / 734 / 1246 / 1646px**, celle **41px**, a 390 la scheda
  **non sborda**), `R2` **1.551,83**, cofinanziamento in %, «⇥ spalma», ✕ della fattura con
  l'importo formattato, timbro, import dai Dipendenti, pagina integrata **36/36**.
  1. 🔴 **UN FILE DI RIPRISTINO CON LA FORMA GIUSTA E IL CONTENUTO ROTTO VIENE ACCETTATO, ROMPE
     L'APP E AVVELENA IL CLOUD.** La guardia della ver121 conta gli elementi la cui **chiave**
     comincia per `usoint`: valida la **forma**, non il **contenuto**.
     **Misurato** con un file di una riga, `{"usoint-idx":"12345"}`: la conferma dice «Stai per
     rimettere **1 elementi**…», poi «Rimessi 1 elementi **e scritti nel cloud (5)**»; al
     ricaricamento compare «**Errore nell'applicazione — TypeError: (projects || []).forEach is
     not a function**»; «**Reset e ricarica**» pulisce il browser **ma NON il cloud**
     (verificato: dopo il reset il cloud contiene ancora `{"v":"12345"}`), e siccome `fbSync`
     all'accesso riscarica dal cloud, **rientrando l'app torna rotta, su qualunque dispositivo**.
     ⚠️ **PREESISTENTE**, identico nella ver132. ⚠️ Un backup **vero troncato** è JSON non valido
     e viene **respinto correttamente**: serve un file costruito a mano o prodotto da un altro
     strumento. ⚠️ È lo stesso difetto che **Collaboratori ha chiuso con la rev 13**
     (`paionoOperatori`): qui l'effetto è peggiore perché si propaga al cloud.
     ✅ **CHIUSO dalla ver134** (Christian: «chiudi»): vedi la scheda 🛡️ qui sopra.
  2. 🟠 **Il backup JSON non porta nessun numero di versione dello schema** (§10.1). È
     `{chiave: valore}` delle sole chiavi `usoint*`. Dipendenti ha `version: 4` e Collaboratori
     `versione: 3`: qui non c'era niente.
     ✅ **CHIUSO dalla ver134** (Christian: «SÌ»): vedi la scheda 🛡️ qui sopra.
  3. 🟡 **La conferma di eliminazione di un lavoro non nomina il lavoro**: sono due clic della
     **stessa** conferma in riga, non due conferme distinte (⚠️ la scheda della ver124 dice «il
     progetto ne chiede due»: letto alla lettera, dice una cosa che non succede). La ✕ della
     fattura, al confronto, nomina data, numero, tipo e importo.
     ✅ **CHIUSO dalla ver134** (Christian: «sì»): ora la conferma nomina il lavoro e il periodo.
  4. 🟡 **`uso122.js`** (381.405 byte) sta nella radice del repository e **non è usato da
     nessuno**: è il JavaScript compilato della **ver123**, entrato col commit `cf171dc`. Nessun
     dato personale dentro (verificato), ma è pubblicato su Pages e confonde chi guarda il repo.
     ✅ **TOLTO dalla ver134** (Christian: «se necessario togli»).
  5. 🟡 **La targhetta della pagina integrata è a 12px** (`.rev{font-size:12px}`), sotto il
     minimo del §10.6: nelle quattro app la targhetta è un'eccezione **dichiarata**, per la
     pagina integrata no.

- 💾 **RINOMINARE UN LAVORO PASSA DAL 💾, E USCIRE SENZA SALVARE VIENE CHIESTO** (ver133,
  11/11/2026, risposta di Christian: «**8 sì**»).
  - 🔴 **Era l'ultima deroga al «mai salvataggio automatico» del §10.1.** La ✎ sul titolo del
    lavoro scriveva **subito** in `localStorage` — e quindi, col rinvio di 1,5 s di `LS.set`,
    **anche nel cloud** — senza che nessuno premesse niente. Ora `rinominaTitolo` fa solo
    `upd(...)`: cambia quello che hai a schermo e **accende il 💾**, come ogni altra modifica.
  - 🔑 **Il titolo vive in DUE posti**: nel lavoro (`usoint-p-<id>`) e nell'**elenco della Home**
    (`usoint-idx`). `save` scriveva **solo il primo**: da sola, la modifica (1) avrebbe lasciato
    la Home col titolo vecchio **per sempre**. Perciò `save` riallinea ora anche l'elenco, e
    **solo il titolo**: date, cadenza e colore restano quelli dell'elenco.
  - 🚪 **E uscire con ← viene CHIESTO.** `_dirtyKV` serviva **solo** all'avviso del browser alla
    chiusura della pagina, e lo smontaggio del componente lo azzera: uscendo dalla scheda con ←
    ogni modifica non salvata spariva **senza un fiato**. Senza questa guardia, legare la
    rinomina al 💾 l'avrebbe fatta perdere. ⚠️ Il difetto era **PREESISTENTE** e vale per
    **qualunque** modifica non salvata della scheda, non solo per il titolo: è lo stesso §10.1
    chiuso nel Riepilogo con la ver132. Funzione nuova **`tornaIndietroLavoro`**.
    ⚠️ **Dicitura nuova, scritta da Claude.**
  - **Provato in esecuzione** (`ver133us.cjs`, **22 controlli su 22**, zero errori di pagina): la
    rinomina non tocca né l'elenco né il lavoro e il pulsante torna a dire «💾 Salva»; col 💾 il
    titolo nuovo arriva **in tutti e due** e resta dopo il ricaricamento; senza modifiche il ←
    **non chiede niente**; con modifiche avvisa, annullando si resta nella scheda col titolo a
    video, confermando si esce e l'archivio è rimasto quello di prima; il confronto diretto con
    la **ver132**, dove la rinomina scriveva subito; e l'**avviso sui titoli doppi della ver127
    è ancora lì**.

- ✅ **«1.234,56» BATTUTO A MANO: SI LASCIA COM'È** (11/11/2026, Christian: «**9, vale sempre**»,
  cioè vale anche qui la risposta che aveva già dato per Collaboratori: «Non metto mai numeri con
  le migliaia puntate. Io scrivo 1234.56 o 1234,56 e per me questo vuol dire 1.234,56»).
  Battendo `1.234,56` in una cella numerica si ottiene `1,234`; incollandolo funziona.
  🚫 **Non va corretto**: cambierebbe come si interpreta ciò che si scrive in tutte le caselle, e
  lui quella scrittura non la usa. **Vale in tutte e quattro le app. Non riproporlo.**

- 🛡️ **L'IMPORT NON SCRIVE PIÙ DA SÉ, E NON SOVRASCRIVE PIÙ IN SILENZIO** (ver132,
  10/11/2026, tre risposte di Christian all'elenco: punto **1** «avvisa», punto **7** «avvisa»
  e punto **9** «lega al salva»).
  - 👥 **1 — due persone con lo stesso nome non si fondono più in silenzio.** L'unico
    identificativo che attraversa il confine fra le app è il **nome**, scritto a mano in due
    anagrafiche diverse. Se due schede di Dipendenti finiscono sulla stessa chiave, prima
    **vinceva l'ultima**: nello stesso mese si perdevano le ore della prima (**misurato dal
    collaudo: 77 invece di 70+77, cioè 70 ore perse**), in mesi diversi le ore dei due si
    mescolavano, e **niente lo diceva**.
    - La chiave finale si calcola in una **prima passata** (compreso il recupero per accenti
      della ver130) e si **contano**: due schede sulla stessa chiave diventano *ambigue*, le loro
      ore **non si importano** e un **riquadro rosso** le nomina
      («Due o più schede con lo STESSO nome in Dipendenti: NOME (2 schede)») spiegando che
      sommarle o scegliere una delle due falserebbe i conti, e che per sbloccarle si distinguono
      i nomi in Dipendenti e si ripreme **↻ Rileggi le ore dai Dipendenti**.
    - ⚠️ **Christian ha scelto «avvisa», NON «somma»**: non sommare le ore di due omonimi.
    - ⚠️ Gli omonimi sono **esclusi anche dagli «orfani»** della ver129, altrimenti lo stesso
      caso veniva segnalato due volte con due motivi diversi.
    - ⚠️ **Dicitura nuova, scritta da Claude.**
  - ✋ **7 — un numero scritto a mano viene CHIESTO prima di sostituirlo.** Prima l'import lo
    **sostituiva senza dirlo**, e a video un numero importato e uno scritto a mano erano
    indistinguibili.
    - **Come si riconosce**: una chiave di servizio nuova, **`uso-import-orig`**, tiene la
      **provenienza**, cioè che cosa aveva scritto l'import l'ultima volta, cella per cella. Se
      in archivio c'è un numero **diverso** da quello, non l'ha messo l'import.
      ⚠️ La chiave **non comincia per «usoint»**, quindi **non entra nel backup JSON né in
      `fbPush`/`fbSync`**: il formato dei dati non cambia di una virgola (verificato: nel cloud
      non compare).
    - **Che cosa succede**: un `confirm` elenca le caselle («NOME · 2026 GEN: 99,00 → 10,00») e
      dice che **OK** sostituisce e **Annulla** lascia tutto come era, importando comunque il
      resto. Rispondendo **Annulla** compare un riquadro che dice quali caselle sono state
      lasciate come erano, e la domanda **torna al giro dopo** (la provenienza di quelle celle
      non viene aggiornata). ⚠️ **Diciture nuove, scritte da Claude.**
    - ⚠️ **La PRIMA volta non avvisa**, di proposito: la provenienza non esiste ancora e l'app
      non può sapere quali numeri sono scritti a mano. Si limita a prenderne nota.
    - ⚠️ **Se un import precedente non è ancora stato salvato**, il confronto si fa con
      **quella** provenienza (`_impoPendRef`), non con quella in archivio: altrimenti i numeri
      appena importati e non salvati sembrerebbero scritti a mano al giro dopo.
  - 💾 **9 — l'import è legato al 💾.** Era l'unico scostamento **non dichiarato** dal §10.1
    («mai salvataggio automatico»): `_dipImport` scriveva da sé in `localStorage` e, con il
    rinvio di 1,5 s di `LS.set`, **anche nel cloud**. Ora mette le ore **a schermo** e accende il
    💾; nel riquadro del collegamento compare la riga «**non sono ancora salvate**: se
    ricarichi la pagina adesso le perdi» **con il pulsante 💾 accanto**.
    ⚠️ Il 💾 della tabella sotto si vede **solo con un operatore selezionato**: per questo il
    pulsante è stato messo **anche** nel riquadro, che si vede sempre.
    ⚠️ **La provenienza si scrive SOLO quando si salva davvero** (in `saveLav`, da un `useRef`),
    altrimenti un import non salvato farebbe comparire avvisi falsi al giro dopo. Se l'import
    non cambia niente, la provenienza si scrive subito: in quel caso l'archivio è già identico
    a quello che si registrerebbe.
    ⚠️ **Dicitura nuova, scritta da Claude.**
    - 🚪 **E uscire dalla schermata senza salvare viene CHIESTO.** `RiepilogoPersone` è
      renderizzato in alternativa alle altre viste, quindi **← Indietro lo smonta** e le ore
      appena importate sarebbero perse. Ora `tornaIndietro()` chiede «Le ore lavorate non sono
      salvate — se esci adesso le perdi» (§10.1: avviso alla chiusura con modifiche non
      salvate). ⚠️ Vale **anche** per le ore scritte a mano in quella tabella, che prima si
      perdevano **senza un fiato**: difetto **preesistente** chiuso qui per necessità.
      ⚠️ **Dicitura nuova, scritta da Claude.**
  - **Funzioni nuove**: `impoLeggi`, `impoScrivi`, `impoVal`, `impoSet`, `tornaIndietro`; stati
    `dipOmon` e `dipMano`; ref `_impoPendRef`.
  - **Provato in esecuzione** (`ver132us.cjs`, **41 controlli su 41**, zero errori di pagina):
    il confronto diretto con la **ver131** (77 al posto di 70+77, e l'archivio che cambiava senza
    premere niente); il riquadro rosso degli omonimi, con l'operatore **senza** omonimi importato
    come prima; l'archivio **non toccato** dopo l'import e le ore che arrivano davvero col 💾,
    anche nel cloud; la provenienza scritta solo al salvataggio e **fuori** dal cloud; la prima
    volta che **non** chiede; la domanda che nomina la casella; **Annulla** che tiene il numero
    scritto a mano e **OK** che lo sostituisce; e il terzo giro che non chiede più niente.
  - ✅ **NON REGRESSIONE, misurata**: senza omonimi e senza numeri scritti a mano, **dopo il 💾
    i numeri sono identici a quelli della ver131**, il riquadro rosso non compare e il
    collegamento dice «importate ✓ (2 operatori aggiornati)» come prima.
  - 🐞 **DUE PULSANTI TROPPO BASSI, TROVATI DALLA MISURA E NON DAL CODICE.** `mxus-G` ha
    misurato che i comandi sotto i 32px nel Riepilogo passavano da **8 a 9**, contro il §10.6
    («l'altezza di caselle e pulsanti NON si riduce»). Il colpevole non era il 💾 nuovo ma
    **«↻ Rileggi le ore dai Dipendenti», cioè il pulsante della ver131**, alto **25px**: una mia
    regressione rimasta aperta, che quel giorno `mxus-G` non aveva potuto vedere perché il
    server della versione di confronto non era in funzione. Ora **entrambi** i pulsanti hanno
    `minHeight:34`, e i comandi sotto i 32px nel Riepilogo tornano **8, come nella ver122**.
  - **Batteria rieseguita, tutta superata, zero falliti**: `mxus-A` 47 · `B` 67 · `C` 53 ·
    `D` 34 · `E` 28 · `F` 7 · `G` 5 · `H` 5 · `ver125` 10 · `ver126` 7 · `ver129a` 13 ·
    `ver129b` 17 · `ver129c` 19/1 · `ver129d` 6 · `ver129t` 3 · `ver130us` 18 · `ver131us` 19 ·
    `fix-b2` 7 · `ver132us` 46.
    ⚠️ L'unico fallito, in `ver129c`, è **un errore di pagina della ver128** (la versione di
    confronto), non di oggi: identico al record della ver129.
    ⚠️ In **quattro** script le attese erano invecchiate e sono state **aggiornate, non
    aggirate**: le targhette scritte a mano in `mxus-D` e `ver129t`, e — in `ver130us` e
    `ver131us` — la lettura dell'archivio subito dopo l'import, che ora richiede il 💾 perché
    è esattamente ciò che il punto 9 ha cambiato.

- ✅ **DUE COSE CHIUSE DA CHRISTIAN SENZA TOCCARE NIENTE** (10/11/2026, sua risposta «3 ok» ai
  punti **18** e **19** dell'elenco). **Restano come sono, e NON vanno riproposte.**
  - **18 — le righe delle fatture sono identificate dalla POSIZIONE** (`key={i}`, l'indice
    dell'array, che il §10.2 vieta). Con la cancellazione a metà elenco React potrebbe riusare
    il riquadro della riga sbagliata; nelle prove i **valori** risultano sempre corretti.
    Cambiarlo richiede un identificativo stabile per ogni fattura, cioè toccare il modello dei
    dati. **Limite dichiarato e accettato.**
  - **19 — le quattro app stanno sulla stessa origine** `spazioireos.github.io`, quindi
    condividono **un solo `localStorage`**: la separazione è data **solo** dal prefisso delle
    chiavi. ⚠️ **Oggi non fa danni, misurato**: nessuna app legge o scrive le chiavi di
    un'altra e i prefissi non si sovrappongono. **Limite dichiarato e accettato.**

- 🔐 **DUE SCHEDE NON SI CANCELLANO PIÙ A VICENDA, E L'IMPORT HA IL SUO PULSANTE**
  (ver131, 10/11/2026, punti **4** «**metti la stessa protezione di dipendenti**» e **10**
  «**metti il pulsante**»).
  - 🔒 **4 — il TIMBRO, come nella ver144 di Dipendenti.** Con **due schede aperte** sullo stesso
    browser, quella che salva per ultima riscrive tutto con quello che ha in memoria: le
    modifiche dell'altra sparivano **senza un fiato**, e una scheda vecchia poteva **far
    risorgere un lavoro eliminato** nell'altra.
    Ora a ogni salvataggio si scrive **`uso-timbro`** (una chiave a parte, con un numero sempre
    diverso) e ogni scheda ricorda in **`timbroMio`** il timbro che conosce; se quello in memoria
    è **diverso**, **`timbroControlla(cosa)`** chiede prima di sovrascrivere, nominando che cosa
    si sta per riscrivere («l'elenco dei lavori» oppure «questo lavoro»).
    - **Dove si controlla**: **`sI`** (l'elenco dei lavori, cioè ogni creazione, eliminazione,
      duplicazione, importazione e rinomina) e il **💾 della scheda del lavoro**. In **`cr`** e in
      **`dl`** il controllo è **all'inizio**, prima di scrivere o cancellare: così, se rispondi
      «annulla», non resta in giro nessun documento orfano.
    - ⚠️ **Rispondendo sì una volta non te lo richiede a ogni passo**: `timbroMio` prende il
      timbro nuovo, altrimenti una sola azione farebbe comparire due o tre domande.
    - ⚠️ La chiave **non comincia per «usoint»**, quindi **non entra nel backup** né in
      `fbPush`/`fbSync`: il formato dei dati non cambia di una virgola.
    - ⚠️ **Vale per le schede dello STESSO browser.** Due computer diversi collegati al cloud non
      si vedono per questa strada: lì l'ultimo che salva vince, **come prima**.
    - ⚠️ **Dicitura nuova, scritta da Claude**, la stessa della ver144 di Dipendenti.
  - ↻ **10 — il pulsante per rifare l'import.** Prima l'import delle ore lavorate partiva **solo**
    aprendo il Riepilogo operatori, e per rifarlo bisognava uscire e rientrare: non esisteva
    nessun comando. Ora, accanto allo stato del collegamento, c'è
    **«↻ Rileggi le ore dai Dipendenti»** (compare quando l'import è finito o è andato male).
    Dati nuovi: **`_dipDbRef`** e **`_dipUidRef`**, riempiti dentro `onAuthStateChanged`.
    ⚠️ **Dicitura nuova, scritta da Claude.**
    ⚠️ **Nella ver131 non cambiava niente di come l'import lavora**: scriveva anche nel cloud
    **senza 💾** (punto 9) e **sostituiva** un numero scritto a mano (punto 7).
    ✅ **Tutti e due chiusi dalla ver132**, vedi la scheda 🛡️ qui sopra.
  - **Provato in esecuzione** (`ver131us.cjs`, **19 controlli su 19**, zero errori di pagina):
    due schede vere aperte insieme — la seconda duplica un lavoro senza domande e scrive il
    timbro, la prima **avvisa**; rispondendo **annulla** l'elenco resta **identico** e il timbro
    dell'altra scheda **non viene toccato**; col 💾 della scheda del lavoro la domanda nomina
    «questo lavoro» e **non si ripete** al salvataggio successivo; con **una scheda sola** non
    chiede **niente** e dice «✓ Salvato» come prima; e il pulsante dell'import, premuto **senza
    uscire dalla schermata**, aggiorna le ore (10 → 15) e il riquadro torna a dire
    «importate ✓».

- 🔤 **UN ACCENTO DI DIFFERENZA NON FA PIÙ PERDERE LE ORE** (ver130, 10/11/2026, punto **8**
  dell'elenco, risposta di Christian: «**Ignorali e attenzione a accenti e apostrofi in fine di
  parola, perché si equivalgono**»).
  - 🔴 **Il difetto, misurato**: l'unico identificativo che attraversa il confine fra Dipendenti e
    USOINT è il **nome**, scritto a mano in **due anagrafiche diverse**. Con un accento o un
    apostrofo di differenza l'operatore **non si abbinava** e le ore **non venivano importate**:
    finiva in «Non abbinati». **Misurato sulla ver129**: su tre dipendenti — «ALFÀ PROVA»,
    «BETA PROVA'» e «GAMMA PROVA» — ne arrivava **uno solo**.
  - **La correzione**: funzione nuova **`normA(x)`** che toglie i segni con **NFD** e
    l'**apostrofo in fine di parola**. ⚠️ **`norm` NON è stata toccata**: le sue chiavi sono
    l'**identità** con cui le ore lavorate sono già salvate in `usoint-orelav`, e cambiarla
    renderebbe **orfano** tutto quello che c'è in archivio. `normA` serve **solo a confrontare**.
  - 🔑 **E si usa LA CHIAVE DI USOINT, non quella di Dipendenti**: se il nome non combacia
    lettera per lettera, l'import cerca fra gli operatori di USOINT quello che coincide ignorando
    i segni e **usa la chiave di USOINT**. Così le ore si **attaccano alla riga che c'è già**
    invece di crearne una nuova. **Misurato**: una riga in archivio con 5 ore diventa 11, e le
    chiavi restano **tre**, senza nessuna chiave nuova con l'accento.
  - ⚠️ **L'apostrofo DENTRO la parola non si tocca**: «D'AMICO LUCIA» resta «d'amico lucia».
  - **Provato in esecuzione** (`ver130us.cjs`, **18 controlli su 18**, zero errori di pagina): il
    confronto diretto con la ver129 (una sola riga importata contro tre), i numeri giusti nel mese
    giusto (11 / 22 / 33 a gennaio), nessuno fra i «Non abbinati», l'avviso sugli orfani della
    ver129 che **non** compare, la riga in archivio aggiornata e non duplicata, e la **non
    regressione** con i nomi identici.
  - ⚠️ **Resta vero che non esiste nessun codice condiviso** fra le app: l'abbinamento è sempre
    sul nome. Questa correzione lo rende **più tollerante**, non più sicuro: due **omonimi**
    restano il punto aperto (punto 1 dell'elenco, su cui Christian ha risposto «non chiaro»).
  - **Batteria rieseguita sulla ver130**: `mxus-A` 47 · `mxus-C` 53 · `ver126` 7 · `ver129a` 13 ·
    `ver129b` 17, **zero falliti** (in `ver129a` l'attesa della targhetta era scritta a mano:
    aggiornata).

- 🧮 **QUATTRO RISPOSTE DI CHRISTIAN, IN UNA VOLTA** (ver129, 10/11/2026: punti **2**
  «Segnala», **3** «Correggi» (con «**Per il blocco fbSync lascia stare**»), **16** «Fai seguire
  il filtro anche al dettaglio» e **17** «Sistema», dall'elenco consegnato dopo il collaudo delle
  interconnessioni).
  - 🔍 **16 — il DETTAGLIO segue il filtro.** Nel Riepilogo operatori, cliccando la cella
    *Tot. rendicontate* si apre la finestrella «da quali progetti vengono queste ore»: elencava
    **sempre tutti** i progetti, anche col filtro attivo. **Misurato**: la cella diceva
    **42,00** e la finestrella **132,00** (42 + 90) — il numero grande e il suo dettaglio si
    contraddicevano. Ora, col filtro attivo, la finestrella mostra **solo quel progetto** e il
    suo TOTALE è identico alla cella; in cima compare un avviso giallo che lo dice.
    ⚠️ **Si chiude da sé anche la seconda anomalia dell'elenco**: col filtro attivo i mesi a
    «—» non sono cliccabili, e adesso è **giusto**, perché per quel progetto non c'è niente da
    dettagliare. ⚠️ **Dicitura nuova, scritta da Claude.**
  - 📝 **17 — la legenda non mente più.** La riga «Avanzo = lavorate − totale rendicontate»
    era **inesatta col filtro attivo** (misurato: il TOTALE dell'Avanzo passa da 118,00 a
    685,00). ⚠️ **Senza filtro la dicitura di Christian resta IDENTICA, carattere per
    carattere**: cambia **solo** quando il filtro è attivo, e allora nomina **entrambe** le
    colonne che il filtro cambia e il progetto scelto. ⚠️ **Dicitura nuova, scritta da Claude**,
    autorizzata dalla sua risposta «Sistema».
  - 🟠 **2 — le ore che Dipendenti NON conferma vengono SEGNALATE.** Il ciclo dell'import
    è `Object.keys(dati).forEach` con `if(!cell) return`, quindi ciò che in Dipendenti **non
    esiste più** (un mese cancellato, una persona tolta dall'elenco) restava qui con le ore di
    prima, si salvava, si ricaricava e finiva nell'**Avanzo**, senza che niente lo dicesse.
    Dati nuovi in `_dipImport`: **`visti`** (quali persona/anno/mese Dipendenti conferma davvero)
    e **`inDip`**; stato nuovo **`dipOrf`**. A video, un riquadro giallo sotto «Non abbinati»
    elenca «NOME · 2026: MAR» e, per chi non c'è più, «— non è più in Dipendenti».
    ⚠️ **NON si azzera e non si cancella niente** (§10.1: quelle ore possono anche essere state
    scritte a mano), e il riquadro lo dice. ⚠️ **Dicitura nuova, scritta da Claude.**
  - 🔐 **3 — il salvataggio locale non si perde più al ricaricamento.** `LS.set` scrive
    subito in `localStorage` e rinvia la scrittura nel cloud di **1,5 s**; se quella cade (linea
    assente) il dato resta solo nel browser, e al ricaricamento **`fbSync` scaricava dal cloud e
    sovrascriveva**. **Misurato sulla ver128**: valore nuovo **1077** nel browser, cloud **68**;
    dopo il ricaricamento il browser torna **68** — il salvataggio era **perduto**.
    **La correzione**: le chiavi non ancora confermate dal cloud si segnano **col loro valore**
    in una chiave di servizio **`uso-sospese-cloud`**, che **non comincia per «usoint»** e quindi
    **non entra** né nel backup JSON né in `fbPush`/`fbSync`. All'accesso successivo
    **`sospRiprova(uid)`** le spinge nel cloud **prima** di `fbSync`: riuscita, il cloud ha il
    dato locale e `fbSync` non può più cancellarlo. **Misurato sulla ver129**: 1077 nel browser
    **e** nel cloud, lista delle sospese svuotata.
    ⚠️ **`fbSync` NON è stato bloccato**, come ha chiesto Christian: se la riprova **non**
    riesce, il cloud riscrive comunque `localStorage`, ma il valore è **tenuto da parte** nella
    chiave di servizio (quindi non è perduto: torna al primo accesso riuscito) e un avviso
    arancione dice di fare un **💾 Backup dati** e che a schermo si possono vedere i numeri di
    prima. ⚠️ **Conseguenza dichiarata**: un valore tenuto da parte molto a lungo, al primo
    accesso riuscito, **vince sul cloud**. ⚠️ **Dicitura nuova, scritta da Claude.**
    🐞 **Corretto nello stesso punto un promise NON GESTITO**: la scrittura di scorta nel
    `beforeunload` era in un `try/catch`, che **non** cattura una promessa rifiutata, quindi a
    linea caduta lasciava un errore di pagina (**misurato identico nella ver128**). Ora ha il suo
    `.catch`, e la ver129 chiude con **zero errori di pagina** dove la ver128 ne aveva uno.
  - 🔒 **Guardia sull'account**: le chiavi messe da parte portano l'**uid** di chi le ha
    scritte, quindi su un browser usato da due account quelle di uno **non** vengono spinte nel
    cloud dell'altro (restano lì e tornano quando rientra il loro). **Misurato.**
  - **Provato in esecuzione, 58 controlli**: `ver129a.cjs` **13/13** (filtro e legenda),
    `ver129b.cjs` **17/17** (orfani), `ver129c.cjs` **19/20** — l'unico «fallito» è l'errore di
    pagina **della ver128**, non della ver129 —, `ver129d.cjs` **6/6** (guardia sull'account e
    formato vecchio della lista), `ver129t.cjs` **3/3** (le tre targhette).
    **Non regressione**: senza filtro la legenda e il dettaglio tornano **identici**; con
    Dipendenti che conferma tutto **nessun avviso** e la spunta verde intatta; col cloud sano il
    💾 scrive subito anche nel cloud e la lista delle sospese resta vuota.
    **Batteria rieseguita, tutta superata**: `mxus-A` 47 · `B` 67 · `C` 53 · `D` 34 · `E` 28 ·
    `F` 7 · `G` 5 · `H` 5 · `ver125` 10 · `ver126` 7 · `fix-b2` 7, **zero falliti**.
    ⚠️ In sei script le **attese erano invecchiate** (la targhetta «ver123», il nome del file di
    backup, l'importo della fattura nel formato della ver127 e i tre controlli di `mxus-H` che
    misuravano il difetto dei **negativi chiuso dalla ver125**): sono state **aggiornate**, non
    aggirate, e in `mxus-H` è stato chiarito che gli importi negativi a video sono **differenze
    calcolate**, non valori scritti a mano.
  - 🟠 **NON toccate, per scelta**: la **legenda** non è stata riscritta fuori dal caso del
    filtro; gli **omonimi** (punto 1, «non chiaro») e il **`key={i}`** delle fatture (punto 18,
    «non chiaro») restano da chiarire con lui.

- ✅ **LA SPUNTA VERDE DELL'IMPORT NON MENTE PIÙ** (ver128, 09/11/2026, difetto trovato dal
  **collaudo delle INTERCONNESSIONI**).
  - 🔴 **Misurato**: se il documento `report-ore-mensile/{uid}` **non esisteva** — collegamento
    `dip` su un **altro account**, oppure Dipendenti che non ha mai salvato — `_dipImport`
    proseguiva con un oggetto vuoto e finiva in `setDipState("done")`, mostrando
    «**Ore lavorate importate dai Dipendenti ✓ (0 operatori aggiornati)**» con la spunta **verde**
    e **zero ore**. Indistinguibile da «tutto già aggiornato»: è il modo più facile di guardare
    numeri vuoti credendoli veri. Il §10.1 vieta le bugie silenziose.
  - **La correzione**: due guardie in cima a `_dipImport`, prima di qualunque scrittura. Se il
    documento non c'è: «Nessun dato trovato in Dipendenti: il collegamento potrebbe essere su un
    altro account, oppure Dipendenti non ha ancora salvato niente. Le ore già importate NON sono
    state toccate.» Se c'è ma non contiene dipendenti: «Il gestionale Dipendenti risponde, ma non
    contiene nessun dipendente da leggere. …» Entrambe in **rosso**, nel punto dove compariva la
    spunta verde. ⚠️ **Diciture nuove, scritte da Claude.**
  - **Provato in esecuzione** (`ic-fix.cjs`): col documento **assente** e col documento **senza
    dipendenti** non compare più «importate ✓» e il motivo è scritto; col documento **buono** la
    frase di prima torna identica. **Zero errori di pagina.**
  - 🟠 **ALTRE ANOMALIE DEL COLLEGAMENTO, MISURATE E NON TOCCATE** (servono decisioni di
    Christian; sono nell'elenco che gli è stato consegnato):
    1. **record orfani / dati obsoleti**: il ciclo è `Object.keys(dati).forEach` con `if(!cell)
       return`, quindi ciò che in Dipendenti **non esiste più** non viene né azzerato né segnalato.
       Togliendo un mese, una persona da un mese o un dipendente dall'elenco, in USOINT **restano
       le ore di prima** (misurato: 20,00 e 3,00), si salvano, si ricaricano e **finiscono
       nell'Avanzo**;
    2. **omonimi fusi in silenzio**: due dipendenti con lo stesso nome diventano **una** riga —
       nello stesso mese vince l'ultimo (**77 invece di 147: 70 ore perse**), in mesi diversi le
       ore dei due si mescolano. L'unico identificativo che attraversa il confine è **`norm(nome)`**:
       nessun codice condiviso;
    3. **un valore scritto a mano** nella colonna «Lavorate» viene **sostituito** dall'import senza
       dirlo, e a video non si distingue un numero importato da uno scritto a mano;
    4. **un nome con un accento diverso non si abbina** (`norm` non tocca i segni diacritici): le
       ore si perdono, ma l'app lo elenca in «Non abbinati»;
    5. **un documento di Dipendenti salvato a metà** (`dati[ym][id]` senza `giorni`) **azzera un
       mese** con la spunta verde;
    6. **l'import parte da sé** aprendo il Riepilogo e **scrive nel cloud senza 💾** (`LS.set` ha
       un rinvio di 1,5 s): scostamento dal §10.1 **non dichiarato prima**;
    7. **non esiste nessun pulsante per rifare l'import**: parte solo al montaggio della schermata;
    8. due formati numerici plausibili si perdono: **« 4»** (spazio davanti) e **«.5»** valgono 0,
       perché `_dipNum` pretende che il primo carattere sia una cifra.
  - ✅ **CHE COSA REGGE, misurato (131 controlli, 131 superati)**: il numero arriva **giusto e nel
    mese giusto** (gennaio = indice 0, provato con un valore solo a dicembre), con i **formati
    misti** e la **virgola italiana**; si **aggiorna** in su e in giù e **non si somma**
    ripetendo l'import; **non si perde** al ricaricamento; con la lettura **caduta** l'app lo
    **dice** e **non** cancella ciò che c'era; USOINT **non scrive MAI** su `report-ore-mensile`
    (0 scritture in 7 script); un documento **rotto** non lascia niente a metà.

- 🧵 **DUE CORREZIONI CHE ERANO INCOMPLETE, E UN IMPORTO SCRITTO A MANO** (ver127,
  09/11/2026, tre difetti **trovati dal SECONDO collaudo**, tutti e tre **miei**).
  - 🔴 **L'avviso sui titoli doppi copriva solo la CREAZIONE.** La ver125 metteva il
    controllo in `cr()`, ma **`rinominaTitolo` non ne aveva nessuno**: con la ✎ si arrivava a due
    progetti dallo stesso titolo **senza un fiato**. E le conseguenze sono molto peggiori del
    «difficili da distinguere nell'elenco» che l'avviso prometteva, perché il **Riepilogo
    operatori aggrega per TITOLO** (`cur.prjM[titolo]`). **Misurato**: il Riepilogo **perde una
    colonna** (6 → 5), la colonna che resta **somma i due progetti** come se fossero uno (giugno
    da 42,00 a **132,00**) e la **tendina del filtro della ver126 SPARISCE del tutto** (si disegna
    solo con più di un progetto in elenco), cioè la correzione appena fatta diventa
    inutilizzabile. Ora la rinomina legge l'indice, conta gli **altri** progetti con lo stesso
    titolo (confronto con trim e minuscole, sé stesso escluso) e chiede conferma, **non bloccante**
    come alla creazione. ⚠️ **Dicitura nuova, scritta da Claude**, che nomina le conseguenze vere:
    le ore «sommate in una colonna sola» e la tendina che sparisce.
  - 🔴 **L'avviso del filtro nominava una colonna sola.** Col filtro attivo cambia **anche
    «Avanzo»** (misurato: TOTALE da 118,00 a 685,00), perché è `lavorate − rendicontate`. L'avviso
    della ver126 parlava solo di «rendicontate»: ora nomina **entrambe**, spiega perché l'avanzo
    segue il filtro, e dice che «lavorate» e le colonne per progetto **non** cambiano.
    ⚠️ La **legenda** sotto la tabella («Avanzo = lavorate − totale rendicontate») **non è stata
    toccata**: è una dicitura storica, e col filtro attivo diventa inesatta. **Segnalato a
    Christian.**
  - 🟠 **L'importo nella conferma della fattura era scritto a mano** (difetto introdotto dalla
    **ver124**): `String(r.importo).replace(".",",")` invece dei formattatori interni, che il
    §10.2 vieta espressamente. **Misurato**: la cella diceva «€ 1.234.567,89» e la conferma
    «**1234567,89 €**»; su 1000 diceva «1000 €» invece di «€ 1.000,00». Ora usa **`grp`**, lo stesso
    formattatore della cella (verificato: `grp(1234567.89)` = `1.234.567,89`).
  - 🟠 **SEGNALATE A CHRISTIAN E NON TOCCATE** (servono una sua decisione o cambiano il modello
    dei dati):
    1. **La finestrella del dettaglio non segue il filtro**: la cella filtrata di giugno mostra
       90,00 ma la finestrella «da quali progetti vengono queste ore» elenca **tutti** i progetti
       (42,00 + 90,00 = 132,00). Il numero grande e il suo dettaglio si contraddicono.
    2. **Col filtro attivo i mesi a «—» non sono più cliccabili** (la guardia è `if(rw.r>0)`):
       misurati 2 mesi su 12 muti pur avendo ore su un altro progetto.
    3. **«1.234,56» BATTUTO si storpia in «1,234»**, perché `onKeyDown` converte il punto in
       virgola. ⚠️ **PREESISTENTE**, verificato identico nella ver122: **non** è un effetto della
       ver125. Incollandolo funziona. Il §10.2 chiede il contrario.
    4. **`rinominaTitolo` scrive subito in `localStorage`** senza passare dal 💾: deroga
       **preesistente** al §10.1.
    5. **`key={i}` sulle righe delle fatture** (l'indice dell'array, vietato dal §10.2). Con la
       cancellazione ora possibile a metà elenco React potrebbe riusare il DOM della riga
       sbagliata; nelle prove i **valori** risultano sempre corretti. Cambiarlo richiede un
       identificativo stabile per ogni fattura, cioè toccare il modello dei dati.

- 🔎 **IL FILTRO «PROGETTO» ORA AGISCE ANCHE A SCHERMO** (ver126, 09/11/2026, scelta **a** di
  Christian al punto **A3** della ricognizione).
  - **Il difetto, misurato dal collaudo**: nel **Riepilogo operatori** la tendina «Tutti i
    progetti» **teneva la scelta ma non cambiava niente** nella tabella mese per mese — le righe
    restavano identiche con tutte e tre le scelte. Il filtro **funzionava solo nell'export
    Excel**, dove il titolo e i numeri lo seguivano. A schermo sembrava un filtro e non lo era.
  - **La causa**: la tabella leggeva `cur.years[y][mi]` (il **totale** su tutti i progetti),
    mentre esisteva già **`rendAt(y,mi)`** — che rispetta il filtro — usata **solo** dall'export.
  - **La correzione è una riga**: la colonna *rendicontate* usa ora `rendAt(y,mi)`.
    In più, quando il filtro è attivo compare un **avviso giallo**: «Filtro attivo: la colonna
    **rendicontate** mostra SOLO il progetto «…». Rimetti «Tutti i progetti» per vedere il
    totale.» ⚠️ **Dicitura nuova, scritta da Claude.**
  - ⚠️ **Le colonne per progetto e la colonna «lavorate» non sono state toccate**, e nemmeno il
    motore di rendicontazione: cambia solo **quale numero** mostra una colonna.
  - **Provato in esecuzione** (`ver126.cjs`, **7 controlli su 7**, zero errori di pagina): le
    righe cambiano scegliendo un progetto, due progetti diversi danno righe diverse, l'avviso
    compare e sparisce, e rimettendo «Tutti i progetti» si torna **esattamente** ai numeri di
    prima. Il collaudo `mxus-C` passa ora **53 su 53**.

- 🚫 **NIENTE NEGATIVI NELLE CASELLE NUMERICHE, E AVVISO SUI TITOLI DOPPI** (ver125, 09/11/2026,
  due risposte di Christian alla ricognizione: «**A4**: vieta sempre i negativi nelle celle
  compilabili da me» e «**A5**: avviso non bloccante»).
  - **A4** — il collaudo aveva misurato che «Ore tot.» accettava **−50** (costo **−1.149,50 €**,
    che si propagava ai totali del progetto), «€/ora» accettava −10 e anche una cella della vista
    MESI accettava −30. Ora il **meno non si può più scrivere**: bloccato il tasto in
    `onKeyDown` e **tolto anche se incollato** in `onChange`, nei **quattro** componenti numerici
    dell'app — **`NumIn`, `TarIn`, `LavIn`, `SimIn`**.
    ⚠️ **Le caselle di TESTO non sono state toccate**: mansioni e nomi accettano ancora il
    trattino (**verificato**: «ANTE-MERIDIANO» entra).
    ⚠️ **I valori negativi già nei dati NON vengono cambiati**: si impedisce di scriverne di
    nuovi, non si riscrive niente. 🟠 **Nei dati di prova ce n'era uno (−2.000,00)**: se nei
    dati veri esiste una casella in cui un negativo serve davvero, va esentata — **chiesto a
    Christian**.
  - **A5** — due progetti con lo **stesso titolo** venivano accettati in silenzio. Ora `cr()`
    avvisa: «Esiste già un progetto con questo titolo … Puoi crearlo lo stesso, ma nell'elenco
    saranno difficili da distinguere. Vuoi crearlo?» ⚠️ **Non bloccante**, come ha chiesto lui:
    rispondendo **sì** il progetto si crea. ⚠️ **Dicitura nuova, scritta da Claude.**
  - **Provato in esecuzione** (`ver125.cjs`, **10 controlli su 10**, zero errori di pagina):
    `-50` battuto diventa `50,00`, `-33` incollato diventa `33,00`, un numero normale entra come
    prima; un titolo nuovo non fa nessun avviso, lo stesso titolo lo fa comparire, rispondendo
    **no** il progetto non viene creato e rispondendo **sì** sì.

- 🧾 **LA ✕ DELLA FATTURA ORA CHIEDE CONFERMA** (ver124, 09/11/2026, difetto trovato dal
  collaudo generale e corretto su richiesta di Christian).
  - **Il difetto**: nel riquadro FATTURAZIONE AL COMMITTENTE la ✕ toglieva la riga **a secco**,
    senza nessun dialogo — ed era **l'unica cancellazione dell'app senza conferma** (il progetto
    ne chiede due, la riga di personale con ore una dettagliata, «🗑 Svuota simulazione» e
    «🧹 Riporta tutto» pure). Il **§10.1 nomina esplicitamente la «fattura»** fra le eliminazioni
    che richiedono conferma.
  - **La correzione**: `delFatt(i, ft)` riceve ora **anche la riga**, perché nella funzione non
    c'è nessuna variabile con il progetto corrente — ⚠️ al primo tentativo avevo usato `p` e
    `fP`, che **lì non esistono**: sarebbe stato un errore a tempo di esecuzione come quello
    della ver139 di Dipendenti. La conferma nomina **data, numero, tipo e importo** della
    fattura e dice che finché non si preme 💾 si recupera ricaricando.
    ⚠️ **Dicitura nuova, scritta da Claude.**
  - **Provato in esecuzione** (`fix-b2.cjs`, **7 controlli su 7**, zero errori di pagina):
    la ✕ chiede conferma nominando «del 2026-09-30 · n° 2026/777 · acconto · 1234,56 €»;
    rispondendo **NO** la riga resta (3 → 3); rispondendo **SÌ** sparisce (3 → 2).

- 📐 **COMPATTAZIONE: PIU' ROBA A SCHERMO, STESSI COLORI E STESSE ALTEZZE** (ver123, 08/11/2026,
  richiesta di Christian: «REVISIONE GRAFICA COMPLESSIVA DEL GESTIONALE — l'interfaccia attuale
  presenta spaziature eccessive»). Intervento **di solo CSS**: un blocco nuovo in fondo al
  `<style>`, **nessuna riga di JavaScript, nessun attributo HTML, nessuna classe nuova**.
  - 🔑 **TRE SCELTE DI CHRISTIAN, prese con una domanda PRIMA di costruire**, perché la sua
    richiesta conteneva due contraddizioni interne:
    1. **niente verde**: la codifica a colori per provenienza del dato (giallo manuale / verde
       parametro / azzurro formula / bianco incerto) **non è ottenibile dal solo CSS**, perché
       «parametro preassegnato» e «compilazione manuale» nel DOM sono **la stessa casella**:
       servirebbe un contrassegno nel JavaScript, che il suo stesso vincolo vietava. **Rimandata**
       (sua risposta: «Parte 2 hai fatto bene a non fare»);
    2. **i colori già scelti da lui vincono sempre**: qui **nessun colore è stato toccato**;
    3. **le altezze NON si riducono**: la sua richiesta chiedeva di abbassare anche caselle,
       tendine e pulsanti, ma il §10.6 dice il contrario; **vale il §10.6**, si stringono solo
       gli SPAZI.
  - ⚠️ **Il verde non si può fare senza toccare il codice**: non riproporlo come se bastasse il
    CSS. Se un giorno lo si vorrà davvero, serve il suo permesso per **un solo contrassegno** sulle
    caselle precompilate da un parametro.
  - ⚠️ **In quest'app non c'era niente da stringere nel CSS**: il foglio è di 44 righe e **tutte**
    le spaziature sono scritte in riga da React. Il blocco è quindi fatto **solo** di selettori
    `[style*="..."]` con `!important` (React serializza **con** lo spazio dopo i due punti).
  - **Che cosa si stringe**: home e schermata di accesso, cartellini dei progetti, i riquadri del
    Riepilogo operatori, la barra e l'area contenuti della scheda progetto, le sezioni, e le
    distanze verticali ricorrenti.
  - 🚫 **L'esclusione è diversa dalle altre app**: la griglia densa del budget è fatta di
    **`<div>`, non di `<table>`**, quindi `:not(table *)` **non la protegge**. Ogni regola porta
    **`:not([style*="overflow: auto hidden"] *)`**, che è la sua impronta digitale (è l'unico
    elemento del file con quella coppia di proprietà, più `zoom:0.9`).
  - ⚠️ **Una regola corretta in corsa**: stringendo anche i **fianchi** del contenitore della
    griglia, la griglia — che è `flex:1` — si prendeva lo spazio e passava da **1246 a 1254px**,
    e a 1680 il suo contenuto da **1824 a 1833**. Ora si stringe **solo il verticale** e i fianchi
    restano a 8px: il guadagno in altezza resta tutto.
  - **Misurato in esecuzione** a 390 · 768 · 1280 · 1680px: vista MESI **da −3,3% a −4,6%**,
    BUDGET da −2,3% a −3,5%, Riepilogo operatori da −2,8% a −3,9%.
  - ✅ **NON cambiati**: larghezza di pagina identica; **griglia del budget 356 / 734 / 1246 /
    1646px e contenuto 1455 / 1824 → identici**; **celle della griglia 41px, 56 celle →
    identiche**; righe delle tabelle identiche; scritte sotto i 12,5px identiche (269 nel budget e
    390 nei mesi: sono dentro le griglie). **Zero errori di pagina.**
  - 🔗 **Anche la PAGINA INTEGRATA è stata compattata** (`integrata/index.html`, **rev 6 ·
    08nov26**): `.barra` da `gap:8px 12px; padding:9px 14px` a `gap:6px 9px; padding:7px 11px`,
    `.pulsanti` gap 8→6px, `.btn` padding `11px 18px`→`9px 15px`, e i valori corrispondenti nelle
    due media query. **Misurato: la barra passa da 97 a 62px a 1280, e da 236 a 224px a 390.**
    ⚠️ **NON toccati**: l'altezza minima dei pulsanti (**48px**, e 46/50px nelle media query —
    misurati identici prima e dopo), la misura dei caratteri (19px il titolo, 16px i pulsanti,
    scelte della rev 4) e **il telaio che fa adattare la barra quando i pulsanti vanno a capo**
    (`flex:0 0 auto`, `flex-wrap:wrap`, `.area{min-height:0}`, `body{height:100dvh}`): era il
    difetto corretto nella rev 4 su tablet. **Nessuna altezza fissa aggiunta.**
- 📱 **A 390px LA SCHEDA PROGETTO NON SCORRE PIÙ DI LATO, E NIENTE RESTA SOTTO I 12,5px**
  (ver122, 07/11/2026, trovati con l'**audit generale del gestionale** e corretti con il Nu\* di
  Christian). **Difetti PREESISTENTI, di solo aspetto.**
  - **A) La scheda progetto scorreva di lato sul telefono**: misurati **885px su 390**. Il
    responsabile era **uno solo**: la **barra in cima alla scheda** (← · titolo · anno ·
    📊 Residui · 💾 Salva · 📊 Excel · 📅 Proroga · BUDGET/PREVENTIVO), che **non andava a capo**.
    ⚠️ **La griglia del budget non c'entrava**: sta già dentro un riquadro che scorre da sé
    (`overflow:auto`, `zoom:0.9`) e resta com'era. Per agganciare il foglio di stile è stato
    aggiunto **UN SOLO attributo `className="uso-topbar"`** nel JSX di quella barra (il `div`
    marcato `{/* HEADER */}`), più una `@media (max-width:900px){.uso-topbar{flex-wrap:wrap}}`:
    nessuna logica, nessun dato, nessuna dicitura toccati. **Misurato: 885 → 390px.**
  - **B) Scritte sotto i 12,5px** (regola §10.6): in home il titolo a 12px, «Dati sincronizzati
    nel cloud» a 11px, *Logout* a 10px, i due pulsanti di backup a 11px; nella scheda progetto
    la fascia «🔓 LIBERO — RICORDA…» e «🧹 Riporta tutto sulla 1ª annualità» a **8px**; nel
    Riepilogo operatori diverse scritte a 10,5-11,5px. Ora il minimo è 12,5px.
    ⚠️ **La griglia densa del budget NON si tocca**: ogni regola esclude i discendenti del
    riquadro che scorre (riconosciuto da `[style*="overflow: auto hidden"]`) e di `table`.
    **Misurato: da 6 scritte in home, 17 nel Riepilogo e le 8px della scheda a ZERO.**
  - ⚠️ **La targhetta diceva una data sbagliata**: `{VER} · 03nov26` in **tre punti**, mentre la
    ver121 era del 04/11/2026. La regola 9 chiede di incrementare il numero **e la data**: ora
    dice **ver122 · 07nov26** in tutti e tre.
  - **Provato in esecuzione**: Babel + `node --check` superati; **G5** (import delle ore lavorate
    da Dipendenti) **9/9**, **G11** (backup e ripristino, anche nel cloud) **13/13**, **G6**
    (pagina integrata) **25/25**, **G7/G7b** (5 larghezze, home · scheda progetto · riepilogo)
    tutti superati, **zero errori di pagina**.
- 🔁 **«📂 Ripristina backup»: CORRETTO** (ver121, 04/11/2026). USOINT ha due pulsanti nella Home,
  «💾 Backup dati» (scarica in un JSON tutte le chiavi `usoint*` di `localStorage`) e
  «📂 Ripristina backup».
  - **Il difetto (dimostrato in esecuzione, non solo letto)**: il ripristino riscriveva
    `localStorage` e ricaricava la pagina; alla ricarica `fbAuth.onAuthStateChanged` chiamava
    **`fbSync(uid)`**, che **scarica dal cloud e sovrascrive `localStorage`**. Il ripristino
    spariva **senza dire niente**, e l'avviso «Ripristinati N elementi» era una bugia.
    Provato con un finto Firebase (cloud persistente in `sessionStorage`): file con *PROGETTO DEL
    FILE*, cloud con *PROGETTO DEL CLOUD* → dopo il ripristino **restava quello del cloud**.
  - **La correzione**: dopo aver riscritto `localStorage` si chiama **`fbPush(fbUid)`** — che era
    **già nel file e non veniva mai richiamata** — e solo **dopo** si ricarica. Stessa prova:
    ora dopo il ripristino cloud e browser hanno entrambi *PROGETTO DEL FILE*. ✔
  - ⚠️ **Se la scrittura nel cloud fallisce, la pagina NON si ricarica** e l'avviso lo dice:
    ricaricare in quel momento farebbe perdere il ripristino.
  - **Prima si controlla, poi si sovrascrive** (regola 10.1): file non JSON, file vuoto o file
    senza chiavi `usoint*` → messaggio e **niente viene toccato** (provati tutti e tre).
    Poi una **conferma esplicita** che dice quanti elementi arrivano e che i dati di adesso —
    cloud compreso — verranno sostituiti.
  - ⚠️ **Limite dichiarato**: `fbPush` spinge le chiavi `usoint*` **presenti ora**; quello che
    c'è adesso e **non** è nel file **non viene cancellato**. È scritto nella conferma.
  - Se non si è collegati (`fbUid` nullo) il comportamento è quello di prima: riscrive e ricarica.
- **Verifica prima del commit**: compilare l'intero blocco `<script type="text/babel">` con
  Babel preset-react e fare `node --check` sull'output.
- **Non toccare senza richiesta esplicita**: il motore di rendicontazione (avanzi, residui,
  `rettFin`, `propag`, vincolo/libero), la riassegnazione dei residui, il simulatore di
  spalmatura, la funzione "Spalma" su figure e materiali, gli export Excel.

## Regole di lavoro (valgono sempre)

1. **Le modifiche a questa app le fa Claude**, lavorando direttamente su questo repository.
   Decisione di Christian del 29/10/2026. NON usare altre chat per generare un `index.html`
   da caricare a mano.
2. **MAI caricare con "Add files via upload" un file preso dal computer**: sostituisce il file
   e cancella le aggiunte fatte qui. Se proprio serve, scaricare PRIMA la versione aggiornata
   da GitHub ("Download raw file"), modificare quella, poi ricaricarla.
3. **Lavorare sempre sul ramo `claude/integrated-app-feasibility-8d1wg0`**, mai direttamente su
   `main`. Si porta su `main` SOLO quando Christian lo chiede esplicitamente ("porta su main").
4. **Prima di committare: verificare che il codice compili** (vedi sotto, cambia per app).
   Non fidarsi dei test: il 28/10 un errore sul percorso dei dati era passato ai test ed è stato
   trovato solo rileggendo il codice.
5. **A ogni revisione: incrementare il numero di revisione mostrato nell'app** (vedi sotto).
   Serve a Christian per capire se sta guardando la versione aggiornata e non una copia in cache.
6. **Claude non viene avvisato dei caricamenti di Christian**: all'inizio di ogni sessione,
   verificare se il ramo è rimasto indietro rispetto a `main` e, se sì, riallinearlo PRIMA di
   lavorare. Non unire mai un ramo che non contiene tutto `main`: cancellerebbe lavoro di Christian.
7. **La pagina integrata** (`integrata/index.html` nel repo `rendicontazione-usoint`) apre i LINK
   LIVE delle app: quando si modifica questa app NON va aggiornata, si aggiorna da sé.
8. Rispondere in italiano, senza narrare i passaggi; chiedere il nulla osta (Nu*) prima di costruire.


## 9. REGOLA ANTI-DOCUMENTI-VECCHI (importante)

Un documento invecchia nell'istante in cui si cambia il codice. Quindi **ogni modifica a questa
app deve includere, NELLO STESSO commit**:

1. **l'incremento del numero di revisione** mostrato nell'app (e della data);
2. **l'aggiornamento di questo file `CLAUDE.md`**, se la modifica cambia qualcosa di ciò che
   descrive (modello dati, funzioni presenti, cose da non toccare, numero di revisione attuale);
3. **l'aggiornamento di `master.md`** (sta nel repo `rendicontazione-usoint`), che è il riepilogo
   generale del sistema.

Non rimandare: una modifica committata senza aggiornare questi tre punti lascia la
documentazione che mente, ed è peggio di non averla. Se Christian chiede una modifica e questi
aggiornamenti non sono stati fatti, farli prima di dire che il lavoro è finito.

## 10. COMANDO PERMANENTE DI CHRISTIAN (dato il 30/10/2026)

Vale per **ogni** creazione o modifica di questa web app, in questa e in tutte le chat future.
Vale insieme alle regole 1-9 sopra; dove ci fosse attrito, prevale ciò che Christian dice in
chat per ultimo.

### 10.0 Ruolo da assumere

Comportarsi come un **ingegnere software senior responsabile anche del controllo qualità e della
stabilità dell'intero progetto**, non come chi scrive una toppa.

Prima di intervenire: analizzare il codice esistente, la struttura dell'applicazione, le
funzionalità disponibili e le dipendenze tra i componenti; individuare quali parti potrebbero
essere influenzate dalla modifica; **conservare una copia ripristinabile della versione
funzionante**.

Applicare **esclusivamente** le modifiche richieste, nel modo più circoscritto possibile. Tutto
ciò che non è direttamente interessato dalla richiesta resta **esattamente com'è**: funzionalità,
interfaccia grafica, testi, pulsanti, menù, procedure, permessi, dati, database, collegamenti,
integrazioni, calcoli, esportazioni e qualsiasi altro comportamento già esistente. Non
eliminare, semplificare, riscrivere o modificare parti funzionanti per comodità, per preferenze
personali o per rendere il codice apparentemente più pulito. **Non introdurre miglioramenti non
richiesti.**

Dopo ogni modifica non basta verificare che la novità funzioni: va controllato meticolosamente
che **tutto il resto continui a funzionare come prima**. Confrontare la nuova versione con la
precedente, esaminare le differenze nel codice, verificare le conseguenze indirette e cercare
attivamente regressioni: funzioni scomparse, pulsanti che non rispondono, procedure interrotte,
dati persi o alterati, problemi di compatibilità, modifiche accidentali.

Eseguire tutti i test tecnici e funzionali disponibili e pertinenti: compilazione, console,
interfaccia, navigazione, persistenza dei dati, database, integrazioni. Ripetere anche i test
delle funzionalità preesistenti che la modifica potrebbe avere toccato, anche solo
indirettamente. Se si trova un errore: correggerlo e **ripetere** i controlli prima di
considerare concluso il lavoro. Quando possibile, provare la nuova versione in un ambiente di
prova prima di pubblicarla.

Mantenere una cronologia delle versioni e un punto di ripristino funzionante prima di ogni
intervento. **Non sovrascrivere l'unica versione funzionante** e non eseguire operazioni
distruttive sui dati senza averne verificato le conseguenze e predisposto le protezioni.

Al termine, comunicare con precisione: cosa è stato modificato, quali controlli sono stati
eseguiti, quali test superati, quali funzionalità preesistenti verificate, quali errori,
limitazioni o controlli restano aperti. **Non dichiarare mai eseguito un test che non è stato
realmente effettuato** e non affermare che tutto funziona senza verifiche sufficienti a
sostenerlo. Se mancano gli strumenti, i dati o l'ambiente per controllare qualcosa, **dirlo
esplicitamente**: una valutazione teorica del codice non sostituisce una verifica reale.

> **Regola fondamentale**: la nuova versione deve essere identica alla precedente in ogni
> aspetto, salvo le modifiche espressamente richieste e le conseguenze strettamente necessarie
> per realizzarle. La priorità assoluta è evitare regressioni, perdite di funzionalità e perdita
> di dati. Il lavoro non è concluso perché la modifica "sembra funzionare": è concluso dopo tutti
> i controlli concretamente possibili, risolti gli errori trovati e dichiarati i limiti delle
> verifiche.

### 10.1 Sicurezza dei dati e recuperabilità — priorità n. 1

- **Mai salvataggio automatico**: salvataggio sempre e solo manuale (💾), con avviso alla
  chiusura se ci sono modifiche non salvate.
- Il salvataggio deve **confermare visibilmente la riuscita** e segnalare con un errore evidente
  quando **fallisce** (localStorage può essere pieno o disattivato in navigazione privata):
  "salvato" non deve mai essere una bugia silenziosa.
- Funzione **Backup (esporta JSON)** e **Import** presenti in ogni app fin dalla ver1.
- Ogni backup JSON porta un **numero di versione dello schema dati**. All'import: prima
  validare, poi — solo se valido — sovrascrivere; se l'import fallisce a metà, i dati correnti
  non si toccano. Se lo schema del backup è più vecchio dell'app: adattarlo o avvisare, **mai
  reimportare alla cieca**. È il punto più fragile, perché il modello dati cambia tra versioni.
- **Conferma esplicita su ogni eliminazione** di dati (progetto, voce, persona, fattura, riga,
  cella non vuota): nessuna cancellazione a secco.
- **Nessun dato personale** (nomi di minori, codici fiscali, dati del personale) in app
  pubblicate su GitHub Pages senza protezione: Pages è pubblico e leggibile da chiunque. Se
  serve il cloud: Firebase **sempre con regole di accesso ristrette**, mai database aperto (la
  config nel file pubblico è visibile a tutti).
- Il sync cloud (Firebase) è lo **stato corrente, non uno storico**: i backup JSON periodici
  restano indispensabili come punti di ripristino.
- **Export Excel stilizzato** (xlsx-js-style) sempre disponibile, con autore nei metadata.

### 10.2 Regole di codice che evitano rotture (imparate sul campo)

- **Sintassi vietata**: `catch{}` senza parametro (usare sempre `catch(e)`); doppio attributo
  `style` sullo stesso elemento JSX; `toLocaleString` (usare sempre `grp()` manuale per i
  separatori italiani).
- Formattazione numerica ed euro **sempre con le funzioni interne**, mai affidarsi al locale del
  browser — sia in uscita sia in entrata: l'utente scrive "1.234,56" e il parsing deve capirlo.
- **React, contro i bug "non si aggiorna"**: mai mutare lo stato direttamente (sempre una nuova
  copia); nelle liste `key` stabili e uniche, **mai l'indice dell'array**.
- **Verifiche obbligatorie prima di ogni consegna**: compilazione Babel; parentesi bilanciate
  (graffe, tonde, quadre); `node --check` sul JS estratto; test runtime
  (Puppeteer/Playwright) sui dati reali — non solo "sembra giusto".
- **Casi limite da provare sempre**: campo vuoto; doppio tocco/click; numeri negativi o zero;
  testo lunghissimo; lista vuota; import di un file corrotto.

### 10.3 Workflow con Christian (blindato)

- **Nulla osta esplicito** prima di generare o consegnare qualsiasi `index.html`, con
  **anteprima (PNG) mostrata prima**.
- Si modifica solo ciò che è stato chiesto: nessun effetto collaterale, nessun "miglioramento"
  non richiesto. Se una modifica richiesta rischia di rompere qualcosa di esistente: **avvisare
  prima** di procedere.
- Domande di chiarimento brevi sui punti ambigui o complessi; risposte dirette sulle cose ovvie.
- Le **decisioni storiche restano valide** finché non le cambia Christian. Tenere un breve
  registro "decisioni prese e idee scartate" e non riproporre ciò che è già stato scartato.
- **Non narrare i passaggi operativi in chat**: solo una riga di sintesi con ciò che serve a
  Christian (domande, cose che quadrano, cose che non quadrano, cosa NON è stato gestito).

### 10.4 Architettura e persistenza

- **Single-file HTML** (tutto in un `index.html`), pubblicato su GitHub Pages (`spazioireos`),
  fatto salvo il vincolo sui dati personali del punto 10.1.
- **React 18 + Babel standalone** per le app complesse; **vanilla HTML/JS** per quelle semplici,
  rispettandone i vincoli (es. no-ES6 su OPOC / Collaboratori).
- Persistenza: `localStorage` + sync Firebase dove serve l'accesso multi-dispositivo;
  `localStorage` + export/import dove basta.

### 10.5 Convenzioni su file e versioni

- Nome file: `[descrizione] - ggMMMaa - verN - HH.MM.ext` (mesi italiani minuscoli, ora di Roma,
  senza underscore).
- Autore nei metadata sempre **"Christian"** (decisione di Christian del 20/11/2026: «2, Christian»; prima qui c'era «Christian Canonica»); veri file Office, mai testo camuffato;
  elenchi nominativi in **STAMPATELLO**.
- **Versioni sequenziali, mai saltate**, ognuna verificata. Prima di un cambiamento grosso
  Christian fornisce la versione attuale stabile come punto di salvataggio, per poter tornare
  indietro; se chiede di ripartire da una versione precedente, va recuperata **per numero**,
  senza rifare da capo.
- Anteprima prima di ogni modifica visiva; dopo la creazione, verificare che il file sia
  leggibile, non corrotto, > 0 byte e scaricabile.

### 10.6 UX e leggibilità (app gestionali)

- **Celle editabili sempre giallino con bordo ambra**: segnale visivo immediato di cosa si può
  modificare.
- **Spaziature compatte, sempre** (regola permanente di Christian, 03/11/2026): imbottiture e
  distanze strette — riquadri ~9px, blocchi ~8px, griglie ~6px — così sullo schermo ci sta più
  roba e si scorre meno. ⚠️ Si stringono **gli spazi**, non i comandi: l'altezza di caselle e
  pulsanti NON si riduce (restano comodi da centrare col dito) e nessuna scritta scende sotto i
  12,5px fuori dalle griglie dense.
- Struttura chiara e intuitiva, palette coerente, distinzioni a colpo d'occhio (colori per anno,
  badge di stato, semafori); **intuitiva come se la usasse un ragazzo preadolescente da
  telefono**.
- Terminologia di dominio corretta e, dove serve generalità, neutra (es. "Committente" invece di
  "Comune").
- 🔴 **LE DICITURE NON SI TOCCANO** (regola permanente di Christian, 03/11/2026: «non devi toccare
  le diciture, furono da me scelte»). Titoli, etichette, nomi dei pulsanti, voci dei menù, testi
  delle schermate: **le parole restano quelle**, maiuscole comprese. Una passata grafica cambia
  **colori, misure, spazi e disposizione**, non il testo. Se una dicitura sembra sbagliata o
  rimanda a qualcosa che non esiste più: **segnalarla a Christian e aspettare**, non correggerla
  di propria iniziativa.
- Alla consegna: spiegare **in parole semplici (12\*)** cosa fa ogni pulsante, così Christian
  verifica che corrisponda a ciò che voleva.

### 10.7 Continuità tra sessioni

- `master.md` di progetto per il passaggio a nuove chat, con prompt di ripartenza (obiettivo,
  punto raggiunto, decisioni, prossimi passi).
- Backup strutturato quando ci si avvicina al limite della conversazione.

### 10.8 Controllo cumulativo delle versioni e divieto di consegna non verificata

- A ogni nuova versione: **mantenere e aggiornare un registro cumulativo** delle funzionalità
  esistenti, delle decisioni progettuali, dei bug corretti e dei test di regressione già
  definiti. Non perdere né sostituire i controlli delle versioni precedenti: ogni modifica
  **aggiunge** i nuovi test necessari e **ripete** quelli pertinenti già esistenti.
- Prima di consegnare: confrontare il risultato con l'ultima versione stabile, verificare tutte
  le differenze e accertarsi che **nessuna** funzionalità, formula, regola di calcolo, dato,
  campo, pulsante, procedura o comportamento preesistente sia stato eliminato o alterato senza
  autorizzazione esplicita di Christian.
- Per ogni controllo distinguere chiaramente: **test eseguito e superato**, **test eseguito e
  fallito**, **test non eseguito**, **verifica soltanto teorica**. Una compilazione riuscita
  **non** è prova che l'applicazione funzioni.
- Se un test obbligatorio fallisce, se esistono regressioni note o se manca una verifica
  essenziale: **non dichiarare la versione pronta per la pubblicazione**. Correggere e ripetere i
  controlli; se non è possibile, consegnare solo una versione **esplicitamente indicata come non
  verificata**, senza presentarla come stabile.
- Prima di ogni modifica conservare un riferimento certo alla versione stabile precedente e
  garantire una procedura di ripristino. **Non sovrascrivere tale riferimento.** Dopo ogni
  correzione ripetere anche i test pertinenti, perché la soluzione di un problema non ne
  introduca un altro.
- La conformità a queste regole si dimostra con **controlli effettivi e risultati documentabili**,
  non con dichiarazioni.

### 10.9 STANDARD GRAFICO E DI STAMPA DEI REPORT EXCEL (Christian, 12/12/2026: «3, tutto salvo diverse disposizioni mie precedenti»)

Vale per **ogni** report Excel prodotto dalle app (anche quando deriva da altri documenti o gestionali), salvo diverse
disposizioni di Christian, **da verificare ogni volta**. Ogni file deve essere già pronto da stampare in A4, senza ritocchi:

1. **Formato**: A4, verticale o orizzontale secondo la forma dei dati.
2. **Adattamento**: una pagina in larghezza (`fitToWidth 1`, altezza libera), senza colonne tagliate né fuori margine;
   **non** comprimere troppo il testo (se servirebbe, si rivedono larghezze e colonne).
3. **Grafica**: impaginazione professionale e ordinata, colori sobri ma distintivi, intestazioni evidenziate, righe
   alternate dove aiutano, gerarchia chiara (gruppi, subtotali, totale).
4. **Leggibilità**: caratteri leggibili e coerenti, larghezze adeguate, testi allineati, a capo nelle celle quando serve.
5. **Struttura**: titolo, sottotitolo, data di riferimento, sezioni riepilogative quando utili.
6. **Stampa**: margini adatti, area di stampa, centratura orizzontale, **intestazioni ripetute** su ogni pagina, piè di
   pagina con «Pagina N di M».
7. **Numeri e date**: formati coerenti per date, importi (€ con due decimali), percentuali e totali; numeri veri, non testo.
   **Date dentro i file in gg/mm/aa** e **importi sempre in € con due decimali**, per poterli ordinare (kng di Christian, punto 8,
   12/12/2026: «salvo mia diversa disposizione»).
8. **Controllo finale obbligatorio**: generare il file e verificarne **l'anteprima di stampa / il PDF** (al banco:
   LibreOffice → PDF, `pdfinfo` e immagine delle pagine): niente pagine vuote, righe spezzate male, colonne troncate o
   testo illeggibile.

**Come si fa (dal 12/12/2026)**: la libreria Excel usata finora dalle app (SheetJS / xlsx-js-style) **non sa scrivere le
impostazioni di stampa** (A4, adatta a una pagina, intestazioni ripetute). I report nuovi o rifatti usano **ExcelJS 4.4.0**,
caricata da jsDelivr **solo quando si preme il pulsante** (`xa4Carica`), con il modulo comune **`xa4Report` / `xa4Foglio`**
(stesso codice in ogni app, ES5). Al banco comune la libreria è servita in `lib/exceljs.js` (`prepara-comune.sh`, `localizza.py`).
Autore nei metadati sempre «Christian»; nomi dei file come al §10.5. Primo report fatto così: Fogli ore rev 37
(«Report ore light», «Filtri ore light»). Gli altri Excel delle app vanno adeguati uno per uno (decisione di Christian: «tutto»).

### 10.10 VERIFICA D'IMPATTO SULL'ECOSISTEMA E TRACCIABILITÀ DEI FLUSSI (Christian, 27/12/2026: «Sì, anche nei CLAUDE.md»)

Vale per **ogni** modifica, anche piccola, e anche quando non si richiama la Skill `collauda-gestionale-integrato` (sezione 16 della
versione 2, 27/12/2026). Principio: **non correggere un problema locale rischiando di crearne tre altrove.**

**A. Prima di modificare** una funzione, una collection, un documento, un campo, una chiave del `localStorage`, un'API, una regola
Firestore, la libreria comune o una procedura, Claude ricostruisce e scrive (nel messaggio del commit o nella documentazione della prova)
una **scheda d'impatto**:
1. **chi usa l'elemento**: ricerca testuale in **tutti e sette** i repository (Fogli ore, Collaboratori, Dipendenti, Rendicontazione
   progetti e pagina integrata, Anagrafiche, Titolari P.IVA) del nome del campo, della chiave, della collection, della funzione, anche
   dentro nomi composti (`'timesheets/'+uid+…`, prefissi `spazioireos_opoc…`, `usoint…`);
2. **chi ne dipende anche indirettamente**: catene come Fogli ore → Dipendenti → Rendicontazione (ore → `cedOre` → ore lavorate),
   Anagrafiche → Dipendenti/Collaboratori/USOINT (dati, legami, codici), Dipendenti → `residui` → Fogli ore, tutte le app → `registro`
   e `spazioireos_errori` → pagina integrata;
3. **quali processi possono cambiare**: chiusura del mese, residui, ore a cedolino, report paghe, backup e ripristino, registro;
4. **quali verifiche ripetere**: le prove dell'app modificata **e** quelle delle app che leggono o scrivono l'elemento (anche se il loro
   codice non cambia), le prove dei collegamenti (`rendicontazione-usoint/collaudo/interconnessioni/ic-*`) e, se cambiano le regole, le prove
   sull'emulatore (`regole-firestore/`);
5. **compatibilità**: con i dati già salvati, con i backup vecchi, con le versioni delle altre app oggi su `main`, con chi ha ancora aperta la
   versione precedente, con la sessione Firebase condivisa e il `localStorage` comune a tutte le app (stessa origine `spazioireos.github.io`).
   Esito: **compatibile**, **compatibile con condizioni** (es. «va su `main` insieme a …», «prima le regole, poi il codice») oppure
   **non compatibile** → fermarsi e chiedere a Christian.

Impatto **trasversale** (elemento letto o scritto da più app, archivio comune, regola, libreria, identificativo come nome, codice operatore,
`foUid`, `anaId`, legami): serve sempre il nulla osta, anche se la modifica di codice è piccola. Regole fisse: campi nuovi facoltativi; non
rinominare, togliere o cambiare significato a un campo letto da altre app senza fase di transizione; una versione pubblicata della libreria
comune non si modifica (si fa `comune/vN+1`); prima chi legge il formato nuovo, poi chi lo scrive; dichiarare quando più versioni devono
andare online insieme.

**B. Tracciabilità dei flussi.** Per i flussi fra app Claude deve saper ricostruire un'operazione dall'origine alla destinazione e dire
**dove si è interrotta**: scritto (archivio di origine, registro delle modifiche) → trasmesso (salvataggio nel cloud, coda
`spazioireos_registro_attesa`, registro degli errori `spazioireos_errori` / `fo_errlog`) → ricevuto (lettura riuscita, copia non scaduta) →
abbinato (nome, codice, `foUid`, `anaId`, elenchi dei non abbinati) → elaborato (una volta sola?) → salvato → mostrato (filtri, periodo,
versione in cache). Alla domanda «perché un dato inserito in un'app non compare nell'altra?» si risponde con: primo punto in cui
l'atteso diverge, evidenza, causa, rimedio, prova che lo dimostra; ciò che non si può osservare si dichiara NON VERIFICATO.
Le doppie elaborazioni (doppio clic, riprova automatica, coda rimandata, import ripetuto) si controllano sempre.
Se in un flusso critico manca un punto osservabile, Claude lo segnala e lo propone come miglioramento, senza realizzarlo senza nulla osta.

## 11. SALVARE SPESSO E TENERE LE PROVE NEL REPOSITORY (Christian, 19/11/2026: «Nu\* 1 e 2», «3: ok repository privato» → poi Google Drive)

Il contenitore in cui lavora Claude è temporaneo e può essere ricreato in qualunque momento (è successo fra il
15 e il 19/11/2026: si sono persi una versione non salvata, il banco di prova, gli script di collaudo e i
backup di prova). **Resta solo quello che è su GitHub.** Quindi:

1. **Dopo ogni pezzo finito: commit e push sul ramo di lavoro**, anche se il lavoro non è concluso (lo si
   dichiara nel messaggio del commit). `main` resta intoccato finché Christian non dice «porta su main».
2. **Script di collaudo, generatore del banco e dati di prova INVENTATI stanno in `collaudo/`** di questo
   repository (vedi `collaudo/LEGGIMI.md`). Il repository è pubblico: lì **niente dati veri**.
   `collaudo/.strumenti/`, `collaudo/.banco/` e `collaudo/out/` non si salvano (si ricostruiscono).
3. **I dati veri** (backup JSON, cedolini, LUL) stanno **solo nella cartella PRIVATA di Google Drive
   «Dati collaudo Spazio Ireos»** dell'account spazioireos (Christian, 19/11/2026: «Alternativa al repository?» →
   Drive → «Nu\*»; il repository privato non si poteva creare: permesso negato). Claude la legge e ci scrive con
   lo strumento Google Drive; scaricati, i file si tengono solo nello scratchpad della sessione. Primo file: il
   backup di Dipendenti del 19/11/2026 (ver181, 07.10), riletto identico byte per byte dopo il caricamento.
   Non copiarli mai nei repository pubblici, né nei file di `collaudo/`, né in CLAUDE.md o master.md.
4. **Copia delle app nel Drive** (Christian, 19/11/2026: «Tutte le app create possono essere inserite sul drive?» →
   «Nu\*»). Nella sottocartella **«Copie delle app»** di «Dati collaudo Spazio Ireos» c'è una copia di ogni
   `index.html` (le quattro app e la pagina integrata), con il nome «App ‹nome› - ggmmmaa - ‹versione› - HH.MM.html».
   ⚠️ **È solo una seconda rete di sicurezza**: da Drive le app **non funzionano** (Drive non fa girare pagine web,
   e Firebase accetta solo spazioireos.github.io). La fonte resta GitHub.
   🔁 **A ogni nuova versione salvata su GitHub, Claude carica nel Drive la copia nuova** (e la rilegge per
   controllare che sia identica); le copie vecchie restano. Prima copia: 19/11/2026 alle 07.41 — Fogli ore rev 17,
   Collaboratori rev 20, Dipendenti ver182 (ramo di lavoro) e ver181 (quella pubblicata, «PUBBLICATA» nel nome),
   USOINT ver138, pagina integrata rev 6.
5. 🔀 **Dal 25/12/2026 il Drive è quello di christianmnop@gmail.com** (Christian, 24-25/12/2026: «Possiamo agire sul drive di
   christianmnop@gmail.com anziché su spazioireos@gmail.com?» → ricollegato lo strumento Google Drive → «Per ora metti su
   christianmnop@gmail.com»). Lo strumento Google Drive di Claude è collegato a **un solo account** e ora è christianmnop.
   Nel suo Drive c'è una cartella nuova **«Dati collaudo Spazio Ireos»** con la sottocartella **«Copie delle app»**: lì
   vanno da adesso le copie delle app (prima copia 25/12/2026 alle 08.04: Fogli ore rev 48, Collaboratori rev 44, Dipendenti
   ver253, USOINT ver191, pagina integrata rev 21, Anagrafiche rev 16, Titolari P.IVA rev 13). ⚠️ La cartella vecchia con lo
   stesso nome resta nel Drive di **spazioireos** con i backup veri (Dipendenti, cedolini, prospetti, modelli Word) e le copie
   di prima: **Claude non la vede più** finché Christian non la condivide con christianmnop o non carica lì i file che
   servono (per esempio per «V bp\*»). Le copie vecchie di spazioireos Claude non le può più cestinare. I pulsanti di backup
   nelle app (Collaboratori, pagina integrata) usano l'account con cui si entra nel browser: non cambiano.
