let selectedItem = mandiData[0];
let currentLang = "te";

function setupUI() {
  const header = document.querySelector("header");
  const bar = document.createElement("div");
  bar.style.cssText = "margin-top:12px;display:flex;gap:8px;";
  ["te", "en"].forEach(lang => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = lang === "te" ? "తెలుగు" : "English";
    b.style.cssText = "padding:6px 14px;border-radius:20px;border:none;font-weight:700;cursor:pointer;";
    b.onclick = () => { currentLang = lang; updateLangButtons(); };
    b.dataset.lang = lang;
    bar.appendChild(b);
  });
  header.appendChild(bar);

  const row = document.querySelector(".search-row");
  const mic = document.createElement("button");
  mic.type = "button";
  mic.textContent = "🎤";
  mic.style.cssText = "background:#0f172a;color:#fff;border:none;padding:0 14px;border-radius:10px;font-size:1.1rem;cursor:pointer;";
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR) {
    const rec = new SR();
    mic.onclick = () => { rec.lang = currentLang === "te" ? "te-IN" : "en-IN"; mic.textContent = "🔴"; rec.start(); };
    rec.onresult = e => { document.getElementById("queryInput").value = e.results[0][0].transcript; askAI(); };
    rec.onend = rec.onerror = () => { mic.textContent = "🎤"; };
  }
  row.insertBefore(mic, document.getElementById("checkPriceBtn"));
  updateLangButtons();
}

function updateLangButtons() {
  document.querySelectorAll("header button").forEach(b => {
    const active = b.dataset.lang === currentLang;
    b.style.background = active ? "#facc15" : "rgba(255,255,255,0.2)";
    b.style.color = active ? "#1e293b" : "#fff";
  });
  const isTe = currentLang === "te";
  document.querySelector("header h1").textContent = isTe ? "AP రైతు మండీ AI" : "AP Rythu Mandi AI";
  document.querySelector("header p").textContent = isTe ? "ఆంధ్రప్రదేశ్ అధికారిక మార్కెట్ యార్డ్ ధరలు" : "Andhra Pradesh Official Market Yard Prices";
  document.getElementById("queryInput").placeholder = isTe ? "ఉదా: కర్నూలు ఉల్లిపాయ అమ్మవచ్చా? లేదా 🎤 నొక్కండి..." : "e.g., Can I sell Kurnool onion? or click 🎤...";
  document.getElementById("checkPriceBtn").textContent = isTe ? "AI సలహా & ధర" : "Ask AI & Price";
  document.querySelector("h3").textContent = isTe ? "ఆంధ్రప్రదేశ్ ముఖ్య మండీలు" : "Major Andhra Pradesh Mandis";
  renderChips();
  renderGrid();
  renderAIResult(selectedItem);
}

function renderChips() {
  const isTe = currentLang === "te";
  const box = document.getElementById("quickChips");
  box.textContent = "";
  [0, 1, 4, 13, 18].forEach(idx => {
    if (!mandiData[idx]) return;
    const m = mandiData[idx];
    const s = document.createElement("span");
    s.className = "chip";
    s.textContent = isTe ? m.mandiTe + " " + m.cropTe : m.mandi + " " + m.crop;
    s.onclick = () => selectMandi(idx);
    box.appendChild(s);
  });
}

function renderGrid() {
  const isTe = currentLang === "te";
  const grid = document.getElementById("mandiGrid");
  grid.textContent = "";
  mandiData.forEach((m, i) => {
    const c = document.createElement("div");
    c.className = "mandi-item";
    const h = document.createElement("h4");
    h.textContent = isTe ? m.mandiTe + " (" + m.cropTe + ")" : m.mandi + " (" + m.crop + ")";
    const p = document.createElement("p");
    p.textContent = isTe ? "సగటు ధర: రూ. " + m.modal + "/క్వింటాల్" : "Modal: Rs. " + m.modal + "/Qtl";
    c.append(h, p);
    c.onclick = () => selectMandi(i);
    grid.appendChild(c);
  });
}

