/* Gestionale Spazio Ireos — LIBRERIA COMUNE v1 (23/12/2026, Fase 0, F1; Christian: «Nu*» sul piano).
   Indirizzo: https://spazioireos.github.io/rendicontazione-usoint/comune/v1/gestionale.js
   ⚠️ QUESTO FILE NON SI MODIFICA PIÙ DOPO LA PUBBLICAZIONE SU main: una correzione o un'aggiunta va in comune/v2/,
   e ogni app passa alla v2 solo dopo essere stata riprovata. Così un errore qui non tocca le app provate con la v1.
   Regole: JavaScript ES5 (vale anche per Collaboratori, Titolari, Anagrafiche); niente dipendenze; niente cloud; niente dati delle
   persone salvati. Se questo file non si carica, le app devono funzionare come prima: usano sempre «if (window.GSI) …».
   Contiene SOLO cose nuove (nessuna funzione esistente delle app è stata spostata qui):
   1. GSI.nomi.chiave(s)       — confronto dei nomi: maiuscole, spazi unici, senza accenti, senza apostrofo in fine di parola
                                 (stessa regola di foChiave di Dipendenti e Collaboratori e di normA di USOINT, provata su gli stessi casi);
   2. GSI.errori.*             — raccolta degli errori di pagina e di salvataggio NEL BROWSER (ultimi 50, chiave «spazioireos_errori»);
   3. GSI.collegamenti.leggi() — lettura dell'indirizzo «#persona=COD&progetto=…» per aprire un'app su una scheda (solo se c'è). */
(function (w) {
  "use strict";
  if (w.GSI && w.GSI.versione) { return; }
  var GSI = { versione: "v1", data: "23dic26" };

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

  w.GSI = GSI;
})(typeof window !== "undefined" ? window : this);
