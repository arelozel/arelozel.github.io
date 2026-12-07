const venues = [
  {
    id: 1,
    name: "Fırın Atölye Küçükpark",
    cat: "firin",
    catLabel: "Fırın & Pastane",
    discount: "-%50",
    oldPrice: "180₺",
    newPrice: "90₺",
    left: 3,
    hours: "20:30 – 21:30",
    desc: "Ekşi maya sandviçler, kruvasan ve günün taze unlu mamulleri.",
    x: "34%",
    y: "36%"
  },
  {
    id: 2,
    name: "Bostan Bowl & Coffee",
    cat: "kafe",
    catLabel: "Kafe & Tatlı",
    discount: "-%40",
    oldPrice: "220₺",
    newPrice: "130₺",
    left: 4,
    hours: "21:00 – 22:00",
    desc: "Taze mevsim kaseleri, fit tatlılar ve gün sonu demleme kahve.",
    x: "56%",
    y: "48%"
  },
  {
    id: 3,
    name: "158. Sokak Esnaf Sofrası",
    cat: "yemek",
    catLabel: "Sıcak Yemek",
    discount: "-%50",
    oldPrice: "200₺",
    newPrice: "100₺",
    left: 2,
    hours: "19:45 – 20:45",
    desc: "Zeytinyağlılar, günün ana yemeği ve sıcak çorba seçkisi.",
    x: "26%",
    y: "66%"
  },
  {
    id: 4,
    name: "Nocturne Roastery & Bakery",
    cat: "kafe",
    catLabel: "Kafe & Tatlı",
    discount: "-%35",
    oldPrice: "170₺",
    newPrice: "110₺",
    left: 5,
    hours: "21:30 – 22:30",
    desc: "Cheesecake dilimleri, cookie ve soğuk sandviç kutusu.",
    x: "72%",
    y: "62%"
  },
  {
    id: 5,
    name: "Süvari Pişi & Börek Evi",
    cat: "firin",
    catLabel: "Fırın & Pastane",
    discount: "-%50",
    oldPrice: "140₺",
    newPrice: "70₺",
    left: 3,
    hours: "20:00 – 21:00",
    desc: "Sıcak kol böreği, pişi ve peynirli açma sürpriz paketi.",
    x: "46%",
    y: "26%"
  }
];

let selectedVenue = venues[0];
let points = 120;
let savedTotal = 1420;
let currentLang = "tr";

function showToast(msg) {
  const t = document.getElementById("toastPopup");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove("show"), 3400);
}

function addPoints(pts) {
  points += pts;
  document.getElementById("userPoints").textContent = points;
  document.getElementById("phonePts").textContent = points;
  const pct = Math.min(100, Math.round((points / 250) * 100));
  document.getElementById("tierBar").style.width = pct + "%";

  if (points >= 250) {
    document.getElementById("tierBadge").textContent = "GOLD";
    document.getElementById("phoneTierText").textContent = "GOLD ÜYE";
  }
}

function reservePackage(name, pts) {
  savedTotal += 1;
  document.getElementById("savedCount").textContent = savedTotal.toLocaleString("tr-TR") + "+";
  addPoints(pts);
  showToast(`🎉 "${name}" ayrıldı! +${pts} Kent Puanı kazandın.`);
}

function renderVenues(filter = "all") {
  const listEl = document.getElementById("venueList");
  const pinsEl = document.getElementById("mapPinsLayer");
  listEl.innerHTML = "";
  pinsEl.innerHTML = "";

  const filtered = filter === "all" ? venues : venues.filter(v => v.cat === filter);

  filtered.forEach(v => {
    const card = document.createElement("div");
    card.className = "bento-card venue-row" + (selectedVenue.id === v.id ? " selected" : "");
    card.onclick = () => selectVenue(v);
    card.innerHTML = `
      <div>
        <div class="v-badges">
          <span class="v-tag hot">${v.discount}</span>
          <span class="v-tag">${v.catLabel}</span>
          <span class="v-tag">Son ${v.left} paket</span>
        </div>
        <h3>${v.name}</h3>
        <div class="v-sub">${v.desc}</div>
        <div class="v-time">🕒 Teslim: ${v.hours}</div>
      </div>
      <div class="v-price-col">
        <div class="old-p">${v.oldPrice}</div>
        <div class="new-p" style="font-size:1.3rem; margin-bottom:6px;">${v.newPrice}</div>
        <button class="btn-brutal btn-red btn-sm" onclick="event.stopPropagation(); reservePackage('${v.name}', 35)">Paketini Seç</button>
      </div>
    `;
    listEl.appendChild(card);

    const pin = document.createElement("button");
    pin.className = "map-pin" + (selectedVenue.id === v.id ? " active" : "");
    pin.style.left = v.x;
    pin.style.top = v.y;
    pin.innerHTML = `📍 ${v.newPrice}`;
    pin.onclick = () => selectVenue(v);
    pinsEl.appendChild(pin);
  });
}

