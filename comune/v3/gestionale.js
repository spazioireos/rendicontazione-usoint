/* Gestionale Spazio Ireos — LIBRERIA COMUNE v3 (27/12/2026; Christian: «Nu*» alla proposta B del collaudo del 27/12/2026).
   Indirizzo: https://spazioireos.github.io/rendicontazione-usoint/comune/v3/gestionale.js
   = v2 IDENTICA (nomi, errori, collegamenti, registro) salvo GSI.registro.riprova, che non manda più due volte la stessa riga in attesa:
     ogni riga in attesa ha un segno «k»; la riprova la segna «presa» (ora in millisecondi) PRIMA di spedirla, salta quelle prese da meno di
     60 secondi da un'altra riprova (stessa scheda o un'altra scheda), alla fine toglie dalla coda SOLO quelle arrivate (rilette dalla coda di
     quel momento, così non cancella righe aggiunte nel frattempo) e alle non arrivate toglie il segno «presa». Se la pagina si chiude a metà,
     dopo 60 secondi la riga si rimanda (meglio una riga in più che una persa). Le righe scritte dalla v2 (senza «k») ricevono il segno alla prima riprova.
   ⚠️ QUESTO FILE NON SI MODIFICA PIÙ DOPO LA PUBBLICAZIONE SU main: le correzioni vanno in comune/v4/.
   Regole: JavaScript ES5; niente dipendenze; le app la usano sempre con «if (window.GSI && GSI.registro) …»: senza la libreria l'app salva come prima.
   4. GSI.registro.differenze(prima, dopo, opz) — elenco dei campi cambiati [{c, p, d}] (etichetta, valore di prima, di dopo);
      GSI.registro.scrivi(coll, dest, riga, utente) — aggiunge una riga alla collection «registro» (solo aggiunta, ora del server);
                                                 se non si scrive, la riga resta in attesa NEL BROWSER («spazioireos_registro_attesa»);
      GSI.registro.riprova(coll, dest, utente) — rimanda le righe in attesa di quella destinazione e di quell'account, una volta sola;
      GSI.registro.inAttesa(dest)              — quante righe aspettano. */
