// 2026 宿霧・薄荷島 8 天 7 夜｜前端互動與狀態管理

(function () {
  const DATA = window.TRIP_DATA;
  const STORAGE_KEYS = {
    payments: "cebu2026_payments_v1",
    checklist: "cebu2026_checklist_v1"
  };

  const state = {
    activeTab: "itinerary",
    selectedDay: 1,
    showAllDays: false,
    budgetGroup: "ow", // 'ow' | 'snorkel' | 'all'
    fxRate: 57.5,
    spendingPreset: "standard", // 'budget' | 'standard' | 'relaxed'
    paidDays: loadJson(STORAGE_KEYS.payments, {}),
    checkedItems: loadJson(STORAGE_KEYS.checklist, {})
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // 忽略無痕模式或受限環境儲存錯誤
    }
  }

  function fmt(num) {
    return Math.round(num).toLocaleString("zh-TW");
  }

  function roundToTen(num) {
    return Math.ceil(num / 10) * 10;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2200);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`已複製${label}`),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`已複製${label}`);
    } catch {
      showToast("複製失敗，請手動選取");
    }
    document.body.removeChild(ta);
  }

  /* ================= 分頁切換 ================= */
  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("is-active", p.id === `panel-${tabId}`);
    });
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.tab === tabId);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindNav() {
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
  }

  /* ================= 倒數天數 ================= */
  function renderCountdown() {
    const badge = document.getElementById("countdownBadge");
    if (!badge) return;
    const now = new Date();
    const start = new Date(`${DATA.meta.startDate}T00:00:00+08:00`);
    const diffDays = Math.ceil((start - now) / (1000 * 60 * 60 * 24));
    if (diffDays > 0) {
      badge.textContent = `距離出發還有 ${diffDays} 天・4 位成人`;
    } else if (diffDays >= -7) {
      badge.textContent = `🏝️ 旅程進行中（Day ${Math.abs(diffDays) + 1}）`;
    } else {
      badge.textContent = "4 位成人・私人包車";
    }
  }

  /* ================= 分頁 1：行程總覽 ================= */
  function renderDaySelector() {
    const container = document.getElementById("daySelector");
    container.innerHTML = DATA.days
      .map(
        (d) => `
      <button
        type="button"
        class="day-pill ${!state.showAllDays && state.selectedDay === d.day ? "is-active" : ""}"
        data-day="${d.day}"
      >
        <span class="day-pill-num">Day ${d.day}</span>
        <span class="day-pill-date tabular-nums">${d.date}</span>
        <span class="day-pill-week">${d.weekday}</span>
      </button>
    `
      )
      .join("");

    container.querySelectorAll(".day-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.showAllDays = false;
        state.selectedDay = Number(btn.dataset.day);
        updateToggleAllBtn();
        renderDaySelector();
        renderItinerary();
      });
    });
  }

  function updateToggleAllBtn() {
    const btn = document.getElementById("toggleAllDaysBtn");
    if (btn) {
      btn.textContent = state.showAllDays ? "改為單日檢視" : "展開全部 8 天";
    }
  }

  function renderItinerary() {
    const container = document.getElementById("itineraryContainer");
    const list = state.showAllDays
      ? DATA.days
      : DATA.days.filter((d) => d.day === state.selectedDay);

    container.innerHTML = list
      .map((d) => {
        const hotel = DATA.hotels.find((h) => h.id === d.hotelId);
        const eventsHtml = d.events
          .map(
            (ev) => `
          <div class="timeline-item">
            <span class="timeline-dot"></span>
            <span class="timeline-time">${ev.time}</span>
            <h4 class="timeline-title">${ev.title}</h4>
            <p class="timeline-desc">${ev.desc}</p>
            <div class="tag-row">
              ${ev.tags
                .map(
                  (t) =>
                    `<span class="tag ${t.includes("⚠️") || t.includes("自付") ? "tag--warn" : ""}">${t}</span>`
                )
                .join("")}
            </div>
          </div>
        `
          )
          .join("");

        const notesHtml =
          d.notes && d.notes.length
            ? `
          <div class="day-notes">
            <strong>📌 當日貼心提醒</strong>
            <ul>${d.notes.map((n) => `<li>${n}</li>`).join("")}</ul>
          </div>
        `
            : "";

        return `
          <article class="day-card">
            <div class="day-card-head">
              <div>
                <div class="day-badge-row">
                  <span class="badge badge--ocean">Day ${d.day}・${d.date}（${d.weekday}）</span>
                  <span class="badge badge--palm">📍 ${d.region}</span>
                </div>
                <h3 class="day-card-title">${d.title}</h3>
              </div>
              <div class="day-pay-chip tabular-nums">
                <span>建議當日尾款</span>
                <strong>PHP ${fmt(d.paymentSuggestionPhp)}</strong>
              </div>
            </div>

            <div class="timeline">${eventsHtml}</div>

            <div class="day-footer-grid">
              <div class="meal-box">
                <strong>🍽️ 餐食安排</strong>
                <div>早：${d.meals.breakfast} ｜ 午：${d.meals.lunch} ｜ 晚：${d.meals.dinner}</div>
              </div>
              <div class="stay-mini-box">
                <strong>🏨 當晚住宿</strong>
                ${
                  hotel
                    ? `<button type="button" class="stay-mini-link" data-jump-stay="true">${hotel.name} → 查看地址與地圖</button>`
                    : `<span>溫暖的家（返抵桃園 T2）</span>`
                }
              </div>
            </div>
            ${notesHtml}
          </article>
        `;
      })
      .join("");

    container.querySelectorAll("[data-jump-stay]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab("stay"));
    });
  }

  /* ================= 分頁 2：費用與換匯 ================= */
  function renderBudgetSummary() {
    const preset = DATA.budget.localSpendingPresets[state.spendingPreset];
    const rate = state.fxRate;
    const isAll = state.budgetGroup === "all";
    const multiplier = isAll ? 4 : 1;

    let titleLabel = "";
    let balancePhp = 0;
    let extraNote = "";

    if (state.budgetGroup === "ow") {
      titleLabel = "OW 深潛組・每人建議攜帶美金";
      balancePhp = DATA.meta.groups.ow.balancePhp;
      extraNote = DATA.meta.groups.ow.diffNote;
    } else if (state.budgetGroup === "snorkel") {
      titleLabel = "浮潛組・每人建議攜帶美金";
      balancePhp = DATA.meta.groups.snorkel.balancePhp;
      extraNote = DATA.meta.groups.snorkel.diffNote;
    } else {
      titleLabel = "全團 4 人合計・建議攜帶美金";
      balancePhp = 99000;
      extraNote = "包含 2 位 OW 深潛組（各 PHP 26,200）＋ 2 位浮潛組（各 PHP 23,300）";
    }

    const localPhp = preset.perPersonPhp * multiplier;
    const totalPhpNeeded = balancePhp + localPhp;
    const emergencyUsd = preset.emergencyUsd * multiplier;

    const balanceUsd = balancePhp / rate;
    const localUsd = localPhp / rate;
    const totalUsdExact = balanceUsd + localUsd + emergencyUsd;
    const suggestedUsd = roundToTen(totalUsdExact);
    const lowUsd = roundToTen(totalPhpNeeded / 58.5 + emergencyUsd * 0.5);
    const highUsd = roundToTen(totalPhpNeeded / 56.5 + emergencyUsd * 1.2);

    const card = document.getElementById("fxSummaryCard");
    card.innerHTML = `
      <div class="fx-hero-top">
        <div>
          <div class="fx-hero-label">${titleLabel}（${preset.label}）</div>
          <div class="fx-hero-amount tabular-nums">約 USD ${fmt(suggestedUsd)}</div>
          <div class="fx-hero-range tabular-nums">彈性區間：USD ${fmt(lowUsd)} – ${fmt(highUsd)}（以 1 USD = ${rate.toFixed(1)} PHP 試算）</div>
        </div>
        <span class="hero-pill">${isAll ? "全團 4 人" : "單人估算"}</span>
      </div>

      <div class="fx-breakdown-grid tabular-nums">
        <div class="fx-mini-card">
          <span>1. 導遊必付尾款</span>
          <strong>PHP ${fmt(balancePhp)}</strong>
          <small>約 USD ${fmt(Math.ceil(balanceUsd))}</small>
        </div>
        <div class="fx-mini-card">
          <span>2. 當地餐飲／小費／按摩購物</span>
          <strong>PHP ${fmt(localPhp)}</strong>
          <small>約 USD ${fmt(Math.ceil(localUsd))}</small>
        </div>
        <div class="fx-mini-card">
          <span>3. 緊急預備金（未用可帶回）</span>
          <strong>USD ${fmt(emergencyUsd)}</strong>
          <small>${extraNote}</small>
        </div>
      </div>
    `;

    const ratePill = document.getElementById("fxRateDisplay");
    if (ratePill) ratePill.textContent = `1 USD = ${rate.toFixed(1)} PHP`;

    renderTippingGuide();
  }

  function renderTippingGuide() {
    const tips = DATA.tips;
    if (!tips) return;
    const isAll = state.budgetGroup === "all";
    const isOw = state.budgetGroup === "ow";

    const totalPhp = isAll
      ? tips.summary.groupTotalPhp
      : isOw
      ? tips.summary.owTotalPhp
      : tips.summary.snorkelTotalPhp;
    const approxUsd = Math.round(totalPhp / state.fxRate);
    const labelPrefix = isAll ? "全團 4 人小費合計" : isOw ? "OW 深潛組每人小費" : "浮潛組每人小費";

    const pill = document.getElementById("tipTotalPill");
    if (pill) {
      pill.textContent = `${labelPrefix} PHP ${fmt(totalPhp)}（約 USD ${approxUsd}）`;
    }

    const colTitle = isAll ? "全團建議" : "每人分攤／自付";
    const rowsHtml = tips.items
      .map((item) => {
        const amt = isAll ? item.totalPhp : isOw ? item.owPhp : item.snorkelPhp;
        const typeLabel =
          item.type === "shared"
            ? "4 人公費均分"
            : item.type === "personal"
            ? "個人直接給"
            : item.type === "split"
            ? "依潛水／浮潛"
            : "個人＋公費";
        return `
        <tr>
          <td><span class="tip-day-badge">D${item.day} ${item.date}</span></td>
          <td>
            <strong>${item.target}</strong>
            <span class="tip-note-sub">${typeLabel}｜${item.note}</span>
          </td>
          <td class="tip-amt tabular-nums">PHP ${fmt(amt)}</td>
        </tr>
      `;
      })
      .join("");

    const tableWrap = document.getElementById("tipTableContainer");
    if (tableWrap) {
      tableWrap.innerHTML = `
        <table class="tip-table">
          <thead>
            <tr>
              <th>天數</th>
              <th>對象與給法說明</th>
              <th style="text-align:right">${colTitle}</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      `;
    }

    const billsWrap = document.getElementById("smallBillsContainer");
    if (billsWrap) {
      billsWrap.innerHTML = `
        <h4>💵 換匯時必換小鈔指南（建議請換匯所或超商先破開）</h4>
        <div class="bills-grid">
          ${tips.smallBillsGuide
            .map(
              (b) => `
            <div class="bill-chip">
              <strong>${b.denom}</strong>
              <span>${b.count}</span>
              <small>${b.use}</small>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }
  }

  function renderSpendingPresets() {
    const grid = document.getElementById("spendingPresetGrid");
    const presets = DATA.budget.localSpendingPresets;
    grid.innerHTML = Object.entries(presets)
      .map(
        ([key, p]) => `
      <button type="button" class="preset-btn ${state.spendingPreset === key ? "is-active" : ""}" data-preset="${key}">
        <strong>${p.label}</strong>
        <span>每人自理約 PHP ${fmt(p.perPersonPhp)}</span>
        <span>${p.desc}</span>
      </button>
    `
      )
      .join("");

    grid.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.spendingPreset = btn.dataset.preset;
        renderSpendingPresets();
        renderBudgetSummary();
      });
    });
  }

  function renderExpenseLists() {
    const sharedList = document.getElementById("sharedTwdList");
    const sharedTotal = DATA.budget.sharedTwd.reduce((sum, x) => sum + x.totalTwd, 0);

    sharedList.innerHTML = DATA.budget.sharedTwd
      .map(
        (item) => `
      <div class="expense-item">
        <div>
          <div class="expense-name">${item.name}</div>
          <div class="expense-note">${item.note}</div>
        </div>
        <div class="expense-val tabular-nums">TWD ${fmt(item.totalTwd)}</div>
      </div>
    `
      )
      .join("");

    document.getElementById("sharedTwdTotal").textContent = `TWD ${fmt(sharedTotal)}`;
    document.getElementById("sharedTwdPerPerson").textContent = `每人均分 TWD ${fmt(Math.round(sharedTotal / 4))}`;

    const personalList = document.getElementById("personalTwdList");
    personalList.innerHTML = DATA.budget.personalTwdRef
      .map(
        (item) => `
      <div class="expense-item">
        <div>
          <div class="expense-name">${item.name}</div>
          <div class="expense-note">${item.note}</div>
        </div>
        <div class="expense-val tabular-nums">TWD ${fmt(item.amountTwd)}</div>
      </div>
    `
      )
      .join("");
  }

  function renderPaymentTracker() {
    const list = document.getElementById("paymentScheduleList");
    const totalPhp = DATA.days.reduce((sum, d) => sum + d.paymentSuggestionPhp, 0);
    let paidPhp = 0;
    let paidCount = 0;

    list.innerHTML = DATA.days
      .map((d) => {
        const isPaid = Boolean(state.paidDays[d.day]);
        if (isPaid) {
          paidPhp += d.paymentSuggestionPhp;
          paidCount += 1;
        }
        return `
        <label class="payment-row ${isPaid ? "is-paid" : ""}">
          <input type="checkbox" data-pay-day="${d.day}" ${isPaid ? "checked" : ""} />
          <div class="payment-info">
            <div class="payment-day">Day ${d.day}（${d.date}）</div>
            <div class="payment-desc">${d.title}</div>
          </div>
          <div class="payment-amt tabular-nums">PHP ${fmt(d.paymentSuggestionPhp)}</div>
        </label>
      `;
      })
      .join("");

    const remainPhp = totalPhp - paidPhp;
    const pct = Math.round((paidPhp / totalPhp) * 100);

    document.getElementById("paymentPaidText").textContent = `已付 PHP ${fmt(paidPhp)}（${pct}%）`;
    document.getElementById("paymentRemainText").textContent = `尚餘 PHP ${fmt(remainPhp)}`;
    document.getElementById("paymentProgressFill").style.width = `${pct}%`;

    const heroRemain = document.getElementById("heroBalanceRemain");
    const heroProgress = document.getElementById("heroBalanceProgress");
    if (heroRemain) heroRemain.textContent = `PHP ${fmt(remainPhp)}`;
    if (heroProgress) heroProgress.textContent = `分天支付・已付 ${paidCount} / ${DATA.days.length} 天`;

    list.querySelectorAll("[data-pay-day]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const day = Number(cb.dataset.payDay);
        state.paidDays[day] = cb.checked;
        saveJson(STORAGE_KEYS.payments, state.paidDays);
        renderPaymentTracker();
        showToast(cb.checked ? `已標記 Day ${day} 尾款完成` : `已取消 Day ${day} 付款標記`);
      });
    });
  }

  /* ================= 分頁 3：交通與住宿 ================= */
  function renderStayTab() {
    const flightGrid = document.getElementById("flightGrid");
    flightGrid.innerHTML = DATA.flights
      .map(
        (f) => `
      <article class="flight-card">
        <div class="flight-top">
          <span class="badge badge--ocean">${f.direction}・${f.code}</span>
          <span class="badge badge--palm">${f.date}</span>
        </div>
        <div class="flight-route">
          <div>
            <div class="airport-code">${f.from.code}</div>
            <div class="airport-time tabular-nums">${f.from.time}</div>
            <div class="airport-meta">${f.from.city} ${f.from.terminal}</div>
          </div>
          <div class="flight-mid">
            <span class="flight-arrow">✈︎</span>
            <span>${f.duration}</span>
          </div>
          <div style="text-align:right">
            <div class="airport-code">${f.to.code}</div>
            <div class="airport-time tabular-nums">${f.to.time}</div>
            <div class="airport-meta">${f.to.city} ${f.to.terminal}</div>
          </div>
        </div>
        <p class="flight-tip"><strong>${f.airline}（${f.cabin}）</strong>：${f.tip}</p>
      </article>
    `
      )
      .join("");

    const hotelGrid = document.getElementById("hotelGrid");
    hotelGrid.innerHTML = DATA.hotels
      .map(
        (h) => `
      <article class="hotel-card">
        <div class="day-badge-row">
          <span class="badge badge--ocean">${h.nights} 晚</span>
          <span class="badge ${h.policyType === "safe" ? "badge--palm" : "badge--coral"}">${h.region}</span>
        </div>
        <h4 class="hotel-name">${h.name}</h4>
        <div class="hotel-meta">
          <div>📅 ${h.checkIn} → ${h.checkOut}</div>
          <div>🛏️ ${h.rooms}</div>
          <div>✨ ${h.perks.join("・")}</div>
          <div>📍 ${h.address}</div>
          <div>📞 ${h.phone}</div>
          <div>🛡️ ${h.policy}</div>
        </div>
        <div class="hotel-actions">
          <a
            class="btn-primary"
            href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.mapQuery)}"
            target="_blank"
            rel="noopener noreferrer"
          >🗺️ Google Maps</a>
          <button type="button" class="btn-outline" data-copy="${encodeURIComponent(h.address)}" data-copy-label="飯店地址">📋 複製地址</button>
          <a class="btn-outline" href="tel:${h.phone}">📞 撥打電話</a>
        </div>
      </article>
    `
      )
      .join("");

    hotelGrid.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(decodeURIComponent(btn.dataset.copy), btn.dataset.copyLabel);
      });
    });

    const miscGrid = document.getElementById("miscInfoGrid");
    miscGrid.innerHTML = `
      <div class="card">
        <h4 class="card-title">🚐 當地包車與導遊</h4>
        <p class="card-subtitle">${DATA.meta.transportNote}</p>
        <div class="hotel-meta">
          <div>👤 導遊：<strong>${DATA.meta.guideName}</strong></div>
          <div>🚢 宿霧 ⇄ 薄荷島：OceanJet 商務艙來回船票已含（12/16 15:20 去程、12/20 11:40 回程）</div>
          <div>📸 潛水與浮潛活動皆含 1 對 1 教練與 GoPro 水下攝影服務</div>
        </div>
      </div>
      <div class="card">
        <h4 class="card-title">📶 菲律賓上網 eSIM 參考</h4>
        <p class="card-subtitle">${DATA.esim.note}</p>
        <div class="hotel-meta">
          <div>🌍 適用地區：${DATA.esim.region}（${DATA.esim.days}）</div>
          <div>⚡ 流量與電信：${DATA.esim.quota}｜${DATA.esim.carriers}</div>
          <div>💰 參考價格：NT$ ${DATA.esim.costTwd}（個人自理）</div>
        </div>
      </div>
    `;
  }

  /* ================= 分頁 4：行前清單 ================= */
  function renderChecklists() {
    const gcList = document.getElementById("guideConfirmList");
    let gcDone = 0;

    gcList.innerHTML = DATA.checklists.guideConfirm
      .map((item) => {
        const checked = Boolean(state.checkedItems[item.id]);
        if (checked) gcDone += 1;
        return `
        <label class="check-item ${checked ? "is-checked" : ""}">
          <input type="checkbox" data-check-id="${item.id}" ${checked ? "checked" : ""} />
          <div>
            <div class="check-item-title">${item.title}</div>
            <div class="check-item-detail">${item.detail}</div>
          </div>
        </label>
      `;
      })
      .join("");

    document.getElementById("guideConfirmCount").textContent = `${gcDone} / ${DATA.checklists.guideConfirm.length}`;

    const packingGrid = document.getElementById("packingGrid");
    let totalCount = DATA.checklists.guideConfirm.length;
    let doneCount = gcDone;

    packingGrid.innerHTML = DATA.checklists.packing
      .map((group) => {
        const itemsHtml = group.items
          .map((item) => {
            totalCount += 1;
            const checked = Boolean(state.checkedItems[item.id]);
            if (checked) doneCount += 1;
            return `
            <label class="check-item ${checked ? "is-checked" : ""}">
              <input type="checkbox" data-check-id="${item.id}" ${checked ? "checked" : ""} />
              <div class="check-item-title">${item.label}</div>
            </label>
          `;
          })
          .join("");

        return `
        <div class="packing-card">
          <h3>🎒 ${group.group}</h3>
          <div class="check-list">${itemsHtml}</div>
        </div>
      `;
      })
      .join("");

    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
    const badge = document.getElementById("checklistBadge");
    if (badge) badge.textContent = `${pct}%`;

    document.querySelectorAll("[data-check-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.checkedItems[cb.dataset.checkId] = cb.checked;
        saveJson(STORAGE_KEYS.checklist, state.checkedItems);
        renderChecklists();
      });
    });
  }

  /* ================= 綁定控制項與初始化 ================= */
  function bindControls() {
    document.getElementById("toggleAllDaysBtn").addEventListener("click", () => {
      state.showAllDays = !state.showAllDays;
      updateToggleAllBtn();
      renderDaySelector();
      renderItinerary();
    });

    document.querySelectorAll("#groupSelector .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.budgetGroup = btn.dataset.group;
        document.querySelectorAll("#groupSelector .seg-btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderBudgetSummary();
      });
    });

    document.getElementById("fxRateSlider").addEventListener("input", (e) => {
      state.fxRate = Number(e.target.value);
      renderBudgetSummary();
    });

    document.getElementById("resetPaymentsBtn").addEventListener("click", () => {
      state.paidDays = {};
      saveJson(STORAGE_KEYS.payments, state.paidDays);
      renderPaymentTracker();
      showToast("已重設所有尾款付款紀錄");
    });

    document.getElementById("resetChecklistBtn").addEventListener("click", () => {
      state.checkedItems = {};
      saveJson(STORAGE_KEYS.checklist, state.checkedItems);
      renderChecklists();
      showToast("已清除所有行前清單勾選");
    });
  }

  function init() {
    bindNav();
    bindControls();
    renderCountdown();
    renderDaySelector();
    renderItinerary();
    renderSpendingPresets();
    renderBudgetSummary();
    renderExpenseLists();
    renderPaymentTracker();
    renderStayTab();
    renderChecklists();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
