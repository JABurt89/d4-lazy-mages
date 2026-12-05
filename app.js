(function () {
  "use strict";

  const DATA = window.BUILD_DATA;
  const STORAGE_KEY = "d4_lazy_mages_s16_v1";

  const state = loadState();
  let mapZoom = 1;
  let lbZoom = 1;

  function loadState() {
    const defaults = {
      tab: "gear",
      variantId: "shadow-basic",
      gearFilter: "all",
      boardId: "starter",
      gearChecks: {},
      paragonChecks: {}
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return Object.assign({}, defaults, parsed);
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
    document.documentElement.setAttribute("data-element", element === "cold" ? "cold" : "shadow");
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
      });
    });
  }

  function renderFilterPills() {
    document.querySelectorAll("#gear-filter-pills .filter-pill").forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.filter === state.gearFilter);
    });
    document.getElementById("gear-section-wrap").hidden = state.gearFilter === "talisman";
    document.getElementById("talisman-section-wrap").hidden = state.gearFilter === "gear";
  }

  function buildCardHtml(item, groupKey, variantId) {
    const checkKey = `${variantId}:${groupKey}:${item.priority}`;
    const checked = Boolean(state.gearChecks[checkKey]);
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
      <article class="gear-card ${checked ? "is-checked" : ""}" data-rarity="${escapeHtml(item.rarity)}">
        <div class="card-head">
          <div class="card-title-wrap">
            <span class="prio-badge">#${item.priority}</span>
            <div class="card-title-meta">
              <div class="slot-row">
                <span class="slot-label">${escapeHtml(item.slot)}</span>
                <span class="rarity-tag ${escapeHtml(item.rarity)}">${escapeHtml(rarityLabel)}</span>
              </div>
              <h3 class="item-name ${escapeHtml(item.rarity)}">${escapeHtml(item.name)}</h3>
            </div>
          </div>
          <button class="check-btn ${checked ? "is-checked" : ""}" type="button"
                  data-check-key="${escapeHtml(checkKey)}"
                  aria-label="Mark ${escapeHtml(item.name)} as acquired"
                  aria-pressed="${checked ? "true" : "false"}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>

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

    document.querySelectorAll(".check-btn[data-check-key]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.checkKey;
        state.gearChecks[key] = !state.gearChecks[key];
        saveState();
        renderGearView();
      });
    });

    renderGearProgress(variant);
  }

  // PARAGON VIEW
  function renderParagonTotals() {
    const t = DATA.paragon.totals;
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
      img.src = DATA.paragon.overviewImage;
      img.alt = "Full 5-Board Paragon Grid Overview";
      badges.innerHTML = `
        <span class="map-badge accent">All 5 Boards</span>
        <span class="map-badge">2 × 3 Grid Layout</span>
      `;
      detail.innerHTML = `
        <div class="spec-grid">
          <div class="spec-tile is-highlight">
            <div class="k">Attach Order</div>
            <div class="v">1 → 2 → 3 → 5 → 4</div>
          </div>
          <div class="spec-tile">
            <div class="k">Total Points</div>
            <div class="v">${DATA.paragon.totals.points} Spent</div>
          </div>
        </div>
        <ul class="path-notes">
          <li><strong>Starter (North)</strong> → <strong>Cult Leader (East)</strong> → <strong>Wither (South)</strong> → <strong>Bloodbath (South)</strong> → <strong>Scent of Death</strong>.</li>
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

      <ul class="path-notes">
        ${board.pathNotes.map(note => `<li>${escapeHtml(note)}</li>`).join("")}
      </ul>

      <div class="nodes-head">
        <h3>Leveling Path (${boardChecked}/${board.nodes.length})</h3>
        <button class="text-btn" id="toggle-board-nodes-btn" type="button">
          ${allChecked ? "Clear board" : "Check all"}
        </button>
      </div>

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
    `;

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
      toggleAllBtn.addEventListener("click", () => {
        const nextVal = !allChecked;
        board.nodes.forEach(n => {
          state.paragonChecks[n.num] = nextVal;
        });
        saveState();
        renderParagonView();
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
    grid.innerHTML = `
      <article class="ref-card">
        <h2>Active Skill Bar (S16 Basic Variants)</h2>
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
      </article>

      <article class="ref-card">
        <h2>Prime Evil Powers</h2>
        <ul class="tips-list">
          ${q.primeEvilPowers.map(p => `
            <li><strong>${escapeHtml(p.name)}</strong> — ${escapeHtml(p.note)}</li>
          `).join("")}
        </ul>
        <div class="source-links">
          <a class="ext-link" href="${escapeHtml(DATA.meta.sources.mobalytics.url)}" target="_blank" rel="noopener noreferrer">
            Mobalytics S16 Guide ↗
          </a>
          <a class="ext-link" href="${escapeHtml(DATA.meta.sources.youtube.url)}" target="_blank" rel="noopener noreferrer">
            S15 Video Guide ↗
          </a>
        </div>
      </article>

      <article class="ref-card quickref-wide">
        <h2>Key Notes &amp; Creator Tips</h2>
        <ul class="tips-list">
          ${q.creatorTips.map(tip => `<li>${escapeHtml(tip)}</li>`).join("")}
        </ul>

        <details class="s15-details">
          <summary>${escapeHtml(q.s15VideoNotes.title)}</summary>
          <p>${escapeHtml(q.s15VideoNotes.summary)}</p>
          <p><strong>Book of the Dead:</strong> ${escapeHtml(q.s15VideoNotes.bookOfTheDead)}</p>
          <p><strong>Mercenaries:</strong> ${escapeHtml(q.s15VideoNotes.mercenaries)}</p>
        </details>
      </article>
    `;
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
