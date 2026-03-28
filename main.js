/* =============================================
   TRẠM XĂNG - Main Application Logic
   ============================================= */

// ── DATABASE ──────────────────────────────────
const motorcycleDB = [
  // Honda
  { id: 1,  brand: "Honda",  name: "Wave Alpha",      segment: "Xe số",   tank: 3.7, fuel: "E5 RON 92",  kmPerL: 62, emoji: "🏍️" },
  { id: 2,  brand: "Honda",  name: "Wave RSX",        segment: "Xe số",   tank: 4.0, fuel: "E5 RON 92",  kmPerL: 58, emoji: "🏍️" },
  { id: 3,  brand: "Honda",  name: "Future 125",      segment: "Xe số",   tank: 4.6, fuel: "RON 95-III", kmPerL: 55, emoji: "🏍️" },
  { id: 4,  brand: "Honda",  name: "Vision",          segment: "Tay ga",  tank: 5.2, fuel: "RON 95-III", kmPerL: 54, emoji: "🛵" },
  { id: 5,  brand: "Honda",  name: "Air Blade 125",   segment: "Tay ga",  tank: 4.4, fuel: "RON 95-III", kmPerL: 50, emoji: "🛵" },
  { id: 6,  brand: "Honda",  name: "Air Blade 160",   segment: "Tay ga",  tank: 4.5, fuel: "RON 95-III", kmPerL: 45, emoji: "🛵" },
  { id: 7,  brand: "Honda",  name: "Lead 125",        segment: "Tay ga",  tank: 6.0, fuel: "RON 95-III", kmPerL: 46, emoji: "🛵" },
  { id: 8,  brand: "Honda",  name: "SH 125",          segment: "Tay ga",  tank: 7.5, fuel: "RON 95-III", kmPerL: 42, emoji: "🛵" },
  { id: 9,  brand: "Honda",  name: "SH 160",          segment: "Tay ga",  tank: 7.8, fuel: "RON 95-III", kmPerL: 40, emoji: "🛵" },
  { id: 10, brand: "Honda",  name: "Winner X",        segment: "Côn tay", tank: 4.5, fuel: "RON 95-III", kmPerL: 45, emoji: "🏎️" },
  { id: 11, brand: "Honda",  name: "PCX 160",         segment: "Tay ga",  tank: 8.1, fuel: "RON 95-III", kmPerL: 43, emoji: "🛵" },
  // Yamaha
  { id: 12, brand: "Yamaha", name: "Sirius Fi",       segment: "Xe số",   tank: 4.2, fuel: "E5 RON 92",  kmPerL: 60, emoji: "🏍️" },
  { id: 13, brand: "Yamaha", name: "Jupiter Finn",    segment: "Xe số",   tank: 4.0, fuel: "E5 RON 92",  kmPerL: 57, emoji: "🏍️" },
  { id: 14, brand: "Yamaha", name: "Janus",           segment: "Tay ga",  tank: 4.2, fuel: "RON 95-III", kmPerL: 52, emoji: "🛵" },
  { id: 15, brand: "Yamaha", name: "Grande",          segment: "Tay ga",  tank: 4.4, fuel: "RON 95-III", kmPerL: 56, emoji: "🛵" },
  { id: 16, brand: "Yamaha", name: "NVX 155",         segment: "Tay ga",  tank: 5.5, fuel: "RON 95-III", kmPerL: 42, emoji: "🛵" },
  { id: 17, brand: "Yamaha", name: "Exciter 155",     segment: "Côn tay", tank: 5.4, fuel: "RON 95-III", kmPerL: 40, emoji: "🏎️" },
  { id: 18, brand: "Yamaha", name: "PG-1",            segment: "Côn tay", tank: 5.1, fuel: "RON 95-III", kmPerL: 48, emoji: "🏎️" },
  // SYM
  { id: 19, brand: "SYM",    name: "Elegant 110",     segment: "Xe số",   tank: 4.0, fuel: "E5 RON 92",  kmPerL: 55, emoji: "🏍️" },
  { id: 20, brand: "SYM",    name: "Galaxy 115",      segment: "Xe số",   tank: 4.0, fuel: "E5 RON 92",  kmPerL: 53, emoji: "🏍️" },
  { id: 21, brand: "SYM",    name: "Attila 125",      segment: "Tay ga",  tank: 5.8, fuel: "RON 95-III", kmPerL: 45, emoji: "🛵" },
  // Suzuki
  { id: 22, brand: "Suzuki", name: "Raider R150",     segment: "Côn tay", tank: 4.0, fuel: "RON 95-III", kmPerL: 42, emoji: "🏎️" },
  { id: 23, brand: "Suzuki", name: "Satria F150",     segment: "Côn tay", tank: 4.0, fuel: "RON 95-III", kmPerL: 40, emoji: "🏎️" },
];

