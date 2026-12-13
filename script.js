// Data skenario berdasarkan Laporan BranchX KC Gambir (Halaman 8)
const SCENARIOS = {
  konservatif: {
    registered: 25,
    active: 18,
    volume: "Rp351 jt",
    volumeNum: 351,
    casa: "Rp54 jt",
    livin: 15,
    food: 5,
    kurCount: 2,
    kurAmount: "Rp100 jt",
    monthly: [
      { label: "Bulan 1", vol: 140, reg: 11, act: 7 },
      { label: "Bulan 2", vol: 245, reg: 19, act: 13 },
      { label: "Bulan 3", vol: 351, reg: 25, act: 18 },
    ],
  },
  moderat: {
    registered: 40,
    active: 28,
    volume: "Rp546 jt",
    volumeNum: 546,
    casa: "Rp84 jt",
    livin: 24,
    food: 10,
    kurCount: 4,
    kurAmount: "Rp200 jt",
    monthly: [
      { label: "Bulan 1", vol: 234, reg: 18, act: 12 },
      { label: "Bulan 2", vol: 410, reg: 30, act: 21 },
      { label: "Bulan 3", vol: 546, reg: 40, act: 28 },
    ],
  },
  optimis: {
    registered: 55,
    active: 39,
    volume: "Rp761 jt",
    volumeNum: 761,
    casa: "Rp117 jt",
    livin: 33,
    food: 15,
    kurCount: 6,
    kurAmount: "Rp300 jt",
    monthly: [
      { label: "Bulan 1", vol: 312, reg: 24, act: 16 },
      { label: "Bulan 2", vol: 540, reg: 41, act: 28 },
      { label: "Bulan 3", vol: 761, reg: 55, act: 39 },
    ],
  },
};

// Contoh data simulasi pantauan pedagang sekitar KC Gambir (±500m)
const DEFAULT_MERCHANTS = [
  {
    id: 1,
    name: 'Warung Nasi "Bu Sari"',
    category: "Warung",
    location: "Jl. Medan Merdeka Timur (±120m)",
    priority: "A",
    status: "Aktif",
    trx: 180,
    stage: "H+30",
    pic: "ODP Gambir",
    livin: true,
    food: true,
    kur: true,
  },
  {
    id: 2,
    name: "Bakso Urat Mas Adit",
    category: "Gerobak",
    location: "Depan Stasiun Gambir (±200m)",
    priority: "A",
    status: "Aktif",
    trx: 42,
    stage: "H+14",
    pic: "Sales 1",
    livin: true,
    food: true,
    kur: false,
  },
  {
    id: 3,
    name: "Soto Betawi Hj. Mamat",
    category: "Kios",
    location: "Kantin Blok B (±80m)",
    priority: "A",
    status: "Perlu Follow-up",
    trx: 3,
    stage: "H+3",
    pic: "ODP Gambir",
    livin: true,
    food: false,
    kur: false,
  },
  {
    id: 4,
    name: "Kopi Seduh Gambir",
    category: "Kios",
    location: "Area Parkir Instansi (±250m)",
    priority: "A",
    status: "QRIS Lain",
    trx: 0,
    stage: "Sensus",
    pic: "CS Cabang",
    livin: false,
    food: false,
    kur: false,
  },
  {
    id: 5,
    name: "Gado-Gado Ibu Tien",
    category: "Warung",
    location: "Gang Belakang Kantor (±180m)",
    priority: "B",
    status: "Perlu Follow-up",
    trx: 4,
    stage: "H+7",
    pic: "Sales 2",
    livin: true,
    food: false,
    kur: false,
  },
  {
    id: 6,
    name: "Ayam Geprek Sambal Korek",
    category: "Kantin",
    location: "Kantin Karyawan Lt.1 (±300m)",
    priority: "A",
    status: "Aktif",
    trx: 95,
    stage: "H+14",
    pic: "ODP Gambir",
    livin: true,
    food: true,
    kur: false,
  },
  {
    id: 7,
    name: "Mie Ayam Pak Kumis",
    category: "Gerobak",
    location: "Trotoar Timur (±340m)",
    priority: "B",
    status: "Belum QRIS",
    trx: 0,
    stage: "Sensus",
    pic: "Sales 1",
    livin: false,
    food: false,
    kur: false,
  },
  {
    id: 8,
    name: "Es Teh Nusantara",
    category: "Kios",
    location: "Halte TransJakarta (±410m)",
    priority: "B",
    status: "QRIS Lain",
    trx: 0,
    stage: "H0",
    pic: "CS Cabang",
    livin: false,
    food: false,
    kur: false,
  },
  {
    id: 9,
    name: "Bubur Ayam Pagi",
    category: "Gerobak",
    location: "Sudut Jalan Kebon Sirih (±460m)",
    priority: "C",
    status: "Belum QRIS",
    trx: 0,
    stage: "Sensus",
    pic: "Sales 2",
    livin: false,
    food: false,
    kur: false,
  },
];