function selectMandi(idx) {
  const isTe = currentLang === "te";
  selectedItem = mandiData[idx];
  document.getElementById("queryInput").value = isTe ? selectedItem.mandiTe + " " + selectedItem.cropTe : selectedItem.mandi + " " + selectedItem.crop;
  renderAIResult(selectedItem);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function askAI() {
  const isTe = currentLang === "te";
  const q = document.getElementById("queryInput").value.trim().toLowerCase();
  const box = document.getElementById("aiResult");
  if (!q) { box.textContent = isTe ? "మండీ లేదా పంట పేరు అడగండి." : "Please ask about a mandi or crop."; return; }

  let found = mandiData.find(m =>
    (q.includes(m.mandi.toLowerCase()) || q.includes(m.mandiTe)) &&
    (q.includes(m.crop.toLowerCase()) || q.includes(m.cropTe) || (q.includes("chilli") && m.crop.includes("Chilli")))
  );

  if (!found) {
    found = mandiData.find(m =>
      q.includes(m.mandi.toLowerCase()) || q.includes(m.mandiTe) ||
      q.includes(m.crop.toLowerCase()) || q.includes(m.cropTe) ||
      (q.includes("chilli") && m.crop.includes("Chilli"))
    );
  }

  if (found) { selectedItem = found; renderAIResult(found); }
  else { box.textContent = isTe ? "ఆ మండీ లేదా పంట వివరాలు దొరకలేదు." : "No matching mandi or crop found in your question."; }
}

function renderAIResult(item) {
  const isTe = currentLang === "te";
  const box = document.getElementById("aiResult");
  box.textContent = "";
  const best = mandiData.filter(m => m.crop === item.crop).reduce((a, b) => a.modal > b.modal ? a : b);

  const card = document.createElement("div");
  card.className = "ai-card";
  const h2 = document.createElement("h2");
  h2.textContent = isTe ? item.mandiTe + " - " + item.cropTe : item.mandi + " - " + item.crop;

  const grid = document.createElement("div");
  grid.className = "price-grid";
  (isTe ? [["కనీస ధర", item.min], ["సగటు ధర", item.modal], ["గరిష్ట ధర", item.max]] : [["Min", item.min], ["Modal", item.modal], ["Max", item.max]]).forEach(([l, v]) => {
    const b = document.createElement("div");
    b.className = "price-box";
    const s = document.createElement("span"); s.textContent = l;
    const st = document.createElement("strong"); st.textContent = (isTe ? "రూ. " : "Rs. ") + v;
    b.append(s, st); grid.appendChild(b);
  });

  const tip = document.createElement("div");
  tip.className = "best-tip";

  const calc = document.createElement("div");
  calc.className = "calc-box";
  const qLbl = document.createElement("strong"); qLbl.textContent = isTe ? "క్వింటాళ్లు:" : "Quintals:";
  const qty = document.createElement("input"); qty.type = "number"; qty.value = "10"; qty.style.width = "85px";
  const tLbl = document.createElement("strong"); tLbl.textContent = isTe ? "రవాణా ఖర్చు:" : "Transport:";
  const tr = document.createElement("input"); tr.type = "number"; tr.value = "1500"; tr.style.width = "95px";
  const out = document.createElement("div"); out.style.cssText = "font-weight:700;color:var(--primary-dark);width:100%;";

  function updateCalc() {
    const qv = Math.max(0, Number(qty.value) || 0);
    const tv = Math.max(0, Number(tr.value) || 0);
    const net = (qv * item.modal) - tv;
    out.textContent = (isTe ? "రవాణా పోను ఆదాయం: రూ. " : "Net Payout: Rs. ") + net.toLocaleString("en-IN");
    const gain = ((best.modal - item.modal) * qv) - tv;
    if (best.mandi !== item.mandi) {
      tip.textContent = isTe
        ? (gain > 0 ? "AI సలహా: అవును అమ్మవచ్చు! కానీ " + best.mandiTe + " మండీలో అమ్మితే రవాణా పోను రూ. " + gain.toLocaleString("en-IN") + " అదనపు లాభం వస్తుంది." : "AI సలహా: అవును, మీ " + item.mandiTe + " మండీలోనే ఇప్పుడే అమ్మడం లాభదాయకం.")
        : (gain > 0 ? "AI Advice: Yes, you can sell! However, selling at " + best.mandi + " gives Rs. " + gain.toLocaleString("en-IN") + " extra net profit." : "AI Advice: Yes, selling at " + item.mandi + " locally is your best option right now.");
    } else {
      tip.textContent = isTe ? "AI సలహా: అవును ఇప్పుడే అమ్మండి! రాష్ట్రంలో ఇదే అత్యధిక ధర." : "AI Advice: Yes, sell now! This is the highest price in AP.";
    }
  }

  qty.oninput = () => {
    const qv = Math.max(0, Number(qty.value) || 0);
    tr.value = qv * 150;
    updateCalc();
  };
  tr.oninput = updateCalc;
  updateCalc();
  calc.append(qLbl, qty, tLbl, tr, out);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "speak-btn";
  btn.textContent = isTe ? "ధర & సలహా వినండి" : "Listen Price & Advice";
  btn.onclick = () => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(isTe ? item.mandiTe + " మండీలో " + item.cropTe + " ధర " + item.modal + " రూపాయలు. " + tip.textContent : "In " + item.mandi + ", " + item.crop + " is " + item.modal + " rupees. " + tip.textContent);
    u.lang = isTe ? "te-IN" : "en-IN";
    window.speechSynthesis.speak(u);
  };

  card.append(h2, grid, tip, calc, btn);
  box.appendChild(card);
}

document.getElementById("checkPriceBtn").onclick = askAI;
document.getElementById("queryInput").onkeyup = e => { if (e.key === "Enter") askAI(); };
setupUI();

async function loadLiveAPPrices() {
  try {
    const res = await fetch("/.netlify/functions/mandi");
    const data = await res.json();
    if (data.records && data.records.length > 0) {
      mandiData.length = 0;
      data.records.forEach(r => {
        mandiData.push({
          mandi: r.market,
          mandiTe: r.market,
          crop: r.commodity,
          cropTe: r.commodity,
          min: Number(r.min_price),
          max: Number(r.max_price),
          modal: Number(r.modal_price),
          trend: "Live"
        });
      });
      selectedItem = mandiData[0];
      updateLangButtons();
    }
  } catch (err) {
    console.log("Using offline backup data:", err);
  }
}

loadLiveAPPrices();