function selectVenue(v) {
  selectedVenue = v;
  document.getElementById("mapToastTitle").textContent = v.name;
  document.getElementById("mapToastSub").textContent = `Teslim: ${v.hours} • Kalan: ${v.left} Paket (${v.newPrice})`;
  const activeBtn = document.querySelector(".filter-pills .pill-filter.active");
  const currentFilter = activeBtn && activeBtn.textContent.includes("Fırın") ? "firin"
    : activeBtn && activeBtn.textContent.includes("Kafe") ? "kafe"
    : activeBtn && activeBtn.textContent.includes("Sıcak") ? "yemek" : "all";
  renderVenues(currentFilter);
}

function reserveSelectedVenue() {
  reservePackage(selectedVenue.name, 35);
}

function filterVenues(cat, btn) {
  document.querySelectorAll(".filter-pills .pill-filter").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderVenues(cat);
}

function setRoleMode(role) {
  const btnS = document.getElementById("btnRoleStudent");
  const btnB = document.getElementById("btnRoleBusiness");
  const hTitle = document.getElementById("heroTitle");
  const hDesc = document.getElementById("heroDesc");

  if (role === "business") {
    btnB.classList.add("active");
    btnS.classList.remove("active");
    hTitle.innerHTML = `DAHA ÇOK SAT, <span class="highlight-red">İSRAFI SIFIRLA.</span>`;
    hDesc.textContent = "Küçükpark’taki işletmende gün sonunda artan taze ürünleri saniyeler içinde Sürpriz Paket olarak listele, ek gelir elde et ve mahalle öğrencileriyle dayanışma ağına katıl.";
    document.getElementById("isletme-basvuru").scrollIntoView({ behavior: "smooth" });
  } else {
    btnS.classList.add("active");
    btnB.classList.remove("active");
    hTitle.innerHTML = `ELDE YEMEK, <span class="highlight-red">CEPTE DERT</span> KALMASIN.`;
    hDesc.textContent = "Gün sonunda Küçükpark’taki fırın, kafe ve restoranların elinde kalan taze ürünleri çöpe gitmeden yakala. Sosyal yardım değil; bilinçli gençler ve yerel esnaf arasında döngüsel bir sokak kültürü.";
  }
}

function switchPhoneTab(tab, el) {
  document.querySelectorAll(".seg-btn").forEach(t => t.classList.remove("active"));
  el.classList.add("active");
  document.getElementById("phoneDealsView").style.display = tab === "deals" ? "flex" : "none";
  document.getElementById("phonePassView").style.display = tab === "pass" ? "flex" : "none";
}

window.addEventListener("scroll", () => {
  const phone = document.getElementById("phoneMockup");
  if (!phone) return;
  const offset = Math.min(20, window.scrollY * 0.035);
  phone.style.transform = `translateY(${offset}px)`;
});

let totalSecs = 2 * 3600 + 44 * 60 + 18;
setInterval(() => {
  if (totalSecs > 0) totalSecs--;
  const h = String(Math.floor(totalSecs / 3600)).padStart(2, "0");
  const m = String(Math.floor((totalSecs % 3600) / 60)).padStart(2, "0");
  const s = String(totalSecs % 60).padStart(2, "0");
  document.getElementById("eveningCountdown").textContent = `${h}:${m}:${s}`;
}, 1000);

let wheelDeg = 0;
function spinWheel() {
  const disc = document.getElementById("wheelDisc");
  wheelDeg += 1080 + Math.floor(Math.random() * 360);
  disc.style.transform = `rotate(${wheelDeg}deg)`;
  const btn = document.getElementById("spinBtn");
  btn.disabled = true;
  setTimeout(() => {
    addPoints(50);
    showToast("🎡 Şans Çarkı: +50 Kent Puanı İsraf Pasaportuna eklendi!");
    btn.disabled = false;
  }, 3250);
}