let merchants = loadMerchants();
let activeScenario = "moderat";
let statusFilter = "all";

function loadMerchants() {
  try {
    const saved = localStorage.getItem("branchx_gambir_merchants");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Abaikan jika storage tidak tersedia
  }
  return [...DEFAULT_MERCHANTS];
}

function saveMerchants() {
  try {
    localStorage.setItem("branchx_gambir_merchants", JSON.stringify(merchants));
  } catch {
    // Abaikan jika storage diblokir
  }
}

// Navigation
const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
const pageTitle = document.getElementById("pageTitle");
const sidebar = document.getElementById("sidebar");
const menuToggleBtn = document.getElementById("menuToggleBtn");

const VIEW_TITLES = {
  overview: "Ringkasan Pemantauan Livin' Merchant",
  merchants: "Monitoring Pedagang & Livin' Merchant",
  followup: "Alur Pendampingan, Timeline & Mitigasi",
  simulator: "Kalkulator Omzet QRIS & Proyeksi KUR",
};

navItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.view;
    navItems.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");

    views.forEach((view) => {
      view.classList.toggle("active", view.id === `view-${target}`);
    });

    if (pageTitle && VIEW_TITLES[target]) {
      pageTitle.textContent = VIEW_TITLES[target];
    }
    sidebar.classList.remove("open");
  });
});

if (menuToggleBtn) {
  menuToggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });
}

// Scenario Switcher & Overview Rendering
const segButtons = document.querySelectorAll(".seg-btn");
segButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeScenario = btn.dataset.scenario;
    segButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderOverview();
  });
});

function renderOverview() {
  const data = SCENARIOS[activeScenario];
  const convRate = Math.round((data.active / data.registered) * 100);

  document.getElementById("kpiRegistered").textContent = data.registered;
  document.getElementById("kpiActive").textContent = data.active;
  document.getElementById("kpiActiveRate").textContent = `${convRate}% konversi`;
  document.getElementById("kpiVolume").textContent = data.volume;
  document.getElementById("kpiCasa").textContent = data.casa;
  document.getElementById("kpiKurText").textContent = `${data.kurCount} Debitur KUR`;
  document.getElementById("kpiKurVal").textContent = data.kurAmount;

  document.getElementById("csLivin").textContent = data.livin;
  document.getElementById("csFood").textContent = data.food;
  document.getElementById("csKur").textContent = data.kurAmount;

  document.getElementById("progRegistered").style.width = `${Math.round((data.registered / 55) * 100)}%`;
  document.getElementById("progActive").style.width = `${convRate}%`;
  document.getElementById("progVolume").style.width = `${Math.round((data.volumeNum / 761) * 100)}%`;
  document.getElementById("progCasa").style.width = `${Math.round((data.volumeNum / 761) * 100)}%`;

  // Render Funnel
  const visited = activeScenario === "konservatif" ? 80 : activeScenario === "moderat" ? 100 : 115;
  const interested = Math.round(visited * 0.6);
  const funnelSteps = [
    { label: "1. Map — Pedagang Terpetakan (Sensus)", count: 150, max: 150, color: "bg-dark" },
    { label: "2. Kunjungan Terarah (Non-Mandiri)", count: visited, max: 150, color: "bg-blue" },
    { label: "3. Tertarik Setelah Demo (60%)", count: interested, max: 150, color: "bg-violet" },
    { label: "4. Acquire — Terdaftar Livin' Merchant", count: data.registered, max: 150, color: "bg-blue" },
    { label: "5. Activate — Merchant Aktif (≥5 trx/mgg)", count: data.active, max: 150, color: "bg-green" },
  ];

  const funnelContainer = document.getElementById("funnelContainer");
  funnelContainer.innerHTML = funnelSteps
    .map(
      (step) => `
      <div class="funnel-row">
        <div class="funnel-meta">
          <span>${step.label}</span>
          <strong class="mono">${step.count}</strong>
        </div>
        <div class="funnel-bar-bg">
          <div class="funnel-bar-fill ${step.color}" style="width: ${Math.round((step.count / step.max) * 100)}%"></div>
        </div>
      </div>`
    )
    .join("");

  // Render Monthly Bar Chart
  const maxVol = 761;
  const chart = document.getElementById("monthlyChart");
  chart.innerHTML = data.monthly
    .map((m) => {
      const h = Math.max(18, Math.round((m.vol / maxVol) * 115));
      return `
        <div class="bar-col">
          <span class="bar-val">Rp${m.vol}jt</span>
          <div class="bar-rect" style="height: ${h}px" title="${m.label}: ${m.reg} terdaftar, ${m.act} aktif"></div>
          <span class="bar-label">${m.label} (${m.act} aktif)</span>
        </div>`;
    })
    .join("");
}

