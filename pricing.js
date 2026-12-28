/* ==========================================================================
   VICTOR GBAYESOLA — STUDIO PRICING & LIVE SCOPE BUILDER
   Edit prices, descriptions, or deliverables in PRICING_CATALOG below.
   ========================================================================== */

const WEB3FORMS_ACCESS_KEY = 'ea67b861-2575-4929-b9fb-6a5f0279fc51';

const PRICING_CATALOG = [
  /* ── 01 / PRODUCT & UX SPRINTS (One-Time Packages) ── */
  {
    id: 'ux-audit',
    category: 'sprints',
    name: 'UX Audit & Funnel Diagnostic',
    tagline: 'Pinpoint friction, drop-off, and quick conversion wins.',
    usd: 550,
    ngn: 350000,
    billing: 'one-time',
    timelineLabel: '1–2 wks',
    weeksMin: 1,
    weeksMax: 2,
    featured: false,
    badge: '',
    features: [
      'Heuristic UX & usability teardown',
      'Behavioral drop-off analysis',
      'Annotated Figma fix recommendations',
      'Recorded Loom walkthrough & priority roadmap'
    ]
  },
  {
    id: 'mvp-sprint',
    category: 'sprints',
    name: '0→1 MVP Product Sprint',
    tagline: 'Turn your product idea into a shippable, investor-ready app.',
    usd: 1800,
    ngn: 1250000,
    billing: 'one-time',
    timelineLabel: '3–4 wks',
    weeksMin: 3,
    weeksMax: 4,
    featured: true,
    badge: 'MOST POPULAR',
    features: [
      'User flows & information architecture',
      'High-fidelity UI (up to 15 screens)',
      'Scalable Figma component tokens',
      'Interactive clickable prototype'
    ]
  },
  {
    id: 'full-product',
    category: 'sprints',
    name: 'Full Product & Design System',
    tagline: 'End-to-end platform architecture built to scale smoothly.',
    usd: 3400,
    ngn: 2400000,
    billing: 'one-time',
    timelineLabel: '5–6 wks',
    weeksMin: 5,
    weeksMax: 6,
    featured: false,
    badge: '',
    features: [
      'End-to-end UX research & architecture',
      '30+ responsive web/mobile screens',
      'Multi-theme Figma token library',
      'Engineering specs & QA handoff'
    ]
  },

  /* ── 02 / VENTURE & MONTHLY RETAINERS ── */
  {
    id: 'design-partner',
    category: 'retainers',
    name: 'Dedicated Product Partner',
    tagline: 'Embedded senior design velocity across weekly sprints.',
    usd: 2200,
    ngn: 1500000,
    billing: 'monthly',
    timelineLabel: 'Ongoing',
    weeksMin: 0,
    weeksMax: 0,
    featured: true,
    badge: 'POPULAR',
    features: [
      'Continuous weekly design sprints',
      'Weekly founder & product strategy syncs',
      'Figma systems & frontend polish',
      'Pause or cancel anytime'
    ]
  },
  {
    id: 'advisory-retainer',
    category: 'retainers',
    name: 'Advisory & Systems Support',
    tagline: 'Strategic reviews and system governance without full-time overhead.',
    usd: 950,
    ngn: 650000,
    billing: 'monthly',
    timelineLabel: 'Ongoing',
    weeksMin: 0,
    weeksMax: 0,
    featured: false,
    badge: '',
    features: [
      'Async UX & conversion design reviews',
      'Design system token governance',
      'Funnel optimization experiments',
      'Bi-weekly leadership calls'
    ]
  },

  /* ── 03 / MODULAR DELIVERABLES (A-La-Carte & Per-Unit) ── */
  {
    id: 'pitch-deck',
    category: 'modular',
    name: 'Investor Pitch Deck',
    desc: 'Narrative structure, financial data viz, and custom slide design built to close seed rounds.',
    usd: 65,
    ngn: 45000,
    billing: 'one-time',
    perUnit: true,
    unitLabel: 'slide',
    defaultQty: 10,
    minQty: 1,
    maxQty: 40,
    timelineLabel: '1–2 wks',
    weeksMin: 1,
    weeksMax: 2
  },
  {
    id: 'landing-page',
    category: 'modular',
    name: 'High-Converting Landing Page',
    desc: 'Conversion wireframe, high-fidelity Figma design, and responsive production build.',
    usd: 750,
    ngn: 500000,
    billing: 'one-time',
    timelineLabel: '1–2 wks',
    weeksMin: 1,
    weeksMax: 2
  },
  {
    id: 'interactive-prototype',
    category: 'modular',
    name: 'Interactive Figma Prototype',
    desc: 'Clickable user-testing or investor demo prototype with realistic micro-interactions.',
    usd: 500,
    ngn: 350000,
    billing: 'one-time',
    timelineLabel: '1 wk',
    weeksMin: 1,
    weeksMax: 1
  },
  {
    id: 'design-tokens',
    category: 'modular',
    name: 'Design System Token Library',
    desc: 'Figma variables, color/type scales, and accessible core UI component kit.',
    usd: 900,
    ngn: 620000,
    billing: 'one-time',
    timelineLabel: '2 wks',
    weeksMin: 2,
    weeksMax: 2
  },
  {
    id: 'brand-kit',
    category: 'modular',
    name: 'Brand Identity Kit',
    desc: 'Logo system, typography & color direction, and concise brand usage guidelines.',
    usd: 850,
    ngn: 580000,
    billing: 'one-time',
    timelineLabel: '2 wks',
    weeksMin: 2,
    weeksMax: 2
  },
  {
    id: 'frontend-build',
    category: 'modular',
    name: 'Frontend Build (HTML / React / Webflow)',
    desc: 'Pixel-perfect responsive implementation with GSAP motion and SEO setup.',
    usd: 1100,
    ngn: 750000,
    billing: 'one-time',
    timelineLabel: '2 wks',
    weeksMin: 2,
    weeksMax: 2
  }
];

