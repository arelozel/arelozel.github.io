/* Kategoriye özel editoryal SVG ikon seti */
const categoryIcons = {
  firin: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <path d="M6 23C6 16.5 11.2 11 18 11C24.8 11 30 16.5 30 23H6Z" fill="#CF100A" stroke="#071226" stroke-width="2.2"/>
    <path d="M12 23V18M18 23V15M24 23V18" stroke="#FAE6C8" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,
  kafe: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <path d="M9 13H24V22C24 25.866 20.866 29 17 29H16C12.134 29 9 25.866 9 22V13Z" fill="#002973" stroke="#071226" stroke-width="2.2"/>
    <path d="M24 16H27C28.6569 16 30 17.3431 30 19C30 20.6569 28.6569 22 27 22H24" stroke="#071226" stroke-width="2.2"/>
    <path d="M14 8V10M19 8V10" stroke="#CF100A" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,
  yemek: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <path d="M7 18H29C29 24.6274 23.6274 30 17 30H19C12.3726 30 7 24.6274 7 18Z" fill="#CF100A" stroke="#071226" stroke-width="2.2"/>
    <path d="M13 13C13 11 15 11 15 9M19 13C19 11 21 11 21 9" stroke="#002973" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`
};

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

/* Scroll Koreografisi: Progress Bar + 3D Telefon & Sticker Parallax */
let ticking = false;
window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      const bar = document.getElementById("scrollProgress");
      if (bar) bar.style.width = progress + "%";

      const phone = document.getElementById("phoneMockup");
      const sLeft = document.getElementById("stickerLeft");
      const sRight = document.getElementById("stickerRight");
      if (phone && scrollTop < 900) {
        const y = scrollTop * 0.045;
        const rot = Math.min(3, scrollTop * 0.005);
        phone.style.transform = `translateY(${y}px) rotate(${rot}deg)`;
        if (sLeft) sLeft.style.transform = `translateY(${-scrollTop * 0.04}px) rotate(-6deg)`;
        if (sRight) sRight.style.transform = `translateY(${scrollTop * 0.05}px) rotate(5deg)`;
      }
      ticking = false;
    });
    ticking = true;
  }
});

/* IntersectionObserver Kademeli Sahne Girişi */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, idx * 70);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

function showToast(msg) {
  const t = document.getElementById("toastPopup");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove("show"), 3400);
}

function addPoints(pts) {
  const wasSilver = points < 250;
  points += pts;
  document.getElementById("userPoints").textContent = points;
  document.getElementById("phonePts").textContent = points;
  const pct = Math.min(100, Math.round((points / 250) * 100));
  document.getElementById("tierBar").style.width = pct + "%";

  if (points >= 250) {
    document.getElementById("tierBadge").textContent = "GOLD";
    document.getElementById("phoneTierText").textContent = "GOLD ÜYE";
    if (wasSilver) {
      showToast("Tebrikler! 250 KP’ye ulaştın ve GOLD rozetini açtın!");
    }
  }
}

function reservePackage(name, pts) {
  savedTotal += 1;
  document.getElementById("savedCount").textContent = savedTotal.toLocaleString("tr-TR") + "+";
  addPoints(pts);
  showToast(`"${name}" ayrıldı! +${pts} Kent Puanı kazandın.`);
}

function renderVenues(filter = "all") {
  const listEl = document.getElementById("venueList");
  const pinsEl = document.getElementById("mapPinsLayer");
  listEl.innerHTML = "";
  pinsEl.innerHTML = "";

  const filtered = filter === "all" ? venues : venues.filter(v => v.cat === filter);

  filtered.forEach(v => {
    const card = document.createElement("div");
    card.className = "card-surface venue-item" + (selectedVenue.id === v.id ? " selected" : "");
    card.onclick = () => selectVenue(v);
    card.innerHTML = `
      <div class="v-left-wrap">
        <div class="venue-illus">${categoryIcons[v.cat]}</div>
        <div>
          <div class="v-tags">
            <span class="v-chip red">${v.discount}</span>
            <span class="v-chip">${v.catLabel}</span>
            <span class="v-chip">Son ${v.left} paket</span>
          </div>
          <h3>${v.name}</h3>
          <div class="v-desc">${v.desc}</div>
          <div class="v-hours">Teslim: ${v.hours}</div>
        </div>
      </div>
      <div class="v-right">
        <div class="old-p">${v.oldPrice}</div>
        <div class="new-p" style="font-size:1.3rem; margin-bottom:8px;">${v.newPrice}</div>
        <button class="btn btn-red btn-sm" onclick="event.stopPropagation(); reservePackage('${v.name}', 35)">Paketini Seç</button>
      </div>
    `;
    listEl.appendChild(card);

    const pin = document.createElement("button");
    pin.className = "map-pin" + (selectedVenue.id === v.id ? " active" : "");
    pin.style.left = v.x;
    pin.style.top = v.y;
    pin.textContent = v.newPrice;
    pin.onclick = () => selectVenue(v);
    pinsEl.appendChild(pin);
  });
}

function selectVenue(v) {
  selectedVenue = v;
  document.getElementById("mapToastTitle").textContent = v.name;
  document.getElementById("mapToastSub").textContent = `Teslim: ${v.hours} • Kalan: ${v.left} Paket (${v.newPrice})`;
  const activeBtn = document.querySelector(".filter-bar .filter-pill.active");
  const currentFilter = activeBtn && activeBtn.textContent.includes("Fırın") ? "firin"
    : activeBtn && activeBtn.textContent.includes("Kafe") ? "kafe"
    : activeBtn && activeBtn.textContent.includes("Sıcak") ? "yemek" : "all";
  renderVenues(currentFilter);
}

function reserveSelectedVenue() {
  reservePackage(selectedVenue.name, 35);
}

function filterVenues(cat, btn) {
  document.querySelectorAll(".filter-bar .filter-pill").forEach(b => b.classList.remove("active"));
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
    hTitle.innerHTML = `DAHA ÇOK SAT,<br><span class="coni-highlight">İSRAFI SIFIRLA.</span>`;
    hDesc.textContent = "Küçükpark’taki işletmende gün sonunda artan taze ürünleri saniyeler içinde Sürpriz Paket olarak listele, ek gelir elde et ve mahalle öğrencileriyle dayanışma ağına katıl.";
    document.getElementById("isletme-basvuru").scrollIntoView({ behavior: "smooth" });
  } else {
    btnS.classList.add("active");
    btnB.classList.remove("active");
    hTitle.innerHTML = `ELDE YEMEK,<br><span class="coni-highlight">CEPTE DERT</span><br>KALMASIN.`;
    hDesc.textContent = "Gün sonunda Küçükpark’taki fırın, kafe ve restoranların elinde kalan taze ürünleri çöpe gitmeden yakala. Sosyal yardım değil; sürdürülebilirlik farkındalığına sahip gençler ve yerel esnaf arasında döngüsel bir kent hareketi.";
  }
}

function switchPhoneTab(tab, el) {
  document.querySelectorAll(".phone-tab").forEach(t => t.classList.remove("active"));
  el.classList.add("active");
  document.getElementById("phoneDealsView").style.display = tab === "deals" ? "flex" : "none";
  document.getElementById("phonePassView").style.display = tab === "pass" ? "flex" : "none";
}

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
    showToast("Şans Çarkı: +50 Kent Puanı İsraf Pasaportuna eklendi!");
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
  ctx.font = "800 15px Plus Jakarta Sans, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("BURAYI KAZI (KODU AÇ)", canvas.width / 2, canvas.height / 2 + 5);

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
      showToast("KUCUKPARK50 kodu açıldı! +40 KP kazandın.");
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

function resetScratch() { initScratch(); }

let miniHits = 0;
function hitTarget() {
  miniHits++;
  const target = document.getElementById("catchTarget");
  target.style.top = (12 + Math.floor(Math.random() * 68)) + "%";
  target.style.left = (8 + Math.floor(Math.random() * 62)) + "%";

  if (miniHits >= 3) {
    addPoints(30);
    showToast("3 paketi kurtardın ve +30 KP kazandın!");
    miniHits = 0;
  }
  document.getElementById("miniScore").textContent = miniHits;
  target.textContent = `Yakala! (${miniHits}/3)`;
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
  showToast(`${name} kaydı alındı! Küçükpark saha ekibimiz en kısa sürede iletişime geçecek.`);
  e.target.reset();
  changeFormStep(-2);
}

function toggleFaq(btn) { btn.parentElement.classList.toggle("open"); }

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
    document.getElementById("heroTitle").innerHTML = `NO FOOD WASTED,<br><span class="coni-highlight">NO BUDGET WORRIED.</span>`;
    document.getElementById("heroDesc").textContent = "Rescue fresh end-of-day surplus food across Bornova Küçükpark before closing time. Not charity — a circular urban culture connecting Gen Z students with local businesses.";
  } else {
    setRoleMode("student");
  }
}

window.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();
  renderVenues("all");
  initScratch();
});