// Merchant Table & Filtering
const searchInput = document.getElementById("merchantSearch");
const priorityFilter = document.getElementById("priorityFilter");
const statusPills = document.querySelectorAll("#statusPills .pill");
const tableBody = document.getElementById("merchantTableBody");
const merchantCountPill = document.getElementById("merchantCountPill");

function getStatusBadgeClass(status) {
  if (status === "Aktif") return "badge-green";
  if (status === "Perlu Follow-up") return "badge-amber";
  if (status === "QRIS Lain") return "badge-blue";
  return "badge-red";
}

function renderMerchants() {
  const query = (searchInput.value || "").trim().toLowerCase();
  const prio = priorityFilter.value;

  const filtered = merchants.filter((m) => {
    const matchesSearch =
      !query ||
      m.name.toLowerCase().includes(query) ||
      m.category.toLowerCase().includes(query) ||
      m.location.toLowerCase().includes(query) ||
      m.pic.toLowerCase().includes(query);
    const matchesPrio = prio === "all" || m.priority === prio;
    const matchesStatus = statusFilter === "all" || m.status === statusFilter;
    return matchesSearch && matchesPrio && matchesStatus;
  });

  merchantCountPill.textContent = merchants.length;

  if (filtered.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="8" style="text-align:center; color: var(--muted); padding: 24px;">
          Tidak ada pedagang yang sesuai dengan filter.
        </td>
      </tr>`;
    return;
  }

  tableBody.innerHTML = filtered
    .map((m) => {
      const eco = [
        m.livin ? '<span class="eco-chip">Livin\'</span>' : "",
        m.food ? '<span class="eco-chip">Livin\' Food</span>' : "",
        m.kur ? '<span class="eco-chip">KUR</span>' : "",
      ]
        .filter(Boolean)
        .join("");

      return `
        <tr data-id="${m.id}">
          <td>
            <strong>${m.name}</strong>
            <div style="font-size:11.5px; color:var(--muted);">Tahap: <span class="mono">${m.stage}</span></div>
          </td>
          <td>
            <div>${m.category}</div>
            <div style="font-size:11.5px; color:var(--muted);">${m.location}</div>
          </td>
          <td><span class="mono-chip">Prioritas ${m.priority}</span></td>
          <td><span class="badge ${getStatusBadgeClass(m.status)}">${m.status}</span></td>
          <td class="mono">${m.trx}</td>
          <td><div class="eco-chips">${eco || '<span style="color:var(--muted);font-size:12px;">Belum ada</span>'}</div></td>
          <td>${m.pic}</td>
          <td>
            <button type="button" class="btn btn-outline" style="padding:4px 10px;font-size:12px;" data-edit="${m.id}">
              Kelola
            </button>
          </td>
        </tr>`;
    })
    .join("");
}

searchInput.addEventListener("input", renderMerchants);
priorityFilter.addEventListener("change", renderMerchants);
statusPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    statusFilter = pill.dataset.status;
    statusPills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderMerchants();
  });
});

// Modal Add / Edit Merchant
const modal = document.getElementById("merchantModal");
const modalTitle = document.getElementById("modalTitle");
const merchantForm = document.getElementById("merchantForm");
const openAddModalBtn = document.getElementById("openAddModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelModalBtn = document.getElementById("cancelModalBtn");

function openModal(merchant = null) {
  if (merchant) {
    modalTitle.textContent = `Kelola Merchant: ${merchant.name}`;
    document.getElementById("editMerchantId").value = merchant.id;
    document.getElementById("mName").value = merchant.name;
    document.getElementById("mCategory").value = merchant.category;
    document.getElementById("mLocation").value = merchant.location;
    document.getElementById("mPriority").value = merchant.priority;
    document.getElementById("mStatus").value = merchant.status;
    document.getElementById("mTrx").value = merchant.trx;
    document.getElementById("mStage").value = merchant.stage;
    document.getElementById("mPic").value = merchant.pic;
    document.getElementById("mLivin").checked = merchant.livin;
    document.getElementById("mFood").checked = merchant.food;
    document.getElementById("mKur").checked = merchant.kur;
  } else {
    modalTitle.textContent = "Catat Sensus / Akuisisi Pedagang";
    merchantForm.reset();
    document.getElementById("editMerchantId").value = "";
    document.getElementById("mPic").value = "ODP Gambir";
  }
  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
}

openAddModalBtn.addEventListener("click", () => openModal(null));
closeModalBtn.addEventListener("click", closeModal);
cancelModalBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

tableBody.addEventListener("click", (e) => {
  const row = e.target.closest("tr[data-id]");
  if (!row) return;
  const id = Number(row.dataset.id);
  const found = merchants.find((m) => m.id === id);
  if (found) openModal(found);
});

merchantForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const idVal = document.getElementById("editMerchantId").value;
  const payload = {
    id: idVal ? Number(idVal) : Date.now(),
    name: document.getElementById("mName").value.trim(),
    category: document.getElementById("mCategory").value,
    location: document.getElementById("mLocation").value.trim(),
    priority: document.getElementById("mPriority").value,
    status: document.getElementById("mStatus").value,
    trx: Number(document.getElementById("mTrx").value) || 0,
    stage: document.getElementById("mStage").value,
    pic: document.getElementById("mPic").value.trim() || "ODP Gambir",
    livin: document.getElementById("mLivin").checked,
    food: document.getElementById("mFood").checked,
    kur: document.getElementById("mKur").checked,
  };

  if (idVal) {
    merchants = merchants.map((m) => (m.id === payload.id ? payload : m));
  } else {
    merchants = [payload, ...merchants];
  }

  saveMerchants();
  renderMerchants();
  closeModal();
});

// Simulator Logic
const simMerchants = document.getElementById("simMerchants");
const simTrx = document.getElementById("simTrx");
const simTicket = document.getElementById("simTicket");
const simDays = document.getElementById("simDays");

function formatJuta(amount) {
  return `Rp${(amount / 1_000_000).toFixed(1).replace(".", ",")} jt`;
}

function updateSimulator() {
  const m = Number(simMerchants.value);
  const t = Number(simTrx.value);
  const ticket = Number(simTicket.value);
  const d = Number(simDays.value);

  document.getElementById("simMerchantsVal").textContent = m;
  document.getElementById("simTrxVal").textContent = t;
  document.getElementById("simTicketVal").textContent = `Rp${ticket.toLocaleString("id-ID")}`;
  document.getElementById("simDaysVal").textContent = d;

  const perMerchant = t * ticket * d;
  const totalVolume = perMerchant * m;
  const casa = m * 3_000_000;

  document.getElementById("resPerMerchant").textContent = formatJuta(perMerchant);
  document.getElementById("resTotalVolume").textContent = formatJuta(totalVolume);
  document.getElementById("resCasa").textContent = formatJuta(casa);
}

[simMerchants, simTrx, simTicket, simDays].forEach((input) => {
  input.addEventListener("input", updateSimulator);
});

// Theme Switcher (Light / Dark)
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeToggleLabel = document.getElementById("themeToggleLabel");

function getCurrentTheme() {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "dark" || attr === "light") return attr;
  try {
    const saved = localStorage.getItem("branchx_theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // Abaikan jika storage diblokir
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("branchx_theme", theme);
  } catch {
    // Abaikan jika storage diblokir
  }
  if (themeToggleBtn && themeToggleLabel) {
    const isDark = theme === "dark";
    themeToggleBtn.setAttribute("aria-pressed", String(isDark));
    themeToggleBtn.setAttribute("aria-label", isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap");
    themeToggleLabel.textContent = isDark ? "Light" : "Dark";
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const next = getCurrentTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
  });
}

applyTheme(getCurrentTheme());

// Init
renderOverview();
renderMerchants();
updateSimulator();
