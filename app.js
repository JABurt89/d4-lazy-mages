(function () {
  "use strict";

  const DATA = window.BUILD_DATA;
  const STORAGE_KEY = "d4_shadow_reapers_s16_v1";

  const state = loadState();
  let mapZoom = 1;
  let lbZoom = 1;

  function loadState() {
    const defaults = {
      tab: "gear",
      variantId: "reapers-basic",
      gearFilter: "all",
      boardId: "starter",
      gearChecks: {},
      paragonChecks: {},
      expandedCards: {},
      collapsedSections: {},
      paragonFold: { notes: true, nodes: false },
      quickRefFold: {}
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return Object.assign({}, defaults, parsed, {
        paragonFold: Object.assign({}, defaults.paragonFold, parsed.paragonFold || {}),
        quickRefFold: Object.assign({}, defaults.quickRefFold, parsed.quickRefFold || {})
      });
    } catch (_) {
      return defaults;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getActiveVariant() {
    return DATA.variants.find(v => v.id === state.variantId) || DATA.variants[0];
  }

  function getActiveBoard() {
    if (state.boardId === "overview") return null;
    return DATA.paragon.boards.find(b => b.id === state.boardId) || DATA.paragon.boards[0];
  }

  function setElementTheme(element) {
    const theme = element === "cold" || element === "crimson" ? element : "shadow";
    document.documentElement.setAttribute("data-element", theme);
  }

  // Tab switching
  function renderTabs() {
    document.querySelectorAll(".nav-tab").forEach(btn => {
      const active = btn.dataset.tab === state.tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.getElementById("view-gear").hidden = state.tab !== "gear";
    document.getElementById("view-paragon").hidden = state.tab !== "paragon";
    document.getElementById("view-quickref").hidden = state.tab !== "quickref";
  }

  // GEAR VIEW
  function renderVariantPills() {
    const wrap = document.getElementById("variant-pills");
    wrap.innerHTML = DATA.variants.map(v => `
      <button class="variant-pill ${v.id === state.variantId ? "is-active" : ""}"
              type="button" data-variant="${escapeHtml(v.id)}" data-element="${escapeHtml(v.element)}">
        <span class="el-dot" aria-hidden="true"></span>
        <span>${escapeHtml(v.shortName)}</span>
      </button>
    `).join("");

    wrap.querySelectorAll(".variant-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        state.variantId = btn.dataset.variant;
        saveState();
        renderGearView();
        renderParagonTotals();
      });
    });
  }

  function renderFilterPills() {
    document.querySelectorAll("#gear-filter-pills .filter-pill").forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.filter === state.gearFilter);
    });
    const gearSec = document.getElementById("gear-section-wrap");
    const talismanSec = document.getElementById("talisman-section-wrap");
    gearSec.hidden = state.gearFilter === "talisman";
    talismanSec.hidden = state.gearFilter === "gear";

    const gearOpen = !state.collapsedSections.gear;
    const talismanOpen = !state.collapsedSections.talisman;
    gearSec.classList.toggle("is-open", gearOpen);
    gearSec.querySelector(".section-toggle").setAttribute("aria-expanded", gearOpen ? "true" : "false");
    talismanSec.classList.toggle("is-open", talismanOpen);
    talismanSec.querySelector(".section-toggle").setAttribute("aria-expanded", talismanOpen ? "true" : "false");

    updateToggleAllGearBtn();
  }

  function getVisibleCardKeys(variant) {
    const keys = [];
    if (state.gearFilter !== "talisman") {
      variant.gear.forEach(g => keys.push(`${variant.id}:gear:${g.priority}`));
    }
    if (state.gearFilter !== "gear") {
      variant.talisman.forEach(t => keys.push(`${variant.id}:talisman:${t.priority}`));
    }
    return keys;
  }

  function updateToggleAllGearBtn() {
    const btn = document.getElementById("toggle-all-gear-btn");
    if (!btn) return;
    const variant = getActiveVariant();
    const keys = getVisibleCardKeys(variant);
    const anyOpen = keys.some(k => Boolean(state.expandedCards[k]));
    btn.textContent = anyOpen ? "Collapse all" : "Expand all";
  }

  function buildCardHtml(item, groupKey, variantId) {
    const checkKey = `${variantId}:${groupKey}:${item.priority}`;
    const checked = Boolean(state.gearChecks[checkKey]);
    const isOpen = Boolean(state.expandedCards[checkKey]);
    const src = DATA.sourcesCatalog[item.sourceKey] || {
      primary: "Endgame Drop",
      alt: "",
      kind: "drop",
      verifiedBy: "D4 DB"
    };

    const rarityLabel = item.rarity.charAt(0).toUpperCase() + item.rarity.slice(1);
    const kindLabels = {
      stat: "Stat",
      temper: "Temper",
      gem: "Gem",
      rune: "Rune",
      set: "Set",
      aspect: "Aspect"
    };

    return `
      <article class="gear-card ${checked ? "is-checked" : ""} ${isOpen ? "is-open" : ""}"
               data-rarity="${escapeHtml(item.rarity)}"
               data-card-key="${escapeHtml(checkKey)}">
        <div class="card-head" role="button" tabindex="0" aria-expanded="${isOpen ? "true" : "false"}">
          <div class="card-title-wrap">
            <span class="prio-badge">#${item.priority}</span>
            <div class="card-title-meta">
              <div class="slot-row">
                <span class="slot-label">${escapeHtml(item.slot)}</span>
                <span class="rarity-tag ${escapeHtml(item.rarity)}">${escapeHtml(rarityLabel)}</span>
              </div>
              <h3 class="item-name ${escapeHtml(item.rarity)}">${escapeHtml(item.name)}</h3>
              <div class="source-preview">
                <span class="source-dot ${escapeHtml(src.kind)}" aria-hidden="true"></span>
                <span>${escapeHtml(src.primary)}</span>
              </div>
            </div>
          </div>
          <div class="card-head-actions">
            <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <button class="check-btn ${checked ? "is-checked" : ""}" type="button"
                    data-check-key="${escapeHtml(checkKey)}"
                    aria-label="Mark ${escapeHtml(item.name)} as acquired"
                    aria-pressed="${checked ? "true" : "false"}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </div>
        </div>

        <div class="collapsible-body">
          <div class="collapsible-inner card-body-inner">
            <div class="source-bar">
              <div class="source-main">
                <span class="source-primary">
                  <span class="source-dot ${escapeHtml(src.kind)}" aria-hidden="true"></span>
                  <span>${escapeHtml(src.primary)}</span>
                </span>
                <span class="source-verified">${escapeHtml(src.verifiedBy)}</span>
              </div>
              ${src.alt ? `<div class="source-alt">${escapeHtml(src.alt)}</div>` : ""}
            </div>

            <ol class="prio-list">
              ${item.priorities.map((p, idx) => `
                <li class="prio-row ${idx < 2 ? "is-top" : ""}">
                  <span class="prio-left">
                    <span class="prio-rank">${p.rank}</span>
                    <span class="prio-text">${escapeHtml(p.label)}</span>
                  </span>
                  <span class="kind-chip ${escapeHtml(p.kind)}">${escapeHtml(kindLabels[p.kind] || p.kind)}</span>
                </li>
              `).join("")}
            </ol>
          </div>
        </div>
      </article>
    `;
  }

  function renderGearProgress(variant) {
    const allItems = [
      ...variant.gear.map(g => `${variant.id}:gear:${g.priority}`),
      ...variant.talisman.map(t => `${variant.id}:talisman:${t.priority}`)
    ];
    const done = allItems.filter(k => state.gearChecks[k]).length;
    document.getElementById("gear-progress-text").textContent = `${done} / ${allItems.length}`;
  }

  function toggleCardOpen(cardEl) {
    const key = cardEl.dataset.cardKey;
    const next = !state.expandedCards[key];
    state.expandedCards[key] = next;
    cardEl.classList.toggle("is-open", next);
    cardEl.querySelector(".card-head").setAttribute("aria-expanded", next ? "true" : "false");
    saveState();
    updateToggleAllGearBtn();
  }

  function renderGearView() {
    const variant = getActiveVariant();
    setElementTheme(variant.element);
    renderVariantPills();
    renderFilterPills();

    document.getElementById("variant-summary").textContent = variant.summary;

    const gearWrap = document.getElementById("gear-cards");
    const talismanWrap = document.getElementById("talisman-cards");

    gearWrap.innerHTML = variant.gear.map(item => buildCardHtml(item, "gear", variant.id)).join("");
    talismanWrap.innerHTML = variant.talisman.map(item => buildCardHtml(item, "talisman", variant.id)).join("");

    document.querySelectorAll(".gear-card .card-head").forEach(head => {
      head.addEventListener("click", () => toggleCardOpen(head.closest(".gear-card")));
      head.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleCardOpen(head.closest(".gear-card"));
        }
      });
    });

    document.querySelectorAll(".check-btn[data-check-key]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const key = btn.dataset.checkKey;
        const next = !state.gearChecks[key];
        state.gearChecks[key] = next;
        const card = btn.closest(".gear-card");
        card.classList.toggle("is-checked", next);
        btn.classList.toggle("is-checked", next);
        btn.setAttribute("aria-pressed", next ? "true" : "false");
        saveState();
        renderGearProgress(variant);
      });
    });

    renderGearProgress(variant);
    updateToggleAllGearBtn();
  }

  // PARAGON VIEW
  function renderParagonTotals() {
    const variant = getActiveVariant();
    const t = variant.paragonTotals || { points: 356, str: 151, int: 764, dex: 428, will: 301 };
    document.getElementById("paragon-totals").innerHTML = `
      <span class="stat-pill">Points <strong>${t.points}</strong></span>
      <span class="stat-pill">Str <strong>${t.str}</strong></span>
      <span class="stat-pill">Int <strong>${t.int}</strong></span>
      <span class="stat-pill">Dex <strong>${t.dex}</strong></span>
      <span class="stat-pill">Will <strong>${t.will}</strong></span>
    `;
    document.getElementById("paragon-attach-note").textContent = DATA.paragon.attachNote;
  }

  function renderParagonProgress() {
    const totalNodes = DATA.paragon.boards.reduce((sum, b) => sum + b.nodes.length, 0);
    const checkedCount = DATA.paragon.boards.reduce(
      (sum, b) => sum + b.nodes.filter(n => state.paragonChecks[n.num]).length,
      0
    );
    document.getElementById("paragon-progress-text").textContent = `${checkedCount} / ${totalNodes}`;
  }

  function renderBoardChain() {
    const chain = document.getElementById("board-chain");
    const boardButtons = DATA.paragon.boards.map((b, idx) => {
      const active = state.boardId === b.id;
      const arrow = idx > 0 ? `<span class="chain-arrow" aria-hidden="true">→</span>` : "";
      return `
        ${arrow}
        <button class="board-pill ${active ? "is-active" : ""}" type="button" data-board="${escapeHtml(b.id)}">
          <span class="bp-top">${b.attachOrder}. ${escapeHtml(b.name)}</span>
          <span class="bp-sub">${escapeHtml(b.glyph)} · ${escapeHtml(b.rotation)}</span>
        </button>
      `;
    }).join("");

    const overviewBtn = `
      <span class="chain-arrow" aria-hidden="true">·</span>
      <button class="board-pill ${state.boardId === "overview" ? "is-active" : ""}" type="button" data-board="overview">
        <span class="bp-top">Full Grid</span>
        <span class="bp-sub">All 5 Boards</span>
      </button>
    `;

    chain.innerHTML = boardButtons + overviewBtn;

    chain.querySelectorAll(".board-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        state.boardId = btn.dataset.board;
        mapZoom = 1;
        saveState();
        renderParagonView();
      });
    });
  }

  function applyMapZoom() {
    const img = document.getElementById("paragon-image");
    const stage = document.getElementById("map-stage");
    const viewport = document.getElementById("map-viewport");
    if (mapZoom <= 1) {
      stage.style.width = "100%";
      stage.style.height = "100%";
      img.style.width = "100%";
      img.style.height = "100%";
      viewport.style.alignItems = "center";
      viewport.style.justifyContent = "center";
    } else {
      stage.style.width = "auto";
      stage.style.height = "auto";
      img.style.width = `${Math.round(mapZoom * 100)}%`;
      img.style.height = "auto";
      viewport.style.alignItems = "flex-start";
      viewport.style.justifyContent = "flex-start";
    }
    document.querySelectorAll(".map-toolbar .zoom-btn[data-zoom]").forEach(b => {
      b.classList.toggle("is-active", parseFloat(b.dataset.zoom) === mapZoom);
    });
  }

  function renderParagonMapAndDetail() {
    const board = getActiveBoard();
    const img = document.getElementById("paragon-image");
    const badges = document.getElementById("map-badges");
    const detail = document.getElementById("paragon-detail-card");

    if (!board) {
      const variant = getActiveVariant();
      const t = variant.paragonTotals || { points: 356 };
      img.src = DATA.paragon.overviewImage;
      img.alt = "Full 5-Board Paragon Grid Overview";
      badges.innerHTML = `
        <span class="map-badge accent">All 5 Boards</span>
        <span class="map-badge">2 × 4 Grid Layout</span>
      `;
      detail.innerHTML = `
        <div class="spec-grid">
          <div class="spec-tile is-highlight">
            <div class="k">Attach Order</div>
            <div class="v">1 → 2 → 5 → 3 → 4</div>
          </div>
          <div class="spec-tile">
            <div class="k">Total Points</div>
            <div class="v">${t.points} Spent</div>
          </div>
        </div>
        <ul class="path-notes">
          <li><strong>Starter (North)</strong> → <strong>Cult Leader (East)</strong> → <strong>Bloodbath (North)</strong> → <strong>Wither (North)</strong> → <strong>Scent of Death</strong>.</li>
          <li>Select any board pill above to inspect its cropped grid, rotation, glyph, and interactive node checklist.</li>
        </ul>
      `;
      applyMapZoom();
      return;
    }

    img.src = board.image;
    img.alt = `${board.name} Paragon Board (${board.glyph})`;
    badges.innerHTML = `
      <span class="map-badge accent">${escapeHtml(board.rotation)}</span>
      <span class="map-badge">${escapeHtml(board.entryGate)}</span>
    `;

    const boardChecked = board.nodes.filter(n => state.paragonChecks[n.num]).length;
    const allChecked = boardChecked === board.nodes.length;

    detail.innerHTML = `
      <div class="spec-grid">
        <div class="spec-tile is-highlight">
          <div class="k">Rotation</div>
          <div class="v">${escapeHtml(board.rotation)}</div>
        </div>
        <div class="spec-tile">
          <div class="k">Glyph</div>
          <div class="v">${escapeHtml(board.glyph)}</div>
        </div>
        <div class="spec-tile">
          <div class="k">Legendary Node</div>
          <div class="v">${escapeHtml(board.legendaryNode)}</div>
        </div>
        <div class="spec-tile">
          <div class="k">Exit Gate</div>
          <div class="v">${escapeHtml(board.exitGate)}</div>
        </div>
      </div>

      <div class="board-mini-stats">
        <span>Str ${board.stats.str}</span>
        <span>Int ${board.stats.int}</span>
        <span>Dex ${board.stats.dex}</span>
        <span>Will ${board.stats.will}</span>
        <span>Mobalytics #${board.mobalyticsOrder}</span>
      </div>

      <div class="sub-fold ${!state.paragonFold.notes ? "is-open" : ""}" data-paragon-fold="notes">
        <button class="sub-toggle" type="button" aria-expanded="${!state.paragonFold.notes ? "true" : "false"}">
          <span>Pathing Notes</span>
          <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="collapsible-body">
          <div class="collapsible-inner sub-fold-inner">
            <ul class="path-notes">
              ${board.pathNotes.map(note => `<li>${escapeHtml(note)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>

      <div class="sub-fold ${!state.paragonFold.nodes ? "is-open" : ""}" data-paragon-fold="nodes">
        <div class="sub-toggle-row">
          <button class="sub-toggle" type="button" aria-expanded="${!state.paragonFold.nodes ? "true" : "false"}">
            <span>Leveling Path (${boardChecked}/${board.nodes.length})</span>
            <span class="sub-toggle-right">
              <span class="text-btn" id="toggle-board-nodes-btn" role="button" tabindex="0">
                ${allChecked ? "Clear board" : "Check all"}
              </span>
              <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
          </button>
        </div>
        <div class="collapsible-body">
          <div class="collapsible-inner sub-fold-inner">
            <div class="node-list">
              ${board.nodes.map(n => {
                const checked = Boolean(state.paragonChecks[n.num]);
                return `
                  <button class="node-item ${checked ? "is-checked" : ""}" type="button" data-node-num="${n.num}">
                    <span class="node-left">
                      <span class="node-num">${n.num}</span>
                      <span class="node-name ${escapeHtml(n.type)}">${escapeHtml(n.name)}</span>
                    </span>
                    <span class="node-right">
                      <span class="node-type">${escapeHtml(n.type)}</span>
                      <span class="mini-check" aria-hidden="true">✓</span>
                    </span>
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        </div>
      </div>
    `;

    detail.querySelectorAll(".sub-fold[data-paragon-fold] .sub-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const foldEl = btn.closest(".sub-fold");
        const key = foldEl.dataset.paragonFold;
        const isCurrentlyCollapsed = Boolean(state.paragonFold[key]);
        state.paragonFold[key] = !isCurrentlyCollapsed;
        const nowOpen = !state.paragonFold[key];
        foldEl.classList.toggle("is-open", nowOpen);
        btn.setAttribute("aria-expanded", nowOpen ? "true" : "false");
        saveState();
      });
    });

    detail.querySelectorAll(".node-item[data-node-num]").forEach(btn => {
      btn.addEventListener("click", () => {
        const num = Number(btn.dataset.nodeNum);
        state.paragonChecks[num] = !state.paragonChecks[num];
        saveState();
        renderParagonView();
      });
    });

    const toggleAllBtn = document.getElementById("toggle-board-nodes-btn");
    if (toggleAllBtn) {
      const handleToggleAll = e => {
        e.stopPropagation();
        const nextVal = !allChecked;
        board.nodes.forEach(n => {
          state.paragonChecks[n.num] = nextVal;
        });
        saveState();
        renderParagonView();
      };
      toggleAllBtn.addEventListener("click", handleToggleAll);
      toggleAllBtn.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleToggleAll(e);
        }
      });
    }

    applyMapZoom();
  }

  function renderParagonView() {
    renderParagonTotals();
    renderParagonProgress();
    renderBoardChain();
    renderParagonMapAndDetail();
  }

  // LIGHTBOX
  function getLightboxSequence() {
    return [...DATA.paragon.boards.map(b => b.id), "overview"];
  }

  function applyLightboxZoom() {
    const img = document.getElementById("lb-image");
    const stage = document.getElementById("lb-stage");
    const vp = document.getElementById("lb-viewport");
    if (lbZoom <= 1) {
      stage.style.width = "100%";
      stage.style.height = "100%";
      img.style.width = "100%";
      img.style.height = "100%";
      img.style.maxWidth = "100%";
      img.style.maxHeight = "100%";
      vp.style.alignItems = "center";
      vp.style.justifyContent = "center";
    } else {
      stage.style.width = "auto";
      stage.style.height = "auto";
      img.style.maxWidth = "none";
      img.style.maxHeight = "none";
      img.style.height = "auto";
      img.style.width = `${Math.round(lbZoom * 100)}%`;
      vp.style.alignItems = "flex-start";
      vp.style.justifyContent = "flex-start";
    }
    document.querySelectorAll(".lb-zoom[data-lb-zoom]").forEach(b => {
      b.classList.toggle("is-active", parseFloat(b.dataset.lbZoom) === lbZoom);
    });
  }

  function openLightbox() {
    const board = getActiveBoard();
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lb-image");
    const title = document.getElementById("lightbox-title");

    if (board) {
      img.src = board.image;
      title.textContent = `${board.attachOrder}. ${board.name} — ${board.glyph} (${board.rotation})`;
    } else {
      img.src = DATA.paragon.overviewImage;
      title.textContent = "Full 5-Board Paragon Overview";
    }
    lbZoom = 1;
    applyLightboxZoom();
    lb.hidden = false;
  }

  function stepLightbox(delta) {
    const seq = getLightboxSequence();
    const idx = seq.indexOf(state.boardId);
    const nextIdx = (idx + delta + seq.length) % seq.length;
    state.boardId = seq[nextIdx];
    saveState();
    renderParagonView();
    openLightbox();
  }

  // QUICK REF VIEW
  function renderQuickRefView() {
    const q = DATA.quickRef;
    const grid = document.getElementById("quickref-grid");
    const openSkills = !state.quickRefFold.skills;
    const openBotd = !state.quickRefFold.botd;
    const openSets = !state.quickRefFold.sets;
    const openSources = !state.quickRefFold.sources;

    grid.innerHTML = `
      <article class="ref-card ${openSkills ? "is-open" : ""}" data-quickref-fold="skills">
        <button class="ref-toggle" type="button" aria-expanded="${openSkills ? "true" : "false"}">
          <h2>Active Skill Bar (Spent: 69 / 14)</h2>
          <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="collapsible-body">
          <div class="collapsible-inner ref-body-inner">
            <div class="skill-list">
              ${q.skills.map(s => `
                <div class="skill-tile">
                  <div>
                    <div class="skill-slot">${escapeHtml(s.slot)}</div>
                    <div class="skill-name">${escapeHtml(s.name)}</div>
                  </div>
                  <span class="rank-pill">Rank ${s.rank}</span>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </article>

      <article class="ref-card ${openBotd ? "is-open" : ""}" data-quickref-fold="botd">
        <button class="ref-toggle" type="button" aria-expanded="${openBotd ? "true" : "false"}">
          <h2>Book of the Dead &amp; Mercenaries</h2>
          <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="collapsible-body">
          <div class="collapsible-inner ref-body-inner">
            <ul class="tips-list">
              ${q.bookOfTheDead.map(b => `
                <li><strong>${escapeHtml(b.type)} — ${escapeHtml(b.choice)}:</strong> ${escapeHtml(b.detail)}</li>
              `).join("")}
              ${q.mercenaries.map(m => `
                <li><strong>${escapeHtml(m.role)} (${escapeHtml(m.name)}):</strong> ${escapeHtml(m.detail)}</li>
              `).join("")}
            </ul>
          </div>
        </div>
      </article>

      <article class="ref-card quickref-wide ${openSets ? "is-open" : ""}" data-quickref-fold="sets">
        <button class="ref-toggle" type="button" aria-expanded="${openSets ? "true" : "false"}">
          <h2>Horadric Talisman Set Bonuses</h2>
          <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="collapsible-body">
          <div class="collapsible-inner ref-body-inner">
            <ul class="tips-list">
              ${q.setBonuses.map(s => `
                <li>
                  <strong>${escapeHtml(s.name)}:</strong>
                  ${s.tiers.map(t => escapeHtml(t)).join(" · ")}
                </li>
              `).join("")}
            </ul>
          </div>
        </div>
      </article>

      <article class="ref-card quickref-wide ${openSources ? "is-open" : ""}" data-quickref-fold="sources">
        <button class="ref-toggle" type="button" aria-expanded="${openSources ? "true" : "false"}">
          <h2>Changelog &amp; Build Sources</h2>
          <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="collapsible-body">
          <div class="collapsible-inner ref-body-inner">
            <ul class="tips-list">
              ${q.changelog.map(item => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
            <div class="source-links">
              <a class="ext-link" href="${escapeHtml(DATA.meta.sources.mobalytics.url)}" target="_blank" rel="noopener noreferrer">
                Mobalytics S16 Guide ↗
              </a>
              <a class="ext-link" href="${escapeHtml(DATA.meta.sources.youtube.url)}" target="_blank" rel="noopener noreferrer">
                YouTube Build Video ↗
              </a>
            </div>
          </div>
        </div>
      </article>
    `;

    grid.querySelectorAll(".ref-card[data-quickref-fold] .ref-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".ref-card");
        const key = card.dataset.quickrefFold;
        const isCurrentlyCollapsed = Boolean(state.quickRefFold[key]);
        state.quickRefFold[key] = !isCurrentlyCollapsed;
        const nowOpen = !state.quickRefFold[key];
        card.classList.toggle("is-open", nowOpen);
        btn.setAttribute("aria-expanded", nowOpen ? "true" : "false");
        saveState();
      });
    });
  }

  // Drag-to-pan helper for zoomed map & lightbox
  function enableDragScroll(el) {
    let down = false;
    let startX = 0;
    let startY = 0;
    let scrollLeft = 0;
    let scrollTop = 0;

    el.addEventListener("pointerdown", e => {
      if (e.pointerType === "touch") return; // native touch scrolling works smoothly
      down = true;
      startX = e.clientX;
      startY = e.clientY;
      scrollLeft = el.scrollLeft;
      scrollTop = el.scrollTop;
    });

    window.addEventListener("pointermove", e => {
      if (!down) return;
      el.scrollLeft = scrollLeft - (e.clientX - startX);
      el.scrollTop = scrollTop - (e.clientY - startY);
    });

    window.addEventListener("pointerup", () => { down = false; });
  }

  // Wire global events
  function init() {
    document.querySelectorAll(".nav-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        state.tab = btn.dataset.tab;
        saveState();
        renderTabs();
      });
    });

    document.querySelectorAll("#gear-filter-pills .filter-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        state.gearFilter = btn.dataset.filter;
        saveState();
        renderFilterPills();
      });
    });

    document.querySelectorAll(".section-toggle[data-section]").forEach(btn => {
      btn.addEventListener("click", () => {
        const sec = btn.dataset.section;
        const wrap = btn.closest(".collapsible-section");
        const nextCollapsed = !state.collapsedSections[sec];
        state.collapsedSections[sec] = nextCollapsed;
        const nowOpen = !nextCollapsed;
        wrap.classList.toggle("is-open", nowOpen);
        btn.setAttribute("aria-expanded", nowOpen ? "true" : "false");
        saveState();
      });
    });

    document.getElementById("toggle-all-gear-btn").addEventListener("click", () => {
      const variant = getActiveVariant();
      const keys = getVisibleCardKeys(variant);
      const anyOpen = keys.some(k => Boolean(state.expandedCards[k]));
      const targetOpen = !anyOpen;

      if (targetOpen) {
        if (state.gearFilter !== "talisman") state.collapsedSections.gear = false;
        if (state.gearFilter !== "gear") state.collapsedSections.talisman = false;
      }

      keys.forEach(k => {
        state.expandedCards[k] = targetOpen;
      });
      saveState();

      renderFilterPills();
      document.querySelectorAll(".gear-card[data-card-key]").forEach(card => {
        if (keys.includes(card.dataset.cardKey)) {
          card.classList.toggle("is-open", targetOpen);
          card.querySelector(".card-head").setAttribute("aria-expanded", targetOpen ? "true" : "false");
        }
      });
      updateToggleAllGearBtn();
    });

    document.getElementById("reset-gear-btn").addEventListener("click", () => {
      const prefix = `${state.variantId}:`;
      Object.keys(state.gearChecks).forEach(k => {
        if (k.startsWith(prefix)) delete state.gearChecks[k];
      });
      saveState();
      renderGearView();
    });

    document.getElementById("reset-paragon-btn").addEventListener("click", () => {
      state.paragonChecks = {};
      saveState();
      renderParagonView();
    });

    document.querySelectorAll(".map-toolbar .zoom-btn[data-zoom]").forEach(btn => {
      btn.addEventListener("click", () => {
        mapZoom = parseFloat(btn.dataset.zoom);
        applyMapZoom();
      });
    });

    document.getElementById("open-lightbox-btn").addEventListener("click", openLightbox);
    document.getElementById("paragon-image").addEventListener("click", () => {
      if (mapZoom === 1) openLightbox();
    });

    document.getElementById("lb-close").addEventListener("click", () => {
      document.getElementById("lightbox").hidden = true;
    });
    document.getElementById("lb-prev").addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lb-next").addEventListener("click", () => stepLightbox(1));

    document.querySelectorAll(".lb-zoom[data-lb-zoom]").forEach(btn => {
      btn.addEventListener("click", () => {
        lbZoom = parseFloat(btn.dataset.lbZoom);
        applyLightboxZoom();
      });
    });

    document.addEventListener("keydown", e => {
      const lb = document.getElementById("lightbox");
      if (lb.hidden) return;
      if (e.key === "Escape") lb.hidden = true;
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });

    enableDragScroll(document.getElementById("map-viewport"));
    enableDragScroll(document.getElementById("lb-viewport"));

    renderTabs();
    renderGearView();
    renderParagonView();
    renderQuickRefView();
  }

  init();
})();