(function (w) {
  "use strict";
  if (w.GSI && w.GSI.versione) { return; }
  var GSI = { versione: "v3", data: "27dic26" };

  /* ===== 1. Nomi ===== */
  function norm(s) { return String(s === null || s === undefined ? "" : s).replace(/\s+/g, " ").trim().toUpperCase(); }
  function chiave(s) {
    var t = norm(s);
    try { t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) {}
    t = t.replace(/['\u2019\u00b4`\u02bc]+(?=\s|$)/g, "");
    return t.replace(/\s+/g, " ").trim();
  }
  GSI.nomi = { norm: norm, chiave: chiave, uguali: function (a, b) { return chiave(a) !== "" && chiave(a) === chiave(b); } };

  /* ===== 2. Errori ===== */
  var LS_ERR = "spazioireos_errori", MAX_ERR = 50, MAX_MSG = 200;
  var app = "", rev = "", avviato = false, ultimo = { k: "", t: 0 };
  function pulisci(m) {
    var t = String(m === null || m === undefined ? "" : m).replace(/\s+/g, " ").trim();
    // niente dati delle persone nel registro: mail, codici fiscali e numeri lunghi vengono coperti
    t = t.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "‹mail›");
    t = t.replace(/\b[A-Za-z]{6}[0-9LMNPQRSTUV]{2}[A-Za-z][0-9LMNPQRSTUV]{2}[A-Za-z][0-9LMNPQRSTUV]{3}[A-Za-z]\b/g, "‹cf›");
    t = t.replace(/\b\d{7,}\b/g, "‹numero›");
    if (t.length > MAX_MSG) { t = t.slice(0, MAX_MSG - 1) + "…"; }
    return t;
  }
  function soloFile(u) { var s = String(u || ""); s = s.split("?")[0].split("#")[0]; var i = s.lastIndexOf("/"); return i >= 0 ? s.slice(i + 1) : s; }
  function leggi() {
    try { var a = JSON.parse(w.localStorage.getItem(LS_ERR) || "[]"); return Object.prototype.toString.call(a) === "[object Array]" ? a : []; }
    catch (e) { return []; }
  }
  function registra(tipo, messaggio, dove) {
    try {
      var msg = pulisci(messaggio), adesso = Date.now(), k = tipo + "|" + msg;
      if (k === ultimo.k && adesso - ultimo.t < 5000) { return false; } // lo stesso errore ripetuto subito: una riga sola
      ultimo = { k: k, t: adesso };
      var a = leggi();
      a.push({ quando: new Date(adesso).toISOString(), app: app || soloFile(w.location && w.location.pathname) || "?", rev: rev, tipo: String(tipo || "pagina"), msg: msg, dove: pulisci(dove || "") });
      while (a.length > MAX_ERR) { a.shift(); }
      w.localStorage.setItem(LS_ERR, JSON.stringify(a));
      return true;
    } catch (e) { return false; } // memoria piena o non disponibile: la raccolta non deve mai disturbare l'app
  }
  function avvia(nomeApp, revisione) {
    app = String(nomeApp || ""); rev = String(revisione || "");
    if (avviato || !w.addEventListener) { return false; }
    avviato = true;
    w.addEventListener("error", function (ev) {
      try {
        if (!ev || (ev.target && ev.target !== w && ev.target.tagName)) { return; } // file non caricati (immagini, script): non sono errori dell'app
        registra("pagina", ev.message || (ev.error && ev.error.message) || "errore", soloFile(ev.filename) + (ev.lineno ? ":" + ev.lineno : ""));
      } catch (e) {}
    });
    w.addEventListener("unhandledrejection", function (ev) {
      try { var r = ev && ev.reason; registra("promessa", (r && (r.message || r.code)) || String(r), ""); } catch (e) {}
    });
    return true;
  }
  function svuota() { try { w.localStorage.removeItem(LS_ERR); return true; } catch (e) { return false; } }
  GSI.errori = { avvia: avvia, registra: registra, leggi: leggi, svuota: svuota, chiave: LS_ERR, max: MAX_ERR };

  /* ===== 3. Collegamenti fra app ===== */
  function leggiCollegamento(h) {
    var s = String(h === undefined ? (w.location && w.location.hash) || "" : h).replace(/^#/, ""), o = {};
    if (!s) { return o; }
    var parti = s.split("&");
    for (var i = 0; i < parti.length; i++) {
      var p = parti[i].split("="), k = "", v = "";
      try { k = decodeURIComponent(p[0] || ""); v = decodeURIComponent(p.slice(1).join("=")); } catch (e) { continue; }
      if (/^(persona|progetto|mese|scheda)$/.test(k) && v) { o[k] = v; }
    }
    return o;
  }
  function indirizzo(base, param) {
    var q = [], k;
    for (k in param) { if (Object.prototype.hasOwnProperty.call(param, k) && param[k] !== "" && param[k] !== null && param[k] !== undefined) { q.push(encodeURIComponent(k) + "=" + encodeURIComponent(param[k])); } }
    return String(base || "").split("#")[0] + (q.length ? "#" + q.join("&") : "");
  }
  GSI.collegamenti = { leggi: leggiCollegamento, indirizzo: indirizzo };

  /* ===== 4. Registro delle modifiche (v2, riprova corretta nella v3) ===== */
  var LS_ATT = "spazioireos_registro_attesa", MAX_ATT = 300, MAX_CAMPI = 200, MAX_VAL = 200;
  function isArr(x) { return Object.prototype.toString.call(x) === "[object Array]"; }
  function isObj(x) { return x !== null && typeof x === "object" && !isArr(x) && !(x instanceof Date) && typeof x.toDate !== "function"; }
  function testo(v) {
    var t;
    if (v === null || v === undefined) { t = ""; }
    else if (typeof v === "boolean") { t = v ? "sì" : "no"; }
    else if (typeof v === "number") { t = isFinite(v) ? String(v).replace(".", ",") : ""; }
    else if (v instanceof Date) { t = isNaN(v.getTime()) ? "" : v.toISOString(); }
    else if (typeof v === "object" && typeof v.toDate === "function") { try { t = v.toDate().toISOString(); } catch (e) { t = ""; } }
    else if (isArr(v)) { var a = []; for (var i = 0; i < v.length; i++) { a.push(typeof v[i] === "object" && v[i] !== null ? JSON.stringify(v[i]) : testo(v[i])); } t = a.join(", "); }
    else if (typeof v === "object") { try { t = JSON.stringify(v); } catch (e) { t = ""; } }
    else { t = String(v); }
    t = t.replace(/\s+/g, " ").trim();
    if (t.length > MAX_VAL) { t = t.slice(0, MAX_VAL - 1) + "…"; }
    return t;
  }
  /* appiattisce: {a:{b:1}} -> {"a.b": 1}; gli elenchi di valori semplici restano un valore solo, quelli di oggetti vanno per posizione */
  function piatto(o, pref, out, ordine) {
    var k;
    for (k in o) {
      if (!Object.prototype.hasOwnProperty.call(o, k)) { continue; }
      var v = o[k], p = pref ? pref + "." + k : k;
      if (isObj(v)) { piatto(v, p, out, ordine); }
      else if (isArr(v) && v.length && isObj(v[0])) { for (var i = 0; i < v.length; i++) { if (isObj(v[i])) { piatto(v[i], p + "[" + (i + 1) + "]", out, ordine); } else { out[p + "[" + (i + 1) + "]"] = v[i]; ordine.push(p + "[" + (i + 1) + "]"); } } }
      else { out[p] = v; ordine.push(p); }
    }
    return out;
  }
  function ignorato(k, ign) {
    for (var i = 0; i < ign.length; i++) { var x = ign[i]; if (k === x || k.indexOf(x + ".") === 0 || k.indexOf(x + "[") === 0) { return true; } }
    return false;
  }
  function etichettaDi(k, et) {
    if (Object.prototype.hasOwnProperty.call(et, k)) { return et[k]; }
    var i = k.indexOf("."), r = k;
    if (i > 0 && Object.prototype.hasOwnProperty.call(et, k.slice(0, i))) { return et[k.slice(0, i)] + " — " + k.slice(i + 1); }
    return r;
  }
  function differenze(prima, dopo, opz) {
    opz = opz || {};
    var et = opz.etichette || {}, ign = opz.ignora || [], o1 = [], o2 = [];
    var a = isObj(prima) ? piatto(prima, "", {}, o1) : {}, b = isObj(dopo) ? piatto(dopo, "", {}, o2) : {};
    var chiavi = [], visto = {}, i, k, out = [];
    for (i = 0; i < o2.length; i++) { if (!visto[o2[i]]) { visto[o2[i]] = 1; chiavi.push(o2[i]); } }
    for (i = 0; i < o1.length; i++) { if (!visto[o1[i]]) { visto[o1[i]] = 1; chiavi.push(o1[i]); } }
    for (i = 0; i < chiavi.length; i++) {
      k = chiavi[i]; if (ignorato(k, ign)) { continue; }
      var p = testo(a[k]), d = testo(b[k]);
      if (p !== d) { out.push({ c: testo(etichettaDi(k, et)), p: p, d: d }); }
    }
    return out;
  }
  function leggiAtt() { try { var a = JSON.parse(w.localStorage.getItem(LS_ATT) || "[]"); return isArr(a) ? a : []; } catch (e) { return []; } }
  function scriviAtt(a) { try { while (a.length > MAX_ATT) { a.shift(); } if (a.length) { w.localStorage.setItem(LS_ATT, JSON.stringify(a)); } else { w.localStorage.removeItem(LS_ATT); } return true; } catch (e) { return false; } }
  function pulita(riga, utente) {
    var r = riga || {}, campi = isArr(r.campi) ? r.campi : [], c = [], i;
    for (i = 0; i < campi.length && i < MAX_CAMPI; i++) { c.push({ c: testo(campi[i].c), p: testo(campi[i].p), d: testo(campi[i].d) }); }
    var o = { uid: String((utente && utente.uid) || ""), app: testo(r.app).slice(0, 40), azione: testo(r.azione).slice(0, 80) };
    if (utente && utente.email) { o.chi = testo(utente.email); }
    if (r.rev) { o.rev = testo(r.rev); }
    if (r.oggetto && isObj(r.oggetto)) { var og = {}, k; for (k in r.oggetto) { if (Object.prototype.hasOwnProperty.call(r.oggetto, k) && r.oggetto[k] !== undefined && r.oggetto[k] !== null) { og[k] = testo(r.oggetto[k]); } } o.oggetto = og; }
    if (c.length) { o.campi = c; }
    o.nCampi = typeof r.nCampi === "number" ? r.nCampi : campi.length;
    if (r.nota) { o.nota = testo(r.nota); }
    return o;
  }
  function conOra(o) {
    var d = {}, k; for (k in o) { if (Object.prototype.hasOwnProperty.call(o, k)) { d[k] = o[k]; } }
    d.quando = w.firebase.firestore.FieldValue.serverTimestamp();
    return d;
  }
  function entro(p, ms) { return new Promise(function (ok, ko) { var t = setTimeout(function () { ko({ code: "deadline-exceeded", message: "il database non ha risposto" }); }, ms); p.then(function (v) { clearTimeout(t); ok(v); }, function (e) { clearTimeout(t); ko(e); }); }); }
  function inAttesa(dest) { var a = leggiAtt(), n = 0; for (var i = 0; i < a.length; i++) { if (!dest || a[i].dest === dest) { n++; } } return n; }
  /* riga = {app, rev, azione, oggetto, campi, nCampi, nota}; dest = nome della destinazione (es. «esterni», «usoint») */
  function scrivi(coll, dest, riga, utente) {
    var o = pulita(riga, utente);
    function inCoda(e) {
      var a = leggiAtt(); a.push({ dest: String(dest || ""), riga: o, il: new Date().toISOString(), k: nuovoK() }); scriviAtt(a);
      registra("registro", "riga del registro non scritta (" + ((e && (e.code || e.message)) || "errore") + "): resta in attesa nel browser", o.app);
      return { ok: false, attesa: true, errore: e };
    }
    try {
      if (!coll || !w.firebase || !w.firebase.firestore || !o.uid) { return Promise.resolve(inCoda({ message: "database non pronto" })); }
      return entro(coll.add(conOra(o)), 10000).then(function () { return { ok: true }; }, inCoda);
    } catch (e) { return Promise.resolve(inCoda(e)); }
  }
  var PRESA_MS = 60000;
  function nuovoK() { return String(new Date().getTime()) + "-" + Math.random().toString(36).slice(2, 10); }
  function riprova(coll, dest, utente) {
    if (!coll || !w.firebase || !utente || !utente.uid) { return Promise.resolve({ scritte: 0, restano: inAttesa(dest) }); }
    /* 1) presa, tutta sincrona: nessun'altra riprova può prendere le stesse righe */
    var a = leggiAtt(), ora = new Date().getTime(), da = [], i;
    for (i = 0; i < a.length; i++) {
      var e = a[i];
      if (!e || e.dest !== dest || !e.riga || e.riga.uid !== utente.uid) { continue; }
      if (typeof e.presa === "number" && ora - e.presa < PRESA_MS) { continue; }
      if (!e.k) { e.k = nuovoK(); }
      e.presa = ora; da.push({ k: e.k, riga: e.riga, il: e.il });
    }
    if (!da.length) { return Promise.resolve({ scritte: 0, restano: inAttesa(dest) }); }
    scriviAtt(a);
    var arrivate = {}, scritte = 0;
    /* 3) fine: si rilegge la coda di adesso, si tolgono solo le arrivate, alle altre si toglie «presa» */
    function chiudi() {
      var b = leggiAtt(), resta = [], j, mie = {};
      for (j = 0; j < da.length; j++) { mie[da[j].k] = true; }
      for (j = 0; j < b.length; j++) {
        if (b[j] && b[j].k && arrivate[b[j].k]) { continue; }
        if (b[j] && b[j].k && mie[b[j].k]) { delete b[j].presa; }
        resta.push(b[j]);
      }
      scriviAtt(resta);
      return { scritte: scritte, restano: da.length - scritte };
    }
    /* 2) invio, una riga dopo l'altra */
    function giro(j) {
      if (j >= da.length) { return Promise.resolve(chiudi()); }
      var r = da[j].riga, x = {}, k; for (k in r) { if (Object.prototype.hasOwnProperty.call(r, k)) { x[k] = r[k]; } }
      x.nota = testo(((r.nota ? r.nota + " · " : "") + "scritta in ritardo: salvataggio del " + String(da[j].il || "").replace("T", " ").slice(0, 16)));
      return entro(coll.add(conOra(x)), 10000).then(function () { scritte++; arrivate[da[j].k] = true; return giro(j + 1); }, function () { return giro(j + 1); });
    }
    try { return giro(0); } catch (e) { return Promise.resolve(chiudi()); }
  }
  GSI.registro = { differenze: differenze, testo: testo, scrivi: scrivi, riprova: riprova, inAttesa: inAttesa, chiave: LS_ATT, maxCampi: MAX_CAMPI };

  w.GSI = GSI;
})(typeof window !== "undefined" ? window : this);
