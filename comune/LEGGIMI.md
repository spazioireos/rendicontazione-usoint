# Libreria comune del gestionale (`comune/`)

Codice in comune fra le app del gestionale Spazio Ireos (Fase 0, F1; Christian, 23/12/2026: «Nu\*» sul piano).
Le app stanno tutte su `spazioireos.github.io`, quindi caricano tutte lo stesso file:

    <script src="https://spazioireos.github.io/rendicontazione-usoint/comune/v1/gestionale.js"></script>

## Regole

1. **Una versione pubblicata non si modifica più.** `comune/v1/` resta com'è; una correzione o un'aggiunta va in `comune/v2/`,
   e ogni app passa alla v2 solo dopo essere stata riprovata. Per tornare indietro un'app rimette il percorso di prima.
2. **ES5**, nessuna dipendenza, nessun cloud, nessun dato delle persone salvato.
3. **Se la libreria non si carica, l'app funziona come prima**: le app la usano sempre con `if (window.GSI) …`.
4. **Le funzioni esistenti delle app non si spostano qui in blocco**: il 23/12/2026 il confronto ha mostrato che export Excel A4,
   colori dei pulsanti e confronto dei nomi sono **versioni diverse** da app ad app. Si sposta una funzione solo quando si tocca
   quell'app, e solo dopo aver provato che il risultato resta identico.

## v1 (23/12/2026)

| Parte | Che cosa fa |
|---|---|
| `GSI.nomi.chiave(s)` / `uguali(a, b)` | confronto dei nomi: maiuscole, spazi unici, senza accenti, senza apostrofo in fine di parola. Stesso risultato di `foChiave` di Dipendenti e Collaboratori e di `normA` (in maiuscolo) di USOINT: 0 differenze su 20.000 nomi casuali (unica eccezione, voluta: USOINT legge il numero 0 come vuoto). |
| `GSI.errori.avvia(app, rev)` | raccoglie gli errori di pagina e le promesse rifiutate nel registro del browser `spazioireos_errori` (ultimi 50; mail, codici fiscali e numeri lunghi coperti; messaggi al più 200 caratteri; lo stesso errore ripetuto entro 5 secondi una volta sola). |
| `GSI.errori.registra(tipo, msg)` | aggiunge a mano una riga (per esempio «database», «salvataggio»); non lancia mai errori, nemmeno a memoria piena. |
| `GSI.collegamenti.leggi()` / `indirizzo(base, param)` | legge e scrive `#persona=COD&progetto=…&mese=…&scheda=…`; senza `#` non c'è niente da fare. |

**Chi la usa**: Anagrafiche dalla rev 14. **Prove**: `collaudo/comune-v1.cjs` (25/0, senza browser) e `anagrafiche/collaudo/fa-rev14.cjs`.
Al banco comune la libreria è servita in `lib/gestionale-v1.js` (`prepara-comune.sh`, `localizza.py`).
⚠️ Il registro degli errori non si vede ancora a video: la schermata che lo mostra arriverà (P10, Fase 1) con l'anteprima.

## v2 (25/12/2026, Fase 2, P1: registro delle modifiche)

`comune/v2/gestionale.js` = la v1 **identica** (`versione: "v2"`) più `GSI.registro`. Christian, 25/12/2026: «Si. Si. Browser. Per intero. Si».

| Parte | Che cosa fa |
|---|---|
| `GSI.registro.differenze(prima, dopo, {etichette, ignora})` | i campi cambiati fra due oggetti, `[{c, p, d}]` (etichetta, prima, dopo), valori **per intero** (al più 200 caratteri l'uno); sì/no per i vero/falso, virgola nei numeri. |
| `GSI.registro.scrivi(coll, dest, riga, utente)` | aggiunge una riga `{quando: ora del server, uid, chi, app, rev, azione, oggetto, campi (al più 200), nCampi, nota}`. Se non si scrive entro 10 s resta in attesa nel browser (`spazioireos_registro_attesa`, al più 300) e va nel registro degli errori. Non lancia mai errori. |
| `GSI.registro.riprova(coll, dest, utente)` | rimanda le righe in attesa dello stesso account, con la nota «scritta in ritardo: salvataggio del …». |
| `GSI.registro.inAttesa(dest)` | quante righe aspettano in questo browser. |

Destinazioni: «esterni» (collection `registro` del progetto `spazio-ireos-foglio-ore`) e «usoint» (`users/<uid>/registro` del progetto `rendicontazione-usoint`).
Le righe non si modificano e non si cancellano (regole `regole-25dic26.rules` di Fogli ore e `regole-usoint-25dic26.rules` di questo repository, pubblicate da Christian il 26/12/2026).
**Chi la usa**: Anagrafiche rev 17, Titolari P.IVA rev 14 (su `main` dal 25/12/2026); Dipendenti ver254 e USOINT ver192 (su `main` dal 26/12/2026); Fogli ore rev 49 e Collaboratori rev 46 (su `main` dal 26/12/2026; Collaboratori usa solo `differenze`: il suo registro sta nel browser); le legge la pagina integrata rev 22 («📜 Registro»).
**Prove**: `collaudo/comune-v2.cjs` 31/0 (dentro anche la prova della v1 rifatta sulla v2: 25/0). Al banco: `lib/gestionale-v2.js`.


## v3 (27/12/2026: riprova senza doppioni; collaudo del 27/12, B14-C7; Christian: «Nu*»)

`comune/v3/gestionale.js` = la v2 **identica** (`versione: "v3"`) salvo `GSI.registro.riprova` e il segno `k` sulle righe in attesa.
Con la v2, due riprova partite insieme sulla stessa coda (due schede che rientrano nello stesso momento, oppure due salvataggi di fila) mandavano
**due volte** ogni riga in attesa (misurato: 4 righe invece di 2). La v3 segna ogni riga «presa» (ora in millisecondi) **prima** di spedirla e salta
quelle prese da meno di 60 s; alla fine rilegge la coda e toglie **solo** le righe arrivate (le righe aggiunte nel frattempo, anche da altre app, restano);
alle non arrivate toglie il segno. Se la pagina si chiude a metà, dopo 60 s la riga si rimanda (meglio una riga in più che una persa). Le righe scritte
dalla v2 (senza `k`) ricevono il segno alla prima riprova: v2 e v3 possono convivere nello stesso browser (ogni app ha la sua destinazione).
**Chi la usa**: Dipendenti ver255 (sul ramo di lavoro dal 27/12/2026, non ancora su `main`). Le altre app restano sulla v2 finché non passano una alla volta:
prima la v3 su `main`, poi ogni app. ⚠️ Finché un'app resta sulla v2 il doppio invio resta possibile per quell'app (Fogli ore: misurato).
**Prove**: `collaudo/comune-v3.cjs` 17/0 (dentro anche la prova della v2, e quindi della v1, rifatta sulla v3: 31/0). Al banco: `lib/gestionale-v3.js`.