const fuelPrices = {
  lastUpdated: "2026-03-28",
  prices: {
    "RON 95-III":  24330,
    "E5 RON 92":   23210,
    "Diesel 0.05S": 19800,
  }
};

// ── STATE ─────────────────────────────────────
let state = {
  selectedBike: null,
  selectedFuel: "RON 95-III",
  isPumping: false,
  pumpComplete: false,
  currentLiters: 0,
  pumpInterval: null,
  activeBrand: "all",
};

// ── DOM ELEMENTS ──────────────────────────────
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const dom = {
  priceUpdateText: $("#priceUpdateText"),
  brandFilter: $("#brandFilter"),
  motoGrid: $("#motoGrid"),
  fuelToggle: $("#fuelToggle"),
  btnE5: $("#btnE5"),
  btnRON95: $("#btnRON95"),
  priceE5: $("#priceE5"),
  priceRON95: $("#priceRON95"),
  selectedBikeName: $("#selectedBikeName"),
  selectedBikeType: $("#selectedBikeType"),
  tankCapacity: $("#tankCapacity"),
  currentFuelPrice: $("#currentFuelPrice"),
  totalCost: $("#totalCost"),
  totalCostBox: $("#totalCostBox"),
  tankLiquid: $("#tankLiquid"),
  tankPercent: $("#tankPercent"),
  ledLiters: $("#ledLiters"),
  ledMoney: $("#ledMoney"),
  progressFill: $("#progressFill"),
  progressGlow: $("#progressGlow"),
  pumpBtn: $("#pumpBtn"),
  pumpBtnText: $("#pumpBtnText"),
  pumpStatus: $("#pumpStatus"),
  tankNozzle: $("#tankNozzle"),
  step4: $("#step4"),
  aiTyping: $("#aiTyping"),
  aiResult: $("#aiResult"),
  resetBtn: $("#resetBtn"),
};

// ── HELPERS ───────────────────────────────────
function formatMoney(num) {
  return Math.round(num).toLocaleString("vi-VN");
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
}

// ── INIT ──────────────────────────────────────
function init() {
  renderPrices();
  renderMotorcycles();
  bindEvents();
}

function renderPrices() {
  dom.priceUpdateText.textContent = `Giá cập nhật: ${formatDate(fuelPrices.lastUpdated)}`;
  dom.priceE5.textContent = `${formatMoney(fuelPrices.prices["E5 RON 92"])} đ/L`;
  dom.priceRON95.textContent = `${formatMoney(fuelPrices.prices["RON 95-III"])} đ/L`;
}

function renderMotorcycles(brand = "all") {
  const bikes = brand === "all"
    ? motorcycleDB
    : motorcycleDB.filter(b => b.brand === brand);

  dom.motoGrid.innerHTML = bikes.map(bike => `
    <div class="moto-card ${state.selectedBike?.id === bike.id ? 'selected' : ''}" data-id="${bike.id}">
      <span class="moto-card__emoji">${bike.emoji}</span>
      <span class="moto-card__name">${bike.brand} ${bike.name}</span>
      <span class="moto-card__info">${bike.segment}</span>
      <span class="moto-card__tank">${bike.tank}L</span>
    </div>
  `).join("");
}

