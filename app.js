/* Familien-Spiegel – Prototyp (Arbeitstitel)
   Ein gemeinsamer Bildschirm (Fernseher/Laptop) ist der "Host".
   Alle anderen treten per QR-Code mit dem Handy bei (verschlüsselte Nachrichten über einen öffentlichen MQTT-Vermittler). */
(function () {
  "use strict";

  // ---------------- Texte ----------------
  const T = {
    de: {
      title: "Familien-Spiegel", tagline: "Das Spiel, in dem jeder mal in die Haut der anderen schlüpft.",
      startHost: "Neues Spiel auf diesem Bildschirm starten",
      startHostHint: "Dieses Gerät wird der gemeinsame Bildschirm, z. B. Laptop oder Fernseher. Alle anderen machen mit dem Handy mit.",
      startLocal: "Ohne Handys spielen", startLocalHint: "Nur dieses eine Gerät, alles wird laut gesagt.",
      scan: "Mit dem Handy scannen", orOpen: "oder diese Adresse öffnen:", code: "Spielcode",
      players: "Mitspieler", noPlayers: "Noch niemand da. Scannt den Code mit dem Handy.",
      settings: "Einstellungen", length: "Spieldauer", short: "Kurz (ca. 15 Min.)", medium: "Mittel (30–45 Min.)", long: "Ganzer Abend",
      packs: "Themenpakete", p1: "Gute-Laune-Druck", p2: "Nicht gesehen werden", p3: "Rückblick und Ausblick",
      start: "Spiel starten", needPlayers: "Mindestens 2 Mitspieler nötig",
      joinTitle: "Mitspielen", yourName: "Dein Name", yourGen: "Zu welcher Generation gehörst du?",
      join: "Beitreten", connecting: "Verbinde mit dem Spiel …", waiting: "Du bist dabei! Warte, bis das Spiel startet.",
      lost: "Verbindung unterbrochen. Ich versuche es erneut …",
      notFound: "Spiel nicht gefunden. Ist der gemeinsame Bildschirm noch offen?",
      gen: { kind: "Kinder / Enkel", eltern: "Eltern", grosseltern: "Großeltern" },
      roleShort: { kind: "Enkel/Enkelin", eltern: "Mama/Papa", grosseltern: "Oma/Opa" },
      speaksAs: (n, r) => `${n} spricht als ${r}`, youSpeakAs: r => `Du bist dran! Du sprichst als ${r}.`,
      yourTurnHint: "Antworte laut, so wie diese Person antworten würde.",
      listen: (n) => `${n} ist dran. Hör gut zu!`,
      aboutPerson: n => `Alle raten laut. Danach löst ${n} auf.`, aboutYou: "Es geht um dich! Lass erst die anderen raten, dann löst du auf.",
      everyone: "Alle zusammen", everyoneHint: "Redet gemeinsam darüber.",
      anonHint: "Schreib deine Antwort. Niemand sieht, von wem sie ist.", send: "Abschicken", sent: "Danke! Warte auf die anderen.",
      voteHint: "Stimm anonym ab.", yes: "Ja", no: "Nein",
      pollHint: "Wähl eine Antwort. Es gibt kein Richtig oder Falsch.",
      waitingFor: (a, b) => `${a} von ${b} haben geantwortet`,
      reveal: "Aufdecken", next: "Weiter", done: "Fertig", joker: "Joker: Frage überspringen",
      answers: "Eure Antworten", result: "So habt ihr abgestimmt",
      decoyNote: "Ein paar Antworten hat das Spiel dazugemischt, damit niemand erraten kann, wer was geschrieben hat. Wollt ihr über eines dieser Themen sprechen? Entscheidet gemeinsam.",
      consentQ: "Die nächsten Fragen gehen tiefer. Wollt ihr weitermachen?", consentHint: "Ein einziges Nein genügt, dann bleiben wir bei leichteren Fragen. Niemand sieht, wer wie gestimmt hat.",
      consentYes: "Ja, tiefer gehen", consentNo: "Lieber nicht",
      deeperOk: "Alle sind bereit. Es geht tiefer.", deeperNo: "Wir bleiben bei leichteren Fragen. Völlig in Ordnung!",
      end: "Danke fürs Spielen!", endHint: "Frohe Weihnachten und ein gutes neues Jahr!", again: "Neue Runde",
      stage: s => ["", "Leicht", "Perspektivwechsel", "Tief"][s] || "",
      poll: "Festtags-Umfrage", didYouKnow: "Schon gewusst?",
      localAdd: "Name hinzufügen", localGen: "Generation", add: "Hinzufügen",
      localPoll: "Hand hoch: Wer ist für welche Antwort?", localAnon: "Jeder schreibt seine Antwort auf einen Zettel. Die Zettel werden gemischt und vorgelesen.",
      localVote: "Augen zu, Hand hoch für Ja.",
      peerErr: "Die Verbindung zum Spielserver klappt gerade nicht. Ihr könnt trotzdem ohne Handys spielen.",
      questionOf: (a, b) => `Frage ${a} von ${b}`, lang: "Sprache",
    },
    en: {
      title: "Family Mirror", tagline: "The game where everyone steps into someone else's shoes.",
      startHost: "Start a new game on this screen",
      startHostHint: "This device becomes the shared screen, e.g. a laptop or TV. Everyone else plays on their phone.",
      startLocal: "Play without phones", startLocalHint: "Just this one device, everything is said out loud.",
      scan: "Scan with your phone", orOpen: "or open this address:", code: "Game code",
      players: "Players", noPlayers: "Nobody here yet. Scan the code with your phone.",
      settings: "Settings", length: "Length", short: "Short (about 15 min)", medium: "Medium (30–45 min)", long: "Whole evening",
      packs: "Theme packs", p1: "Pressure to be cheerful", p2: "Feeling unseen", p3: "Looking back and ahead",
      start: "Start game", needPlayers: "At least 2 players needed",
      joinTitle: "Join the game", yourName: "Your name", yourGen: "Which generation do you belong to?",
      join: "Join", connecting: "Connecting to the game …", waiting: "You're in! Wait for the game to start.",
      lost: "Connection lost. Trying again …",
      notFound: "Game not found. Is the shared screen still open?",
      gen: { kind: "Children / grandchildren", eltern: "Parents", grosseltern: "Grandparents" },
      roleShort: { kind: "Grandkid", eltern: "Mum/Dad", grosseltern: "Grandma/Grandpa" },
      speaksAs: (n, r) => `${n} speaks as ${r}`, youSpeakAs: r => `Your turn! You speak as ${r}.`,
      yourTurnHint: "Answer out loud, the way this person would.",
      listen: (n) => `It's ${n}'s turn. Listen closely!`,
      aboutPerson: n => `Everyone guesses out loud. Then ${n} reveals the answer.`, aboutYou: "It's about you! Let the others guess first, then reveal.",
      everyone: "Everyone together", everyoneHint: "Talk about it together.",
      anonHint: "Write your answer. Nobody will see who wrote it.", send: "Send", sent: "Thanks! Waiting for the others.",
      voteHint: "Vote anonymously.", yes: "Yes", no: "No",
      pollHint: "Pick an answer. There's no right or wrong.",
      waitingFor: (a, b) => `${a} of ${b} have answered`,
      reveal: "Reveal", next: "Next", done: "Done", joker: "Joker: skip this question",
      answers: "Your answers", result: "How you voted",
      decoyNote: "The game mixed in a few extra answers so nobody can tell who wrote what. Would you like to talk about one of these topics? Decide together.",
      consentQ: "The next questions go deeper. Do you want to continue?", consentHint: "A single no is enough and we'll stay with lighter questions. Nobody sees who voted how.",
      consentYes: "Yes, go deeper", consentNo: "Rather not",
      deeperOk: "Everyone is ready. Let's go deeper.", deeperNo: "We'll stay with lighter questions. Totally fine!",
      end: "Thanks for playing!", endHint: "Merry Christmas and a happy new year!", again: "New round",
      stage: s => ["", "Light", "New perspective", "Deep"][s] || "",
      poll: "Holiday poll", didYouKnow: "Did you know?",
      localAdd: "Add a name", localGen: "Generation", add: "Add",
      localPoll: "Hands up: who picks which answer?", localAnon: "Everyone writes their answer on a slip of paper. Mix the slips and read them out.",
      localVote: "Eyes closed, hands up for yes.",
      peerErr: "The connection to the game server isn't working right now. You can still play without phones.",
      questionOf: (a, b) => `Question ${a} of ${b}`, lang: "Language",
    },
  };
  const GENS = ["kind", "eltern", "grosseltern"];
  const PEER_PREFIX = "famspiegel26-";

  // ---------------- Hilfsfunktionen ----------------
  const $app = document.getElementById("app");
  function el(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (k === "html") throw new Error("no html");
      else e.setAttribute(k, v === true ? "" : v);
    }
    for (const k of kids.flat()) if (k != null && k !== false) e.append(k.nodeType ? k : document.createTextNode(String(k)));
    return e;
  }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  const uid = () => Math.random().toString(36).slice(2, 10);
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function guessLang() { const s = store("fs_lang"); if (s) return s; return (navigator.language || "de").toLowerCase().startsWith("de") ? "de" : "en"; }

  function fill(text, lang, roleKey, personName) {
    let t = text;
    if (roleKey) {
      const r = T[lang].roleShort[roleKey];
      t = t.replace(/^\[(Rolle|Role|role)\]/, cap(r)).replace(/\[(Rolle|Role|role)\]/g, r);
    }
    if (personName) t = t.replace(/\[(Person|person)\]/g, personName);
    return t;
  }

  const params = new URLSearchParams(location.search);
  const roomParam = (params.get("room") || "").toUpperCase().replace(/[^A-Z]/g, "");
  let lang = guessLang();
  // ---- Netzwerk: verschlüsselte Nachrichten über einen öffentlichen MQTT-Vermittler ----
  // Nur für Tests: eigener Vermittler auf localhost (?mb=ws://localhost:1884)
  const testBroker = /^wss?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/.*)?$/.test(params.get("mb") || "") ? params.get("mb") : "";
  const BROKERS = testBroker ? [testBroker] : ["wss://public.cloud.shiftr.io", "wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt", "wss://test.mosquitto.org:8081"];
  const keyParam = (params.get("k") || "").replace(/[^a-z0-9]/g, "");
  const brokerParam = Math.min(BROKERS.length - 1, Math.max(0, Number(params.get("b")) || 0));
  const te = new TextEncoder(), td = new TextDecoder();
  const hex = b => Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, "0")).join("");
  async function makeNet(room, k) {
    const raw = await crypto.subtle.digest("SHA-256", te.encode("fs26-key:" + room + ":" + k));
    const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
    const topic = "fs26/" + hex(await crypto.subtle.digest("SHA-256", te.encode("fs26-topic:" + room + ":" + k))).slice(0, 24);
    let q = Promise.resolve();
    return {
      topic,
      enc: obj => (q = q.then(async () => {
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, te.encode(JSON.stringify(obj))));
        const out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12); return out;
      })),
      dec: async buf => {
        try {
          const u = new Uint8Array(buf);
          const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: u.slice(0, 12) }, key, u.slice(12));
          return JSON.parse(td.decode(pt));
        } catch (e) { return null; }
      },
    };
  }
  function brokerConnect(url) {
    const auth = /shiftr\.io/.test(url) ? { username: "public", password: "public" } : {};
    return mqtt.connect(url, { ...auth, clientId: "fs26_" + uid() + uid(), clean: true, reconnectPeriod: 2500, connectTimeout: 8000, keepalive: 30 });
  }

  function langSwitch(onChange) {
    return el("div", { class: "lang row" },
      el("button", { class: lang === "de" ? "" : "ghost", onclick: () => { lang = "de"; store("fs_lang", lang); onChange(); } }, "DE"),
      el("button", { class: lang === "en" ? "" : "ghost", onclick: () => { lang = "en"; store("fs_lang", lang); onChange(); } }, "EN"));
  }

  // =====================================================================
  //                               HOST
  // =====================================================================
  const H = {
    client: null, net: null, k: null, b: 0, netOk: false, code: null, local: false, peerError: false,
    players: {},            // cid -> {name, gen, lang, online}
    order: [],              // cids in join order
    seen: {},               // cid -> letzte Nachricht (ms)
    seq: 0,
    settings: { length: "medium", packs: { 1: true, 2: true, 3: true } },
    phase: "lobby",         // lobby | card | consent | consentResult | end
    deck: [], idx: 0, turn: 0, card: null, deeper: null,
    answers: {}, revealed: false,
  };

  function startHost(local) {
    H.local = local;
    document.body.classList.add("tv");
    if (local) { H.phase = "lobby"; renderHost(); return; }
    newPeerHost();
    renderHost();
  }

  async function newPeerHost() {
    const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
    H.code = Array.from({ length: 4 }, () => pick(letters.split(""))).join("");
    H.k = Array.from(crypto.getRandomValues(new Uint8Array(8)), x => "abcdefghjkmnpqrstuvwxyz23456789"[x % 31]).join("");
    if (typeof mqtt === "undefined" || !window.crypto || !crypto.subtle) { H.peerError = true; renderHost(); return; }
    H.net = await makeNet(H.code, H.k);
    hostBroker(0);
    setInterval(() => {
      let changed = false; const now = Date.now();
      for (const cid of H.order) { const p = H.players[cid]; if (p && p.online && now - (H.seen[cid] || 0) > 25000) { p.online = false; changed = true; } }
      if (changed) { renderHost(); broadcast(); }
    }, 5000);
  }
  function hostBroker(i) {
    if (H.client) { try { H.client.end(true); } catch (e) { } }
    H.b = i; H.netOk = false; renderHost();
    const client = brokerConnect(BROKERS[i]); H.client = client;
    const fail = setTimeout(() => {
      if (H.netOk || H.client !== client) return;
      if (i + 1 < BROKERS.length) hostBroker(i + 1); else { H.peerError = true; renderHost(); }
    }, 9000);
    client.on("connect", () => {
      clearTimeout(fail);
      client.subscribe(H.net.topic + "/h", { qos: 1 });
      if (!H.netOk) { H.netOk = true; H.peerError = false; renderHost(); }
      broadcast();
    });
    client.on("message", async (topic, payload) => { const m = await H.net.dec(payload); if (m) onHostMsg(m); });
  }

  function joinUrl() {
    const base = location.href.split("?")[0].split("#")[0];
    return base + "?room=" + H.code + "&k=" + H.k + (H.b ? "&b=" + H.b : "") + (testBroker ? "&mb=" + encodeURIComponent(testBroker) : "");
  }

  function onHostMsg(msg) {
    if (!msg || typeof msg !== "object") return;
    const cid = String(msg.cid || "").slice(0, 20);
    if (!cid) return;
    H.seen[cid] = Date.now();
    if (H.players[cid] && !H.players[cid].online && msg.t !== "hello") { H.players[cid].online = true; sendState(cid); renderHost(); }
    if (msg.t === "ping") { if (!H.players[cid]) sendState(cid); return; }
    if (msg.t === "hello") {
      const name = String(msg.name || "").trim().slice(0, 24) || "?";
      const gen = GENS.includes(msg.gen) ? msg.gen : "eltern";
      const isNew = !H.players[cid];
      H.players[cid] = { name, gen, lang: msg.lang === "en" ? "en" : "de", online: true };
      if (isNew) H.order.push(cid);
      sendState(cid);
      renderHost(); return;
    }
    if (!H.players[cid]) return;
    if (msg.t === "answer" && H.card && !H.revealed) {
      const k = H.card.kind;
      let v = msg.v;
      if (k === "anon") v = String(v || "").trim().slice(0, 200);
      else if (k === "vote") v = v === "yes" ? "yes" : "no";
      else if (k === "poll") { v = Number(v); if (!(v >= 0 && v < 4)) return; }
      else return;
      if (k === "anon" && !v) return;
      H.answers[cid] = v;
      broadcast(); renderHost();
      return;
    }
    if (msg.t === "consent" && H.phase === "consent") {
      H.answers[cid] = msg.v === "yes" ? "yes" : "no";
      broadcast(); renderHost();
      if (onlineCids().every(c => H.answers[c] != null)) finishConsent();
      return;
    }
    if (msg.t === "next") { if (canPlayerAdvance(cid)) hostNext(); return; }
    if (msg.t === "joker") { if (H.card && H.card.activeCid === cid) hostNext(true); return; }
  }

  function canPlayerAdvance(cid) {
    if (H.phase !== "card" || !H.card) return false;
    const k = H.card.kind;
    if (k === "role") return H.card.activeCid === cid;
    if (k === "person") return H.card.targetCid === cid;
    return false;
  }

  const onlineCids = () => H.order.filter(c => H.players[c] && (H.local || H.players[c].online));

  function buildDeck() {
    const n = { short: 6, medium: 12, long: 20 }[H.settings.length];
    const quota = { short: [4, 2, 0], medium: [5, 4, 3], long: [8, 7, 5] }[H.settings.length];
    const pollCount = { short: 1, medium: 2, long: 3 }[H.settings.length];
    let pool = window.QUESTIONS.filter(q => H.settings.packs[q.pkg]);
    if (H.local) pool = pool.filter(q => q.type !== "vote");
    const byStage = [1, 2, 3].map(s => shuffle(pool.filter(q => q.stage === s)));
    // Typen abwechseln: innerhalb einer Stufe nie zwei gleiche Typen hintereinander, wenn vermeidbar
    function spread(list) {
      const out = []; const rest = list.slice();
      while (rest.length) {
        const last = out.length ? out[out.length - 1].type : null;
        let i = rest.findIndex(q => q.type !== last);
        if (i < 0) i = 0;
        out.push(rest.splice(i, 1)[0]);
      }
      return out;
    }
    const parts = byStage.map((l, i) => spread(l.slice(0, quota[i])));
    let deck = [...parts[0], ...parts[1], ...parts[2]];
    while (deck.length < n) { // falls zu wenige Fragen in einer Stufe
      const extra = pool.find(q => !deck.includes(q)); if (!extra) break; deck.push(extra);
    }
    // Umfragen gleichmäßig in die leichten und mittleren Teile streuen
    const polls = shuffle(window.POLLS).slice(0, pollCount).map(p => ({ ...p, type: "poll", stage: 1 }));
    const lightLen = parts[0].length + parts[1].length;
    polls.forEach((p, i) => {
      const pos = Math.round(((i + 1) * lightLen) / (polls.length + 1)) + i;
      deck.splice(Math.min(deck.length, Math.max(1, pos)), 0, p);
    });
    deck.push({ ...window.CLOSING, closing: true });
    return deck;
  }

  function hostStart() {
    H.deck = buildDeck(); H.idx = -1; H.turn = 0; H.deeper = null;
    hostNext();
  }

  function hostNext(joker) {
    if (H.phase === "consentResult") H.phase = "card";
    H.idx++;
    if (H.idx >= H.deck.length) { H.phase = "end"; H.card = null; broadcast(); renderHost(); return; }
    const q = H.deck[H.idx];
    if (q.stage === 3 && !q.closing && H.deeper === null && H.order.length) {
      H.phase = "consent"; H.answers = {}; H.card = null; H.idx--;
      if (H.local) { /* lokal: Frage per Handzeichen auf dem Bildschirm */ }
      broadcast(); renderHost(); return;
    }
    if (q.stage === 3 && !q.closing && H.deeper === false) { return hostNext(); }
    H.phase = "card"; H.answers = {}; H.revealed = false;
    H.card = makeCard(q);
    broadcast(); renderHost();
  }

  function finishConsent(forceNo) {
    const vals = onlineCids().map(c => H.answers[c]);
    H.deeper = !forceNo && vals.length > 0 && vals.every(v => v === "yes");
    H.phase = "consentResult"; H.answers = {};
    broadcast(); renderHost();
  }

  function makeCard(q) {
    const cids = onlineCids();
    const card = { id: q.id, kind: q.type, stage: q.stage, closing: !!q.closing, text: { de: q.de, en: q.en } };
    if (q.type === "role") {
      const cid = cids[H.turn % Math.max(1, cids.length)]; H.turn++;
      const own = H.players[cid] ? H.players[cid].gen : null;
      const presentOther = GENS.filter(g => g !== own);
      card.activeCid = cid; card.roleKey = pick(presentOther);
      card.text = { de: fill(q.de, "de", card.roleKey), en: fill(q.en, "en", card.roleKey) };
    } else if (q.type === "person") {
      const cid = cids[H.turn % Math.max(1, cids.length)]; H.turn++;
      card.targetCid = cid;
      const nm = H.players[cid] ? H.players[cid].name : "?";
      card.text = { de: fill(q.de, "de", null, nm), en: fill(q.en, "en", null, nm) };
    } else if (q.type === "poll") {
      card.opts = q.opts; card.info = q.info;
    } else if (q.type === "anon") {
      card.decoys = !!q.decoys;
    }
    return card;
  }

  function hostReveal() {
    if (!H.card) return;
    H.revealed = true;
    if (H.card.kind === "anon") {
      const real = Object.values(H.answers);
      let list = real.map(v => ({ v }));
      if (H.card.decoys) {
        const dl = H.settings.tvLang || lang;
        const extra = shuffle(window.DECOYS[dl]).slice(0, Math.max(2, 4 - real.length));
        list = list.concat(extra.map(v => ({ v })));
      }
      H.card.revealList = shuffle(list).map(x => x.v);
    } else if (H.card.kind === "vote") {
      const vals = Object.values(H.answers);
      H.card.counts = [vals.filter(v => v === "yes").length, vals.filter(v => v === "no").length];
    } else if (H.card.kind === "poll") {
      const c = [0, 0, 0, 0]; Object.values(H.answers).forEach(v => c[v]++); H.card.counts = c;
    }
    broadcast(); renderHost();
  }

  function publicState() {
    return {
      phase: H.phase, idx: H.idx, total: H.deck.length,
      players: H.order.map(c => ({ cid: c, name: H.players[c].name, gen: H.players[c].gen, online: H.players[c].online })),
      card: H.card ? { ...H.card } : null,
      answered: Object.keys(H.answers), revealed: H.revealed, deeper: H.deeper,
    };
  }
  function sendState(cid) {
    if (!H.client || !H.net || H.local) return;
    const msg = { t: "state", seq: ++H.seq, s: publicState() };
    H.net.enc(msg).then(buf => { try { H.client.publish(H.net.topic + "/c/" + cid, buf, { qos: 1 }); } catch (e) { } });
  }
  function broadcast() { for (const cid of H.order) if (H.players[cid] && H.players[cid].online) sendState(cid); }

  function renderHost() {
    const tvLang = lang;
    const L = T[tvLang];
    $app.replaceChildren();
    const top = el("div", { class: "top" },
      el("div", null, L.title, H.code && !H.local ? `  ·  ${L.code}: ${H.code}` : ""),
      langSwitch(renderHost));
    $app.append(top);

    if (H.phase === "lobby") return renderLobby(L);
    if (H.phase === "end") {
      $app.append(el("div", { class: "card center" }, el("h1", null, L.end), el("p", { class: "question" }, L.endHint),
        el("button", { onclick: () => { H.phase = "lobby"; H.card = null; broadcast(); renderHost(); } }, L.again)));
      return;
    }
    const prog = el("div", { class: "progress" }, el("div", { style: `width:${Math.round(100 * Math.max(0, H.idx + 1) / Math.max(1, H.deck.length))}%` }));
    $app.append(prog);

    if (H.phase === "consent") {
      const box = el("div", { class: "card" }, el("p", { class: "question" }, L.consentQ), el("p", { class: "hint" }, L.consentHint));
      if (H.local) {
        box.append(el("div", { class: "row" },
          el("button", { class: "gruen", onclick: () => { H.order.forEach(c => H.answers[c] = "yes"); finishConsent(); } }, L.consentYes),
          el("button", { class: "sec", onclick: () => finishConsent(true) }, L.consentNo)));
      } else {
        box.append(el("p", { class: "hint" }, L.waitingFor(Object.keys(H.answers).length, onlineCids().length)),
          playerChips(true), el("button", { class: "ghost", onclick: () => finishConsent() }, L.next));
      }
      $app.append(box); return;
    }
    if (H.phase === "consentResult") {
      $app.append(el("div", { class: "card center" }, el("p", { class: "question" }, H.deeper ? L.deeperOk : L.deeperNo),
        el("button", { onclick: () => hostNext() }, L.next)));
      return;
    }
    const c = H.card; if (!c) return;
    const box = el("div", { class: "card" });
    box.append(el("div", { class: "row" },
      el("span", { class: "badge" }, L.questionOf(H.idx + 1, H.deck.length)),
      c.kind === "poll" ? el("span", { class: "badge" }, L.poll) : el("span", { class: "badge" }, L.stage(c.stage))));
    if (c.kind === "role") {
      const p = H.players[c.activeCid];
      box.append(el("div", { class: "who" }, L.speaksAs(p ? p.name : "?", L.roleShort[c.roleKey])));
      box.append(el("p", { class: "question" }, c.text[tvLang]));
      box.append(el("p", { class: "hint" }, L.yourTurnHint));
    } else if (c.kind === "person") {
      const p = H.players[c.targetCid];
      box.append(el("p", { class: "question" }, c.text[tvLang]));
      box.append(el("p", { class: "hint" }, L.aboutPerson(p ? p.name : "?")));
    } else if (c.kind === "group") {
      box.append(el("div", { class: "who" }, L.everyone));
      box.append(el("p", { class: "question" }, c.text[tvLang]));
      box.append(el("p", { class: "hint" }, L.everyoneHint));
    } else if (c.kind === "anon" || c.kind === "vote" || c.kind === "poll") {
      const qt = c.kind === "poll" ? c[tvLang] || (window.POLLS.find(p => p.id === c.id) || {})[tvLang] : c.text[tvLang];
      box.append(el("p", { class: "question" }, qt));
      if (!H.revealed) {
        if (H.local) {
          if (c.kind === "poll") box.append(el("ol", null, c.opts[tvLang].map(o => el("li", { class: "question", style: "font-size:1.6rem" }, o))), el("p", { class: "hint" }, L.localPoll));
          else box.append(el("p", { class: "hint" }, c.kind === "anon" ? L.localAnon : L.localVote));
        } else {
          box.append(el("p", { class: "hint" }, L.waitingFor(Object.keys(H.answers).length, onlineCids().length)), playerChips(false));
        }
      } else {
        if (H.local) { /* lokal: nur die Info zeigen */ }
        else if (c.kind === "anon") {
          box.append(el("h2", null, L.answers), el("ul", { class: "answers" }, (c.revealList || []).map(a => el("li", null, a))));
          if (c.decoys) box.append(el("p", { class: "hint" }, L.decoyNote));
        } else {
          const labels = c.kind === "vote" ? [L.yes, L.no] : c.opts[tvLang];
          box.append(el("h2", null, L.result), bars(labels, c.counts || []));
        }
        if (c.kind === "poll") box.append(el("div", { class: "info" }, el("strong", null, L.didYouKnow + " "), c.info[tvLang]));
      }
    }
    $app.append(box);
    const btns = el("div", { class: "row" });
    const needsReveal = (H.local ? c.kind === "poll" : ["anon", "vote", "poll"].includes(c.kind)) && !H.revealed;
    if (needsReveal) btns.append(el("button", { class: "big", onclick: hostReveal }, L.reveal));
    else btns.append(el("button", { class: "big", onclick: () => hostNext() }, L.next));
    $app.append(btns);
  }

  function bars(labels, counts) {
    const total = counts.reduce((a, b) => a + b, 0) || 1;
    return el("div", { class: "bars" }, labels.map((lab, i) => el("div", { class: "bar" },
      el("div", { class: "lab" }, el("span", null, lab), el("strong", null, String(counts[i] || 0))),
      el("div", { class: "track" }, el("div", { class: "fill", style: `width:${Math.round(100 * (counts[i] || 0) / total)}%` })))));
  }

  function playerChips(consent) {
    return el("div", { class: "players" }, H.order.map(c => {
      const p = H.players[c];
      const done = H.answers[c] != null;
      return el("span", { class: "player" + (p.online || H.local ? "" : " off") + (done ? " done" : "") }, (done ? "✓ " : "") + p.name);
    }));
  }

  function renderLobby(L) {
    const wrap = el("div", { class: "split" });
    const left = el("div");
    left.append(el("h1", null, L.title), el("p", { class: "sub" }, L.tagline));
    if (H.peerError && !H.local) left.append(el("div", { class: "err" }, L.peerErr,
      el("div", { style: "margin-top:8px" }, el("button", { class: "sec", onclick: () => { H.local = true; if (H.client) H.client.end(true); renderHost(); } }, L.startLocal))));
    // Mitspieler
    const pl = el("div", { class: "card" }, el("h2", null, L.players));
    if (!H.order.length) pl.append(el("p", { class: "hint" }, L.noPlayers));
    pl.append(el("div", { class: "players" }, H.order.map(c => el("span", { class: "player" + (H.players[c].online || H.local ? "" : " off") },
      H.players[c].name + " · " + L.gen[H.players[c].gen]))));
    if (H.local) {
      const name = el("input", { type: "text", placeholder: L.yourName, maxlength: "24" });
      const sel = el("select", { style: "font-size:1.1rem;padding:12px;border-radius:10px" }, GENS.map(g => el("option", { value: g }, L.gen[g])));
      pl.append(el("div", { class: "row" }, el("div", { class: "grow" }, name), sel,
        el("button", { onclick: () => { const n = name.value.trim(); if (!n) return; const cid = uid(); H.players[cid] = { name: n.slice(0, 24), gen: sel.value, lang, online: true }; H.order.push(cid); renderHost(); } }, L.add)));
    }
    left.append(pl);
    // Einstellungen
    const st = el("div", { class: "card" }, el("h2", null, L.settings), el("div", { class: "small" }, L.length));
    st.append(el("div", { class: "row" }, ["short", "medium", "long"].map(k =>
      el("button", { class: H.settings.length === k ? "" : "sec", onclick: () => { H.settings.length = k; renderHost(); } }, L[k]))));
    st.append(el("div", { class: "small", style: "margin-top:12px" }, L.packs));
    st.append(el("div", { class: "row" }, [1, 2, 3].map(p =>
      el("button", { class: H.settings.packs[p] ? "" : "sec", onclick: () => { H.settings.packs[p] = !H.settings.packs[p]; if (![1, 2, 3].some(x => H.settings.packs[x])) H.settings.packs[p] = true; renderHost(); } },
        (H.settings.packs[p] ? "✓ " : "") + L["p" + p]))));
    left.append(st);
    const enough = onlineCids().length >= 2;
    left.append(el("button", { class: "big", disabled: !enough, onclick: hostStart }, enough ? L.start : L.needPlayers));
    wrap.append(left);
    // QR
    if (!H.local) {
      const right = el("div", { class: "card center" }, el("h2", null, L.scan));
      if (H.code && typeof qrcode !== "undefined") {
        const qr = qrcode(0, "M"); qr.addData(joinUrl()); qr.make();
        const holder = el("div", { class: "qr" }); holder.innerHTML = qr.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
        right.append(holder);
      }
      right.append(el("p", { class: "small" }, L.orOpen), el("p", { class: "link" }, H.code ? joinUrl() : "…"), el("p", { class: "small" }, "v2 · " + (H.netOk ? "✓ " + "ABCD"[H.b] : "…")),
        el("p", null, L.code + ": ", el("span", { class: "code" }, H.code || "…")));
      wrap.append(right);
    }
    $app.append(wrap);
  }

  // =====================================================================
  //                               SPIELER
  // =====================================================================
  const P = {
    cid: store("fs_cid") || (() => { const c = uid(); store("fs_cid", c); return c; })(),
    name: store("fs_name") || "", gen: store("fs_gen") || "", joined: false,
    client: null, net: null, state: null, status: "form", myAnswerFor: null, draft: "", seq: 0, connected: false, since: 0,
  };

  function startPlayer() { renderPlayer(); if (P.name && P.gen && store("fs_room") === roomParam) connectPlayer(); }

  async function connectPlayer() {
    P.status = "connecting"; P.since = Date.now(); renderPlayer();
    if (typeof mqtt === "undefined" || !window.crypto || !crypto.subtle || !keyParam) { P.status = "notfound"; renderPlayer(); return; }
    if (!P.net) P.net = await makeNet(roomParam, keyParam);
    if (P.client) { try { P.client.end(true); } catch (e) { } }
    const client = brokerConnect(BROKERS[brokerParam]); P.client = client;
    client.on("connect", () => { P.connected = true; client.subscribe(P.net.topic + "/c/" + P.cid, { qos: 1 }, () => hello()); });
    client.on("close", () => { if (P.connected) { P.connected = false; if (P.status === "in") { P.status = "lost"; renderPlayer(); } } });
    client.on("message", async (topic, payload) => {
      const m = await P.net.dec(payload);
      if (!m || m.t !== "state" || !m.s) return;
      if (m.seq && m.seq < P.seq && m.seq > P.seq - 100000) return;
      P.seq = m.seq || 0;
      const first = P.status !== "in";
      P.state = m.s; P.status = "in"; P.lastState = Date.now();
      if (first) { store("fs_room", roomParam); keepAwake(); }
      renderPlayer();
    });
    if (!P._tick) P._tick = setInterval(() => {
      if (!P.client) return;
      if (P.status === "in") { send({ t: "ping" }); return; }
      hello();
      if ((P.status === "connecting" || P.status === "lost") && Date.now() - P.since > 20000) { P.status = "notfound"; renderPlayer(); }
    }, 4000);
  }
  function diagCode() {
    if (!keyParam) return "A (alter QR-Code)";
    if (typeof mqtt === "undefined") return "B";
    if (!window.crypto || !crypto.subtle) return "C";
    if (!P.client || !P.client.connected) return "D" + brokerParam + " (Vermittler nicht erreichbar)";
    return "E" + brokerParam + " (Bildschirm antwortet nicht)";
  }
  function send(m) {
    if (!P.client || !P.net || !P.client.connected) return;
    P.net.enc({ ...m, cid: P.cid }).then(buf => { try { P.client.publish(P.net.topic + "/h", buf, { qos: 1 }); } catch (e) { } });
  }
  function hello() { send({ t: "hello", name: P.name, gen: P.gen, lang }); }
  let wakeLock = null;
  async function keepAwake() { try { if ("wakeLock" in navigator && !wakeLock) { wakeLock = await navigator.wakeLock.request("screen"); wakeLock.addEventListener("release", () => { wakeLock = null; }); } } catch (e) { } }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible" || !roomParam) return;
    keepAwake();
    if (P.client && !P.client.connected) { try { P.client.reconnect(); } catch (e) { } }
    if (P.status === "in") send({ t: "ping" }); else if (P.client) hello();
  });

  function renderPlayer() {
    const L = T[lang];
    $app.replaceChildren();
    $app.append(el("div", { class: "top" }, el("div", null, L.title + " · " + roomParam), langSwitch(() => { if (P.status === "in") hello(); renderPlayer(); })));

    if (P.status === "form") {
      const name = el("input", { type: "text", value: P.name, placeholder: L.yourName, maxlength: "24", autocomplete: "given-name" });
      const box = el("div", { class: "card stack" }, el("h1", null, L.joinTitle), el("label", null, L.yourName), name, el("div", null, L.yourGen));
      const gens = el("div");
      const draw = () => { gens.replaceChildren(...GENS.map(g => el("button", { class: "choice" + (P.gen === g ? " on" : ""), onclick: () => { P.gen = g; draw(); } }, L.gen[g]))); };
      draw();
      box.append(gens, el("button", { class: "big", onclick: () => {
        const n = name.value.trim(); if (!n || !P.gen) { name.focus(); return; }
        P.name = n.slice(0, 24); store("fs_name", P.name); store("fs_gen", P.gen); connectPlayer();
      } }, L.join));
      $app.append(box); return;
    }
    if (P.status === "connecting") { $app.append(el("div", { class: "card center" }, el("p", null, L.connecting))); return; }
    if (P.status === "notfound") { $app.append(el("div", { class: "card center" }, el("p", null, L.notFound), el("p", { class: "small" }, "Info: " + diagCode()), el("button", { onclick: () => { P.since = Date.now(); P.status = "connecting"; renderPlayer(); if (P.client) { hello(); } else connectPlayer(); } }, "↻"))); return; }
    if (P.status === "lost") { $app.append(el("div", { class: "card center" }, el("p", null, L.lost))); }

    const s = P.state;
    if (!s || s.phase === "lobby") {
      $app.append(el("div", { class: "card center" }, el("h2", null, "👋 " + P.name), el("p", null, L.waiting),
        s ? el("div", { class: "players" }, s.players.map(p => el("span", { class: "player" }, p.name))) : null));
      return;
    }
    if (s.phase === "end") { $app.append(el("div", { class: "card center" }, el("h1", null, L.end), el("p", null, L.endHint))); return; }
    if (s.phase === "consent") {
      const mine = s.answered.includes(P.cid);
      const box = el("div", { class: "card stack" }, el("p", { class: "question" }, L.consentQ), el("p", { class: "hint" }, L.consentHint));
      if (mine) box.append(el("p", null, L.sent));
      else box.append(el("button", { class: "big gruen", onclick: () => send({ t: "consent", v: "yes" }) }, L.consentYes),
        el("button", { class: "big sec", onclick: () => send({ t: "consent", v: "no" }) }, L.consentNo));
      $app.append(box); return;
    }
    if (s.phase === "consentResult") { $app.append(el("div", { class: "card center" }, el("p", { class: "question" }, s.deeper ? L.deeperOk : L.deeperNo))); return; }

    const c = s.card; if (!c) return;
    const box = el("div", { class: "card stack" });
    box.append(el("div", { class: "row" }, el("span", { class: "badge" }, L.questionOf(s.idx + 1, s.total)),
      el("span", { class: "badge" }, c.kind === "poll" ? L.poll : L.stage(c.stage))));
    const nameOf = cid => (s.players.find(p => p.cid === cid) || {}).name || "?";
    if (c.kind === "role") {
      const mine = c.activeCid === P.cid;
      box.append(el("div", { class: "who" }, mine ? L.youSpeakAs(L.roleShort[c.roleKey]) : L.speaksAs(nameOf(c.activeCid), L.roleShort[c.roleKey])));
      box.append(el("p", { class: "question" }, c.text[lang]));
      if (mine) box.append(el("p", { class: "hint" }, L.yourTurnHint),
        el("button", { class: "big gruen", onclick: () => send({ t: "next" }) }, L.done),
        el("button", { class: "big ghost", onclick: () => send({ t: "joker" }) }, L.joker));
      else box.append(el("p", { class: "hint" }, L.listen(nameOf(c.activeCid))));
    } else if (c.kind === "person") {
      const mine = c.targetCid === P.cid;
      box.append(el("p", { class: "question" }, c.text[lang]), el("p", { class: "hint" }, mine ? L.aboutYou : L.aboutPerson(nameOf(c.targetCid))));
      if (mine) box.append(el("button", { class: "big gruen", onclick: () => send({ t: "next" }) }, L.done));
    } else if (c.kind === "group") {
      box.append(el("div", { class: "who" }, L.everyone), el("p", { class: "question" }, c.text[lang]), el("p", { class: "hint" }, L.everyoneHint));
    } else {
      const poll = c.kind === "poll" ? window.POLLS.find(p => p.id === c.id) : null;
      box.append(el("p", { class: "question" }, poll ? poll[lang] : c.text[lang]));
      const done = s.answered.includes(P.cid);
      if (s.revealed) {
        if (c.kind === "anon") box.append(el("ul", { class: "answers" }, (c.revealList || []).map(a => el("li", null, a))));
        else box.append(bars(c.kind === "vote" ? [L.yes, L.no] : c.opts[lang], c.counts || []));
        if (poll) box.append(el("div", { class: "info" }, el("strong", null, L.didYouKnow + " "), poll.info[lang]));
      } else if (done) {
        box.append(el("p", null, "✓ " + L.sent));
      } else if (c.kind === "anon") {
        const ta = el("textarea", { maxlength: "200" }); ta.value = P.draft;
        ta.addEventListener("input", () => { P.draft = ta.value; });
        box.append(el("p", { class: "hint" }, L.anonHint), ta,
          el("button", { class: "big", onclick: () => { const v = ta.value.trim(); if (!v) return; send({ t: "answer", v }); P.draft = ""; } }, L.send));
      } else if (c.kind === "vote") {
        box.append(el("p", { class: "hint" }, L.voteHint),
          el("button", { class: "big gruen", onclick: () => send({ t: "answer", v: "yes" }) }, L.yes),
          el("button", { class: "big sec", onclick: () => send({ t: "answer", v: "no" }) }, L.no));
      } else if (c.kind === "poll") {
        box.append(el("p", { class: "hint" }, L.pollHint), ...c.opts[lang].map((o, i) => el("button", { class: "choice", onclick: () => send({ t: "answer", v: i }) }, o)));
      }
    }
    $app.append(box);
  }

  // =====================================================================
  //                               START
  // =====================================================================
  function renderStart() {
    const L = T[lang];
    $app.replaceChildren(
      el("div", { class: "top" }, el("div"), langSwitch(renderStart)),
      el("div", { class: "card center stack" },
        el("h1", null, "🎄 " + L.title), el("p", { class: "sub" }, L.tagline),
        el("button", { class: "big", onclick: () => startHost(false) }, L.startHost), el("p", { class: "hint" }, L.startHostHint),
        el("button", { class: "big sec", onclick: () => startHost(true) }, L.startLocal), el("p", { class: "hint" }, L.startLocalHint)));
  }

  if (roomParam) startPlayer(); else renderStart();
  window.__fs = { H, P }; // für Tests
})();
