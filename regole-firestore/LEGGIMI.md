# Regole di sicurezza Firestore — progetto `rendicontazione-usoint`

Copia di riferimento delle regole del database di **Rendicontazione progetti (USOINT)**. Le regole vere vivono nella
console Firebase (`rendicontazione-usoint` → Firestore Database → Regole): questa cartella ne tiene una copia, perché
la console non è un archivio. Le regole del progetto delle altre app (`spazio-ireos-foglio-ore`) stanno invece in
`regole-firestore/` del repository `spazioireos-foglio-ore`.

| File | Che cos'è |
|---|---|
| `regole-in-vigore-23dic26.rules` | Il testo **in vigore il 23/12/2026**, incollato in chat da Christian dalla console (copiato qui da Claude, identico). |
| `regole-usoint-25dic26.rules` | ✅ **Pubblicate** dal 26/12/2026 (Christian: «pubblicate»; il testo in console non è stato riletto da Claude). (Fase 2, registro delle modifiche): come prima `users/<uid>/kv` letto e scritto solo dal proprietario; in più `users/<uid>/registro` che il proprietario legge e a cui **aggiunge** righe (ora del server, il suo codice, campi controllati), senza poterle cambiare o cancellare. Provate sull'emulatore: `test-registro.mjs` con `USO=1` (repository di Fogli ore) **11/0**. |

## Che cosa dicono

Ogni account legge e scrive **solo** la propria parte del database, `users/<il suo codice>/…` (in USOINT le chiavi
stanno in `users/<uid>/kv/<chiave>`). Senza accesso non si legge niente e nessun account vede i dati di un altro.
Sono coerenti con l'app (ver190) e con la pagina integrata rev 18, che leggono solo `users/<uid>/kv`.

⚠️ **Punto debole, piccolo** (segnalato a Christian il 23/12/2026): chiunque si registri si crea uno spazio suo e può
riempirlo di dati (non tocca i dati di Christian, consuma lo spazio gratuito di Firebase). Rimedio senza toccare il
codice: Authentication → Impostazioni → Azioni utente → togliere «Abilita creazione (registrazione)». Scelta di Christian.

Prove sull'emulatore: non ancora fatte (per regole così semplici non sono state chieste).