// ── EVENT BINDING ─────────────────────────────
function bindEvents() {
  // Brand filter
  dom.brandFilter.addEventListener("click", (e) => {
    const btn = e.target.closest(".brand-btn");
    if (!btn) return;
    state.activeBrand = btn.dataset.brand;
    $$(".brand-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMotorcycles(state.activeBrand);
  });

  // Motorcycle selection
  dom.motoGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".moto-card");
    if (!card || state.isPumping) return;
    const id = parseInt(card.dataset.id);
    selectMotorcycle(id);
  });

  // Fuel type selection
  dom.btnE5.addEventListener("click", () => selectFuel("E5 RON 92"));
  dom.btnRON95.addEventListener("click", () => selectFuel("RON 95-III"));

  // Pump button
  dom.pumpBtn.addEventListener("click", handlePumpClick);

  // Reset button
  dom.resetBtn.addEventListener("click", resetPump);
}

// ── MOTORCYCLE SELECTION ──────────────────────
function selectMotorcycle(id) {
  const bike = motorcycleDB.find(b => b.id === id);
  if (!bike) return;

  state.selectedBike = bike;

  // Update grid selection visual
  $$(".moto-card").forEach(c => c.classList.remove("selected"));
  const selectedCard = document.querySelector(`.moto-card[data-id="${id}"]`);
  if (selectedCard) {
    selectedCard.classList.add("selected");
    selectedCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // Auto-select recommended fuel
  selectFuel(bike.fuel);

  // Update info
  updateInfo();

  // Enable pump button
  if (!state.isPumping && !state.pumpComplete) {
    dom.pumpBtn.disabled = false;
    dom.pumpBtnText.textContent = "BẮT ĐẦU BƠM";
  }

  // Reset pump state if was completed
  if (state.pumpComplete) {
    resetPumpState();
  }
}

function selectFuel(fuelType) {
  state.selectedFuel = fuelType;

  // Update button states
  dom.btnE5.classList.toggle("active", fuelType === "E5 RON 92");
  dom.btnRON95.classList.toggle("active", fuelType === "RON 95-III");

  updateInfo();
}

function updateInfo() {
  const bike = state.selectedBike;
  if (!bike) return;

  const price = fuelPrices.prices[state.selectedFuel];
  const total = bike.tank * price;

  dom.selectedBikeName.textContent = `${bike.brand} ${bike.name}`;
  dom.selectedBikeType.textContent = bike.segment;
  dom.tankCapacity.innerHTML = `${bike.tank} <small>LÍT</small>`;
  dom.currentFuelPrice.innerHTML = `${formatMoney(price)} <small>đ/LÍT</small>`;
  dom.totalCost.textContent = formatMoney(total);

  // Animate total cost box
  dom.totalCostBox.style.animation = "none";
  dom.totalCostBox.offsetHeight; // trigger reflow
  dom.totalCostBox.style.animation = "fill-complete-flash 0.6s ease-out";
}

// ── PUMP LOGIC ────────────────────────────────
function handlePumpClick() {
  if (state.pumpComplete) {
    resetPump();
    return;
  }

  if (!state.selectedBike) return;

  if (state.isPumping) {
    stopPumping();
  } else {
    startPumping();
  }
}

function startPumping() {
  if (!state.selectedBike) return;

  state.isPumping = true;
  state.currentLiters = 0;

  // UI updates
  dom.pumpBtn.classList.add("pumping");
  dom.pumpBtnText.textContent = "ĐANG BƠM...";
  dom.progressFill.classList.add("animating");
  document.querySelector(".tank-visual").classList.add("pumping");
  dom.pumpStatus.textContent = "Đang bơm xăng vào bình...";
  dom.pumpStatus.className = "pump-status";

  // Hide distance card if showing
  dom.step4.classList.add("hidden");

  const bike = state.selectedBike;
  const price = fuelPrices.prices[state.selectedFuel];
  const totalCapacity = bike.tank;
  const increment = totalCapacity / 120; // ~6 seconds total (120 ticks × 50ms)

  state.pumpInterval = setInterval(() => {
    state.currentLiters += increment;

    if (state.currentLiters >= totalCapacity) {
      state.currentLiters = totalCapacity;
      completePumping();
      return;
    }

    updatePumpDisplay(state.currentLiters, totalCapacity, price);
  }, 50);
}

function updatePumpDisplay(liters, total, price) {
  const percent = (liters / total) * 100;
  const money = liters * price;

  // Tank liquid
  dom.tankLiquid.style.height = `${percent}%`;

  // Tank percent
  dom.tankPercent.textContent = `${Math.round(percent)}%`;

  // LED numbers
  dom.ledLiters.textContent = liters.toFixed(2);
  dom.ledMoney.textContent = formatMoney(money);

  // Progress bar
  dom.progressFill.style.width = `${percent}%`;
  dom.progressGlow.style.width = `${percent}%`;
}

function completePumping() {
  clearInterval(state.pumpInterval);
  state.isPumping = false;
  state.pumpComplete = true;

  const bike = state.selectedBike;
  const price = fuelPrices.prices[state.selectedFuel];
  const totalMoney = bike.tank * price;

  // Final display update
  updatePumpDisplay(bike.tank, bike.tank, price);

  // UI updates
  dom.pumpBtn.classList.remove("pumping");
  dom.pumpBtn.classList.add("completed");
  dom.pumpBtnText.textContent = "✓ ĐÃ ĐỔ ĐẦY";
  dom.progressFill.classList.remove("animating");
  document.querySelector(".tank-visual").classList.remove("pumping");

  dom.pumpStatus.textContent = `ĐÃ ĐỔ ĐẦY • ${formatMoney(totalMoney)} VNĐ`;
  dom.pumpStatus.className = "pump-status complete";

  // Show distance prediction
  showDistancePrediction(bike, totalMoney);
}

function stopPumping() {
  clearInterval(state.pumpInterval);
  state.isPumping = false;

  dom.pumpBtn.classList.remove("pumping");
  dom.pumpBtnText.textContent = "TIẾP TỤC BƠM";
  dom.progressFill.classList.remove("animating");
  document.querySelector(".tank-visual").classList.remove("pumping");
  dom.pumpStatus.textContent = `Tạm dừng • ${state.currentLiters.toFixed(2)}L`;
}

// ── AI SUGGESTIONS ────────────────────────────
const aiResponses = [
  "Hmm... với <span class='highlight'>{tank}L</span> xăng này (khoảng <span class='highlight'>{money}đ</span>), chiếc <span class='highlight'>{bike}</span> của bạn dư sức chạy được <span class='highlight'>{totalKm} km</span>. Thế này thì đủ lượn <span class='highlight'>{hoTay} vòng Hồ Tây</span>, tha hồ hóng gió bắt trend nha! 🌅",
  "Tuyệt vời! Bạn vừa nạp <span class='highlight'>{tank}L</span> năng lượng. Với mức tiêu thụ tầm <span class='highlight'>{kmPerL} km/lít</span>, em <span class='highlight'>{bike}</span> này sẽ gánh bạn đi ròng rã <span class='highlight'>{totalKm} km</span>. Nếu hứng lên, đi một mạch <span class='highlight'>{sgVt} chuyến Sài Gòn - Vũng Tàu</span> tắm biển vẫn vô tư! 🏖️",
  "Phân tích dữ liệu: Tốn khoảng <span class='highlight'>{money}đ</span> cho <span class='highlight'>{tank}L</span> xăng. Quãng đường dự kiến là <span class='highlight'>{totalKm} km</span>. Đủ để bạn đi làm mỏi lưng báo cáo sếp suốt 2 tuần liền mà không cần ghé cây xăng nữa! 💼",
  "Ting ting! Bé <span class='highlight'>{bike}</span> đã no bụng với <span class='highlight'>{tank}L</span> nha! Quãng đường <span class='highlight'>{totalKm} km</span> tới là của bạn. Con số này tương đương với <span class='highlight'>{hoTay} vòng Hồ Tây</span> mỏi tay ga luôn đấy. Vững tay lái nhé! 🏍️💨",
  "Phân tích xong! Số tiền <span class='highlight'>{money}đ</span> đổi lấy <span class='highlight'>{totalKm} km</span> tự do trên lưng chiếc <span class='highlight'>{bike}</span>. Đi lượn lờ dạo phố hay làm một chuyến phượt nhẹ <span class='highlight'>{sgVt} vòng Sài Gòn - Vũng Tàu</span> đều nét căng! 😎"
];

function showDistancePrediction(bike, totalMoney) {
  dom.step4.classList.remove("hidden");
  dom.step4.scrollIntoView({ behavior: "smooth", block: "start" });
  
  // Trạng thái AI đang suy nghĩ
  dom.aiResult.classList.add("hidden");
  dom.aiResult.innerHTML = "";
  dom.aiTyping.classList.remove("hidden");

  // Tính toán dữ liệu
  const totalKm = Math.round(bike.tank * bike.kmPerL);
  const hoTayRounds = Math.round(totalKm / 6.3); 
  const sgVtTrips = (totalKm / 125).toFixed(1);

  // Chọn ngẫu nhiên 1 câu trả lời
  const randomTemplate = aiResponses[Math.floor(Math.random() * aiResponses.length)];
  
  // Replace variables
  const finalHtml = randomTemplate
    .replace(/{bike}/g, `<strong>${bike.brand} ${bike.name}</strong>`)
    .replace(/{tank}/g, bike.tank)
    .replace(/{money}/g, formatMoney(totalMoney))
    .replace(/{totalKm}/g, totalKm)
    .replace(/{kmPerL}/g, bike.kmPerL)
    .replace(/{hoTay}/g, hoTayRounds)
    .replace(/{sgVt}/g, sgVtTrips);

  // Giả lập thời gian server (1.5s - 2.5s)
  setTimeout(() => {
    dom.aiTyping.classList.add("hidden");
    dom.aiResult.classList.remove("hidden");
    typeWriterEffect(dom.aiResult, finalHtml);
  }, 1500 + Math.random() * 1000);
}

// ── TYPEWRITER EFFECT ─────────────────────────
function typeWriterEffect(element, htmlContent) {
  element.innerHTML = "";
  
  // Để gõ chữ mà không làm hỏng thẻ HTML, ta tạo một div ảo chứa nội dung
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = htmlContent;
  
  // Lấy tất cả các child nodes (text và elements)
  const nodes = Array.from(tempDiv.childNodes);
  let nodeIndex = 0;
  let textIndex = 0;
  
  function typeNextNode() {
    if (nodeIndex >= nodes.length) return; // Hoàn thành
    
    const currentNode = nodes[nodeIndex];
    
    // Nếu là Text Node
    if (currentNode.nodeType === Node.TEXT_NODE) {
      if (textIndex < currentNode.textContent.length) {
        element.appendChild(document.createTextNode(currentNode.textContent.charAt(textIndex)));
        textIndex++;
        setTimeout(typeNextNode, 15 + Math.random() * 10); // Tốc độ gõ text
      } else {
        nodeIndex++;
        textIndex = 0;
        typeNextNode();
      }
    } 
    // Nếu là HTML Element (ví dụ: span highlight, strong)
    else {
      // Clone element ngay lập tức để giữ nguyên style, but empty the content initially
      const clone = currentNode.cloneNode(true);
      element.appendChild(clone);
      nodeIndex++;
      setTimeout(typeNextNode, 0); // Elements hiện ra ngay
    }
  }
  
  typeNextNode();
}

// ── RESET ─────────────────────────────────────
function resetPump() {
  resetPumpState();
  dom.step4.classList.add("hidden");
}

function resetPumpState() {
  clearInterval(state.pumpInterval);
  state.isPumping = false;
  state.pumpComplete = false;
  state.currentLiters = 0;

  // Reset visuals
  dom.tankLiquid.style.height = "0%";
  dom.tankPercent.textContent = "0%";
  dom.ledLiters.textContent = "0.00";
  dom.ledMoney.textContent = "0";
  dom.progressFill.style.width = "0%";
  dom.progressGlow.style.width = "0%";
  dom.progressFill.classList.remove("animating");
  document.querySelector(".tank-visual").classList.remove("pumping");

  dom.pumpBtn.classList.remove("pumping", "completed");
  dom.pumpBtn.disabled = !state.selectedBike;
  dom.pumpBtnText.textContent = state.selectedBike ? "BẮT ĐẦU BƠM" : "CHỌN XE TRƯỚC";

  dom.pumpStatus.textContent = "";
  dom.pumpStatus.className = "pump-status";
}

// ── START ─────────────────────────────────────
document.addEventListener("DOMContentLoaded", init);