function initScratch() {
  const canvas = document.getElementById("scratchCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = canvas.offsetWidth || 300;
  canvas.height = canvas.offsetHeight || 150;
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#CF100A";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#FAE6C8";
  ctx.font = "bold 15px PT Sans, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("✨ BURAYI KAZI (KODU AÇ) ✨", canvas.width / 2, canvas.height / 2 + 5);

  let drawing = false;
  let rewarded = false;
  const scratch = (x, y) => {
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    if (!rewarded) {
      rewarded = true;
      addPoints(40);
      showToast("🎟️ KUCUKPARK50 kodu açıldı! +40 KP kazandın.");
    }
  };

  canvas.onmousedown = () => (drawing = true);
  canvas.onmouseup = () => (drawing = false);
  canvas.onmousemove = e => {
    if (!drawing) return;
    const r = canvas.getBoundingClientRect();
    scratch(e.clientX - r.left, e.clientY - r.top);
  };
  canvas.ontouchmove = e => {
    e.preventDefault();
    const r = canvas.getBoundingClientRect();
    const t = e.touches[0];
    scratch(t.clientX - r.left, t.clientY - r.top);
  };
}

function resetScratch() {
  initScratch();
}

let miniHits = 0;
function hitTarget() {
  miniHits++;
  const target = document.getElementById("catchTarget");
  target.style.top = (12 + Math.floor(Math.random() * 68)) + "%";
  target.style.left = (8 + Math.floor(Math.random() * 62)) + "%";

  if (miniHits >= 3) {
    addPoints(30);
    showToast("🥐 Harika refleks! 3 paketi kurtardın ve +30 KP kazandın.");
    miniHits = 0;
  }
  document.getElementById("miniScore").textContent = miniHits;
  target.textContent = `🥐 Yakala! (${miniHits}/3)`;
}

let currentFormStep = 1;
function changeFormStep(dir) {
  currentFormStep = Math.min(3, Math.max(1, currentFormStep + dir));
  [1, 2, 3].forEach(n => {
    document.getElementById("fStep" + n).classList.toggle("active", n === currentFormStep);
    const dot = document.getElementById("dot" + n);
    dot.classList.remove("active", "done");
    if (n === currentFormStep) dot.classList.add("active");
    if (n < currentFormStep) dot.classList.add("done");
  });
  document.getElementById("prevStepBtn").style.visibility = currentFormStep > 1 ? "visible" : "hidden";
  document.getElementById("nextStepBtn").style.display = currentFormStep < 3 ? "inline-flex" : "none";
  document.getElementById("submitFormBtn").style.display = currentFormStep === 3 ? "inline-flex" : "none";
}

function submitMerchantForm(e) {
  e.preventDefault();
  const name = document.getElementById("mName").value || "İşletmeniz";
  showToast(`✅ ${name} kaydı alındı! Küçükpark saha ekibimiz en kısa sürede iletişime geçecek.`);
  e.target.reset();
  changeFormStep(-2);
}

function toggleFaq(btn) {
  btn.parentElement.classList.toggle("open");
}

const i18n = {
  tr: {
    navHow: "Nasıl Çalışır?",
    navNearby: "Küçükpark Haritası",
    navGamify: "İsraf Pasaportu",
    navJustice: "Kent Hakkı",
    navMerchant: "Esnaf Ol",
    roleStudent: "Öğrenciyim",
    roleBusiness: "İşletmeyim",
    ctaStudent: "Kullanıcılar için KALMASIN",
    ctaBusiness: "İşletmeler için KALMASIN"
  },
  en: {
    navHow: "How It Works",
    navNearby: "Küçükpark Map",
    navGamify: "Waste Passport",
    navJustice: "Right to the City",
    navMerchant: "Join as Merchant",
    roleStudent: "Student",
    roleBusiness: "Business",
    ctaStudent: "KALMASIN for Users",
    ctaBusiness: "KALMASIN for Merchants"
  }
};

function toggleLang() {
  currentLang = currentLang === "tr" ? "en" : "tr";
  document.getElementById("langSwitch").textContent = currentLang === "tr" ? "EN" : "TR";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (i18n[currentLang][key]) el.textContent = i18n[currentLang][key];
  });
  if (currentLang === "en") {
    document.getElementById("heroTitle").innerHTML = `NO FOOD WASTED, <span class="highlight-red">NO BUDGET WORRIED.</span>`;
    document.getElementById("heroDesc").textContent = "Rescue fresh end-of-day surplus food across Bornova Küçükpark before closing time. Not charity — a circular urban culture connecting Gen Z students with local businesses.";
  } else {
    setRoleMode("student");
  }
}

window.addEventListener("DOMContentLoaded", () => {
  renderVenues("all");
  initScratch();
});