const PR_SECTIONS = [
  { key: 'sprints', num: '01', eyebrow: 'SYSTEMS & SPRINTS', title: 'Product & UX Sprints', subtitle: 'Fixed-scope engagements with clear deliverables and timelines.' },
  { key: 'retainers', num: '02', eyebrow: 'RETAINERS', title: 'Venture & Monthly Retainers', subtitle: 'Ongoing product design capacity for fast-moving teams.' },
  { key: 'modular', num: '03', eyebrow: 'DELIVERABLES', title: 'Modular Add-Ons', subtitle: 'Pair standalone deliverables with a sprint or book them directly.' }
];

document.addEventListener('DOMContentLoaded', () => {
  const catalogEl = document.getElementById('pr-catalog');
  if (!catalogEl) return;

  const state = {
    currency: 'USD',
    category: 'all',
    query: '',
    scope: new Map(), // id -> qty
    formOpen: false,
    drawerOpen: false
  };

  // DOM References
  const filterBtns = document.querySelectorAll('.pr-filter-btn');
  const currencyBtns = document.querySelectorAll('.pr-curr-btn');
  const searchInput = document.getElementById('pr-search-input');
  const searchClear = document.getElementById('pr-search-clear');

  const ledgerItemsEl = document.getElementById('pr-ledger-items');
  const ledgerCountEl = document.getElementById('pr-ledger-count');
  const ledgerTimelineEl = document.getElementById('pr-ledger-timeline');
  const ledgerOneTimeRow = document.getElementById('pr-onetime-row');
  const ledgerOneTimeEl = document.getElementById('pr-onetime-total');
  const ledgerMonthlyRow = document.getElementById('pr-monthly-row');
  const ledgerMonthlyEl = document.getElementById('pr-monthly-total');
  const ledgerClearBtn = document.getElementById('pr-ledger-clear');
  const requestToggleBtn = document.getElementById('pr-request-toggle');
  const printBtn = document.getElementById('pr-print-btn');
  const quoteForm = document.getElementById('pr-quote-form');
  const quoteStatus = document.getElementById('pr-quote-status');
  const quoteSubmitBtn = document.getElementById('pr-quote-submit');
  const printDateEl = document.getElementById('pr-print-date');

  const mobileBar = document.getElementById('pr-mobile-bar');
  const mobileBarToggle = document.getElementById('pr-mobile-bar-toggle');
  const mobileBarCount = document.getElementById('pr-mobile-count');
  const mobileBarTotal = document.getElementById('pr-mobile-total');
  const drawerCloseBtn = document.getElementById('pr-drawer-close');
  const drawerBackdrop = document.getElementById('pr-drawer-backdrop');
  const ledgerCol = document.getElementById('pr-ledger-col');

  if (printDateEl) {
    printDateEl.textContent = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  // Helpers
  const esc = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const getItem = (id) => PRICING_CATALOG.find((item) => item.id === id);

  const unitPrice = (item) => (state.currency === 'NGN' ? item.ngn : item.usd);

  const formatMoney = (amount) => {
    const symbol = state.currency === 'NGN' ? '₦' : '$';
    return `${symbol}${Math.round(amount).toLocaleString('en-US')}`;
  };

  const clampQty = (item, qty) => {
    const min = item.minQty || 1;
    const max = item.maxQty || 99;
    return Math.max(min, Math.min(max, qty));
  };

  const matchesFilter = (item) => {
    if (state.category !== 'all' && item.category !== state.category) return false;
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    const haystack = [
      item.name,
      item.tagline || '',
      item.desc || '',
      item.category,
      ...(item.features || [])
    ].join(' ').toLowerCase();
    return haystack.includes(q);
  };

  const computeTotals = () => {
    let oneTime = 0;
    let monthly = 0;
    let weeksMin = 0;
    let weeksMax = 0;
    let hasMonthly = false;
    let itemCount = 0;

    state.scope.forEach((qty, id) => {
      const item = getItem(id);
      if (!item) return;
      itemCount += 1;
      const line = unitPrice(item) * qty;
      if (item.billing === 'monthly') {
        monthly += line;
        hasMonthly = true;
      } else {
        oneTime += line;
        weeksMin += item.weeksMin || 0;
        weeksMax += item.weeksMax || 0;
      }
    });

    let timeline = 'Select items';
    if (weeksMax > 0 && hasMonthly) {
      timeline = weeksMin === weeksMax
        ? `~${weeksMax} wk + ongoing`
        : `~${weeksMin}–${weeksMax} wks + ongoing`;
    } else if (weeksMax > 0) {
      timeline = weeksMin === weeksMax
        ? `~${weeksMax} week${weeksMax > 1 ? 's' : ''}`
        : `~${weeksMin}–${weeksMax} weeks`;
    } else if (hasMonthly) {
      timeline = 'Ongoing monthly';
    }

    return { oneTime, monthly, hasMonthly, timeline, itemCount };
  };

  // Render Catalog
  const renderCardActions = (item) => {
    const qty = state.scope.get(item.id);
    if (qty) {
      if (item.perUnit) {
        return `
          <div class="pr-stepper" data-stepper-id="${item.id}">
            <button type="button" class="pr-step-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease ${esc(item.unitLabel)}s">−</button>
            <span class="pr-step-val">${qty} ${esc(item.unitLabel)}${qty === 1 ? '' : 's'}</span>
            <button type="button" class="pr-step-btn" data-action="inc" data-id="${item.id}" aria-label="Increase ${esc(item.unitLabel)}s">+</button>
          </div>
        `;
      }
      return `
        <button type="button" class="pr-add-btn is-added" data-action="remove" data-id="${item.id}">
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 8.5 3.2 3.2L13 5"/></svg>
          <span>Added to Scope</span>
        </button>
      `;
    }

    const label = item.category === 'modular'
      ? (item.perUnit ? `+ Add (${item.defaultQty} ${item.unitLabel}s)` : '+ Add')
      : (item.category === 'retainers' ? 'Select Plan' : 'Select Sprint');

    return `
      <button type="button" class="pr-add-btn ${item.featured ? 'pr-add-btn--featured' : ''}" data-action="add" data-id="${item.id}">
        <span>${esc(label)}</span>
        ${item.category !== 'modular' ? '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h9.5M8.5 4l4 4-4 4"/></svg>' : ''}
      </button>
    `;
  };

  const renderCatalog = () => {
    let totalRendered = 0;
    const html = PR_SECTIONS.map((section) => {
      const items = PRICING_CATALOG.filter((item) => item.category === section.key && matchesFilter(item));
      if (!items.length) return '';
      totalRendered += items.length;

      let bodyHtml = '';
      if (section.key === 'sprints' || section.key === 'retainers') {
        const gridClass = section.key === 'sprints' ? 'pr-sprint-grid' : 'pr-retainer-grid';
        bodyHtml = `<div class="${gridClass}">${items.map((item) => {
          const isSelected = state.scope.has(item.id);
          return `
            <article class="pr-card ${item.featured ? 'pr-card--featured' : ''} ${isSelected ? 'is-selected' : ''}" data-card-id="${item.id}">
              <div class="pr-card-top">
                <div class="pr-card-eyebrow-row">
                  <span class="pr-card-timeline">${esc(item.timelineLabel)}</span>
                  ${item.badge ? `<span class="pr-badge">${esc(item.badge)}</span>` : ''}
                </div>
                <h3 class="pr-card-name">${esc(item.name)}</h3>
                <div class="pr-card-price-row">
                  <span class="pr-price">${formatMoney(unitPrice(item))}</span>
                  ${item.billing === 'monthly' ? '<span class="pr-price-suffix">/ month</span>' : '<span class="pr-price-suffix">fixed</span>'}
                </div>
                <p class="pr-card-tagline">${esc(item.tagline)}</p>
              </div>
              <ul class="pr-feature-list">
                ${item.features.map((f) => `
                  <li>
                    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 8.5 3.2 3.2L13 5"/></svg>
                    <span>${esc(f)}</span>
                  </li>
                `).join('')}
              </ul>
              <div class="pr-card-footer">
                ${renderCardActions(item)}
              </div>
            </article>
          `;
        }).join('')}</div>`;
      } else {
        bodyHtml = `<div class="pr-modular-list">${items.map((item) => {
          const isSelected = state.scope.has(item.id);
          return `
            <div class="pr-modular-row ${isSelected ? 'is-selected' : ''}" data-card-id="${item.id}">
              <div class="pr-mod-info">
                <div class="pr-mod-title-row">
                  <h3 class="pr-mod-name">${esc(item.name)}</h3>
                  <span class="pr-mod-time">${esc(item.timelineLabel)}</span>
                </div>
                <p class="pr-mod-desc">${esc(item.desc)}</p>
              </div>
              <div class="pr-mod-right">
                <div class="pr-mod-price">
                  ${formatMoney(unitPrice(item))}${item.perUnit ? ` <span>/ ${esc(item.unitLabel)}</span>` : ''}
                </div>
                ${renderCardActions(item)}
              </div>
            </div>
          `;
        }).join('')}</div>`;
      }

      return `
        <section class="pr-section" id="pr-${section.key}">
          <div class="pr-section-head">
            <span class="pr-section-eyebrow">${section.num} / ${section.eyebrow}</span>
            <h2 class="pr-section-title">${esc(section.title)}</h2>
            <p class="pr-section-sub">${esc(section.subtitle)}</p>
          </div>
          ${bodyHtml}
        </section>
      `;
    }).join('');

    if (totalRendered === 0) {
      catalogEl.innerHTML = `
        <div class="pr-empty-search">
          <p class="pr-empty-title">No services match “${esc(state.query.trim())}”.</p>
          <p class="pr-empty-sub">Try clearing your search or switching back to all engagements.</p>
          <button type="button" class="tof-pill-dark" id="pr-reset-filters">Reset Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById('pr-reset-filters');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.category = 'all';
          state.query = '';
          if (searchInput) searchInput.value = '';
          if (searchClear) searchClear.style.display = 'none';
          filterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.filter === 'all'));
          renderAll();
        });
      }
      return;
    }

    catalogEl.innerHTML = html;
  };

  // Render Live Obsidian Scope Ledger + Mobile Bar
  const renderLedger = () => {
    const { oneTime, monthly, hasMonthly, timeline, itemCount } = computeTotals();

    if (ledgerCountEl) {
      ledgerCountEl.textContent = `${itemCount} item${itemCount === 1 ? '' : 's'}`;
    }
    if (ledgerTimelineEl) {
      ledgerTimelineEl.textContent = timeline;
    }
    if (ledgerClearBtn) {
      ledgerClearBtn.style.display = itemCount > 0 ? 'inline-flex' : 'none';
    }

    if (itemCount === 0) {
      ledgerItemsEl.innerHTML = `
        <div class="pr-ledger-empty">
          <p class="pr-ledger-empty-title">Your scope is empty</p>
          <p class="pr-ledger-empty-sub">Select a sprint, retainer, or modular deliverable to build a live estimate and timeline.</p>
        </div>
      `;
      if (state.formOpen) {
        state.formOpen = false;
        if (quoteForm) quoteForm.hidden = true;
        if (requestToggleBtn) requestToggleBtn.hidden = false;
      }
    } else {
      const rows = [];
      state.scope.forEach((qty, id) => {
        const item = getItem(id);
        if (!item) return;
        const line = unitPrice(item) * qty;
        rows.push(`
          <div class="pr-ledger-item">
            <div class="pr-ledger-item-top">
              <div>
                <p class="pr-ledger-item-name">${esc(item.name)}</p>
                <span class="pr-ledger-item-meta">
                  ${item.billing === 'monthly' ? 'MONTHLY RETAINER' : (item.perUnit ? `${qty} ${esc(item.unitLabel)}${qty === 1 ? '' : 's'} × ${formatMoney(unitPrice(item))}` : esc(item.timelineLabel))}
                </span>
              </div>
              <div class="pr-ledger-item-right">
                <span class="pr-ledger-item-price">${formatMoney(line)}${item.billing === 'monthly' ? '/mo' : ''}</span>
                <button type="button" class="pr-remove-btn" data-action="remove" data-id="${item.id}" aria-label="Remove ${esc(item.name)}">&times;</button>
              </div>
            </div>
            ${item.perUnit ? `
              <div class="pr-ledger-stepper">
                <button type="button" class="pr-step-btn pr-step-btn--dark" data-action="dec" data-id="${item.id}" aria-label="Decrease ${esc(item.unitLabel)}s">−</button>
                <span class="pr-step-val">${qty} ${esc(item.unitLabel)}${qty === 1 ? '' : 's'}</span>
                <button type="button" class="pr-step-btn pr-step-btn--dark" data-action="inc" data-id="${item.id}" aria-label="Increase ${esc(item.unitLabel)}s">+</button>
              </div>
            ` : ''}
          </div>
        `);
      });
      ledgerItemsEl.innerHTML = rows.join('');
    }

    // Totals
    if (ledgerOneTimeRow && ledgerOneTimeEl) {
      ledgerOneTimeRow.style.display = (oneTime > 0 || itemCount === 0) ? 'flex' : 'none';
      ledgerOneTimeEl.textContent = formatMoney(oneTime);
    }
    if (ledgerMonthlyRow && ledgerMonthlyEl) {
      ledgerMonthlyRow.style.display = hasMonthly ? 'flex' : 'none';
      ledgerMonthlyEl.textContent = `${formatMoney(monthly)} / mo`;
    }

    // Action button states
    if (requestToggleBtn) {
      requestToggleBtn.disabled = itemCount === 0;
    }
    if (printBtn) {
      printBtn.disabled = itemCount === 0;
    }

    // Mobile Bottom Bar
    if (mobileBar && mobileBarCount && mobileBarTotal) {
      mobileBarCount.textContent = `${itemCount} item${itemCount === 1 ? '' : 's'}`;
      if (itemCount === 0) {
        mobileBarTotal.textContent = 'Build Scope';
      } else if (oneTime > 0 && hasMonthly) {
        mobileBarTotal.textContent = `${formatMoney(oneTime)} + ${formatMoney(monthly)}/mo`;
      } else if (hasMonthly) {
        mobileBarTotal.textContent = `${formatMoney(monthly)}/mo`;
      } else {
        mobileBarTotal.textContent = formatMoney(oneTime);
      }
      mobileBar.classList.toggle('has-items', itemCount > 0);
    }
  };

  const renderAll = () => {
    renderCatalog();
    renderLedger();
  };

  // Scope Actions (Event Delegation for Catalog + Ledger)
  const handleActionClick = (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    const item = getItem(id);
    if (!item) return;

    if (action === 'add') {
      state.scope.set(id, item.perUnit ? item.defaultQty : 1);
    } else if (action === 'remove') {
      state.scope.delete(id);
    } else if (action === 'inc') {
      const next = clampQty(item, (state.scope.get(id) || item.defaultQty || 1) + 1);
      state.scope.set(id, next);
    } else if (action === 'dec') {
      const current = state.scope.get(id) || item.defaultQty || 1;
      if (current <= (item.minQty || 1)) {
        state.scope.delete(id);
      } else {
        state.scope.set(id, current - 1);
      }
    }

    // Clear previous success banner when modifying scope
    if (quoteStatus) {
      quoteStatus.style.display = 'none';
    }
    renderAll();
  };

  catalogEl.addEventListener('click', handleActionClick);
  ledgerItemsEl.addEventListener('click', handleActionClick);

  // Filter Pills
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderCatalog();
    });
  });

  // Currency Toggle
  currencyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.currency;
      if (next !== 'USD' && next !== 'NGN') return;
      state.currency = next;
      currencyBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderAll();
    });
  });

  // Live Search
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      if (searchClear) searchClear.style.display = state.query ? 'inline-flex' : 'none';
      renderCatalog();
    });
  }
  if (searchClear) {
    searchClear.addEventListener('click', () => {
      state.query = '';
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      searchClear.style.display = 'none';
      renderCatalog();
    });
  }

  // Clear Scope
  if (ledgerClearBtn) {
    ledgerClearBtn.addEventListener('click', () => {
      state.scope.clear();
      if (quoteStatus) quoteStatus.style.display = 'none';
      renderAll();
    });
  }

  // Toggle Inline Web3Forms Quote Form
  if (requestToggleBtn && quoteForm) {
    requestToggleBtn.addEventListener('click', () => {
      if (state.scope.size === 0) return;
      state.formOpen = true;
      quoteForm.hidden = false;
      requestToggleBtn.hidden = true;
      const nameInput = document.getElementById('pr-client-name');
      if (nameInput) nameInput.focus();
    });
  }

  // Submit Compiled Scope to Web3Forms
  if (quoteForm) {
    quoteForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('pr-client-name')?.value.trim() || '';
      const email = document.getElementById('pr-client-email')?.value.trim() || '';
      const notes = document.getElementById('pr-client-notes')?.value.trim() || '';

      if (!name || !email) {
        showQuoteStatus('error', 'Please enter your name and email address.');
        return;
      }

      const { oneTime, monthly, hasMonthly, timeline } = computeTotals();
      const lineItems = [];
      state.scope.forEach((qty, id) => {
        const item = getItem(id);
        if (!item) return;
        const lineTotal = formatMoney(unitPrice(item) * qty);
        if (item.perUnit) {
          lineItems.push(`- ${item.name} (${qty} ${item.unitLabel}${qty === 1 ? '' : 's'} × ${formatMoney(unitPrice(item))}) = ${lineTotal}`);
        } else if (item.billing === 'monthly') {
          lineItems.push(`- ${item.name} [Monthly] = ${lineTotal}/mo`);
        } else {
          lineItems.push(`- ${item.name} [${item.timelineLabel}] = ${lineTotal}`);
        }
      });

      const summaryMessage = [
        `Currency: ${state.currency}`,
        `Estimated Timeline: ${timeline}`,
        oneTime > 0 ? `One-Time Estimate: ${formatMoney(oneTime)}` : '',
        hasMonthly ? `Monthly Retainer Estimate: ${formatMoney(monthly)}/mo` : '',
        '',
        'Selected Scope Items:',
        ...lineItems,
        notes ? `\nProject Notes:\n${notes}` : ''
      ].filter(Boolean).join('\n');

      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append('subject', `New Scope Request (${state.currency}) — ${name}`);
      formData.append('from_name', 'Portfolio Pricing Builder');
      formData.append('name', name);
      formData.append('email', email);
      formData.append('message', summaryMessage);

      const originalText = quoteSubmitBtn ? quoteSubmitBtn.textContent : 'Submit Scope Request';
      if (quoteSubmitBtn) {
        quoteSubmitBtn.disabled = true;
        quoteSubmitBtn.textContent = 'Sending...';
      }

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' }
        });
        const data = await res.json();
        if (res.ok && data.success) {
          showQuoteStatus('success', '✓ Scope request sent! Victor will reply with a tailored proposal within 24 hours.');
          quoteForm.reset();
        } else {
          showQuoteStatus('error', data.message || 'Unable to send right now. Please email gbayesolavictor@gmail.com directly.');
        }
      } catch (err) {
        showQuoteStatus('error', 'Network error. Please email gbayesolavictor@gmail.com directly.');
      } finally {
        if (quoteSubmitBtn) {
          quoteSubmitBtn.disabled = false;
          quoteSubmitBtn.textContent = originalText;
        }
      }
    });
  }

  function showQuoteStatus(type, msg) {
    if (!quoteStatus) return;
    quoteStatus.className = `pr-quote-status is-${type}`;
    quoteStatus.textContent = msg;
    quoteStatus.style.display = 'block';
  }

  // Print / Download PDF Quote
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      if (state.scope.size === 0) return;
      window.print();
    });
  }

  // Mobile Drawer Open/Close
  const setDrawerOpen = (open) => {
    state.drawerOpen = open;
    if (ledgerCol) ledgerCol.classList.toggle('is-open', open);
    if (drawerBackdrop) drawerBackdrop.classList.toggle('is-open', open);
    document.body.classList.toggle('pr-drawer-locked', open);
  };

  if (mobileBarToggle) {
    mobileBarToggle.addEventListener('click', () => setDrawerOpen(true));
  }
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', () => setDrawerOpen(false));
  }
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.drawerOpen) setDrawerOpen(false);
  });

  // Initial Paint
  renderAll();
});
