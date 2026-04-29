/* =============================================
   MATERIA — app.js
   ============================================= */

(function() {
  'use strict';

  // ── State ──
  let activeColor    = 'all';
  let activeCategory = 'all';
  let searchQuery    = '';
  let viewMode       = 'grid';  // 'grid' | 'list'
  let palette        = [];      // 選択済み素材（最大8）

  // ── DOM refs ──
  const mainArea       = document.getElementById('mainArea');
  const colorNav       = document.getElementById('colorNav');
  const catFilters     = document.getElementById('catFilters');
  const searchInput    = document.getElementById('searchInput');
  const viewGridBtn    = document.getElementById('viewGrid');
  const viewListBtn    = document.getElementById('viewList');
  const totalCount     = document.getElementById('totalCount');
  const toast          = document.getElementById('toast');
  const modal          = document.getElementById('modal');
  const modalBackdrop  = document.getElementById('modalBackdrop');
  const paletteBar     = document.getElementById('paletteBar');
  const paletteSwatches= document.getElementById('paletteSwatches');
  const paletteClear   = document.getElementById('paletteClear');

  // ── Init ──
  function init() {
    buildColorNav();
    buildCatFilters();
    render();
    bindEvents();
  }

  // ── Color nav ──
  function buildColorNav() {
    const allBtn = document.createElement('button');
    allBtn.className = 'color-nav-item active';
    allBtn.dataset.color = 'all';
    allBtn.innerHTML = `
      <span class="nav-swatch" style="background:linear-gradient(135deg,#fff 30%,#555 70%)"></span>
      <span>すべて</span>
      <span class="nav-count">${MATERIALS.length}</span>`;
    colorNav.appendChild(allBtn);

    COLOR_GROUPS.forEach(g => {
      const count = MATERIALS.filter(m => m.color === g.key).length;
      if (count === 0) return;
      const btn = document.createElement('button');
      btn.className = 'color-nav-item';
      btn.dataset.color = g.key;
      btn.innerHTML = `
        <span class="nav-swatch" style="background:${g.hex}"></span>
        <span>${g.label}</span>
        <span class="nav-count">${count}</span>`;
      colorNav.appendChild(btn);
    });

    colorNav.addEventListener('click', e => {
      const btn = e.target.closest('.color-nav-item');
      if (!btn) return;
      colorNav.querySelectorAll('.color-nav-item').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeColor = btn.dataset.color;
      render();
    });
  }

  // ── Category filters ──
  function buildCatFilters() {
    const categories = ['all', ...new Set(MATERIALS.map(m => m.category))].sort();
    catFilters.innerHTML = '';
    categories.forEach(cat => {
      const btn = document.createElement('button');
      btn.className = 'cat-filter' + (cat === 'all' ? ' active' : '');
      btn.dataset.cat = cat;
      btn.textContent = cat === 'all' ? 'すべて' : cat;
      catFilters.appendChild(btn);
    });
    catFilters.addEventListener('click', e => {
      const btn = e.target.closest('.cat-filter');
      if (!btn) return;
      catFilters.querySelectorAll('.cat-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.cat;
      render();
    });
  }

  // ── Filter ──
  function getFiltered() {
    return MATERIALS.filter(m => {
      const matchColor = activeColor === 'all' || m.color === activeColor;
      const matchCat   = activeCategory === 'all' || m.category === activeCategory;
      const q          = searchQuery.toLowerCase();
      const matchSearch = !q || m.name.includes(q) || m.maker.includes(q) ||
                          m.category.includes(q) || m.material.includes(q) ||
                          m.color.toLowerCase().includes(q);
      return matchColor && matchCat && matchSearch;
    });
  }

  // ── Render ──
  function render() {
    const items = getFiltered();
    totalCount.textContent = items.length;
    mainArea.innerHTML = '';

    // Group by color
    let groups = [];
    if (activeColor === 'all') {
      COLOR_GROUPS.forEach(g => {
        const gi = items.filter(m => m.color === g.key);
        if (gi.length > 0) groups.push({ group: g, items: gi });
      });
      // unknown colors
      const known = new Set(COLOR_GROUPS.map(g => g.key));
      const other = items.filter(m => !known.has(m.color));
      if (other.length > 0) groups.push({ group: { key: 'other', label: 'その他', hex: '#666' }, items: other });
    } else {
      const g = COLOR_GROUPS.find(g => g.key === activeColor) || { key: activeColor, label: activeColor, hex: '#888' };
      groups = [{ group: g, items }];
    }

    if (items.length === 0) {
      mainArea.innerHTML = `<div class="empty-state"><p>素材が見つかりません</p><p>別のキーワードやフィルターをお試しください</p></div>`;
      return;
    }

    groups.forEach(({ group, items: gi }) => {
      const section = document.createElement('section');
      section.className = 'color-section';
      section.id = 'section-' + group.key;

      section.innerHTML = `
        <div class="section-header">
          <div class="section-swatch" style="background:${group.hex}"></div>
          <h2 class="section-title">${group.label} <span class="section-en">${(COLOR_GROUPS.find(g=>g.key===group.key)||{}).labelEn||''}</span></h2>
          <span class="section-count">${gi.length} 素材</span>
        </div>
        <div class="materials-grid ${viewMode === 'list' ? 'view-list' : ''}"></div>`;

      const grid = section.querySelector('.materials-grid');
      gi.forEach((m, i) => {
        const card = buildCard(m, i);
        grid.appendChild(card);
      });

      mainArea.appendChild(section);
    });
  }

  // ── Build card ──
  function buildCard(m, index) {
    const card = document.createElement('div');
    card.className = 'material-card';
    card.style.animationDelay = `${Math.min(index * 0.03, 0.3)}s`;
    card.dataset.id = m.id;

    const imgOrFallback = m.image
      ? `<img src="${m.image}" alt="${m.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
      : '';
    const fallback = `<div class="card-image-fallback" style="background:${m.colorHex}22;display:${m.image?'none':'flex'}">${m.colorHex}</div>`;

    card.innerHTML = `
      <div class="card-image">
        ${imgOrFallback}
        ${fallback}
        <a class="card-link-badge" href="${m.url}" target="_blank" rel="noopener" onclick="event.stopPropagation()">TECTURE →</a>
        <div class="card-overlay">
          <span class="overlay-hex">${m.colorHex}</span>
          <button class="copy-btn" data-hex="${m.colorHex}">HEXコピー</button>
        </div>
      </div>
      <div class="card-body">
        <div class="card-color-strip" style="background:${m.colorHex}"></div>
        <div class="card-text">
          <div class="card-name">${m.name}</div>
          <div class="card-maker">${m.maker !== '–' ? m.maker : m.category}</div>
        </div>
        <div class="card-meta">
          <span class="meta-tag">${m.category}</span>
          <span class="meta-tag">${m.material}</span>
        </div>
        <div class="card-hex-row">
          <div class="card-hex-swatch" style="background:${m.colorHex}"></div>
          <span class="card-hex-val">${m.colorHex}</span>
        </div>
      </div>`;

    // Click card → open modal
    card.addEventListener('click', e => {
      if (e.target.closest('.copy-btn') || e.target.closest('.card-link-badge')) return;
      openModal(m);
    });

    // Copy button
    card.querySelector('.copy-btn').addEventListener('click', e => {
      e.stopPropagation();
      copyHex(m.colorHex, e.currentTarget);
    });

    return card;
  }

  // ── Modal ──
  function openModal(m) {
    document.getElementById('modalImage').src       = m.image || '';
    document.getElementById('modalImage').style.display = m.image ? 'block' : 'none';
    document.getElementById('modalStrip').style.background = m.colorHex;
    document.getElementById('modalName').textContent  = m.name;
    document.getElementById('modalMaker').textContent = m.maker !== '–' ? m.maker : '';
    document.getElementById('modalHexSwatch').style.background = m.colorHex;
    document.getElementById('modalHexCode').textContent = m.colorHex;
    document.getElementById('modalSpecMaterial').textContent = m.material;
    document.getElementById('modalSpecCategory').textContent = m.category;
    document.getElementById('modalSpecColor').textContent    = m.color;
    document.getElementById('modalSpecSize').textContent     = m.size;
    document.getElementById('modalSpecUse').textContent      = m.use;
    document.getElementById('modalLink').href = m.url;

    // Copy in modal
    document.getElementById('modalCopyBtn').onclick = () => {
      copyHex(m.colorHex, document.getElementById('modalCopyBtn'));
    };

    // Add to palette
    document.getElementById('modalAddPalette').onclick = () => {
      addToPalette(m);
      showToast(`"${m.name}" をパレットに追加しました`);
    };

    modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  modalBackdrop.addEventListener('click', e => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // ── Palette ──
  function addToPalette(m) {
    if (palette.find(p => p.id === m.id)) return;
    if (palette.length >= 8) palette.shift();
    palette.push(m);
    renderPalette();
  }

  function renderPalette() {
    paletteSwatches.innerHTML = '';
    palette.forEach(m => {
      const sw = document.createElement('div');
      sw.className = 'palette-swatch';
      sw.style.background = m.colorHex;
      sw.title = m.name;
      sw.innerHTML = `<div class="swatch-tooltip">${m.colorHex}<br><span style="color:#aaa;font-size:9px">${m.name.substring(0,16)}</span></div>`;
      sw.addEventListener('click', () => openModal(m));
      paletteSwatches.appendChild(sw);
    });
    paletteBar.classList.toggle('show', palette.length > 0);
  }

  paletteClear.addEventListener('click', () => {
    palette = [];
    renderPalette();
  });

  // ── Copy HEX ──
  function copyHex(hex, btn) {
    navigator.clipboard.writeText(hex).then(() => {
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = '✓ コピー済み';
        btn.classList.add('copied');
        setTimeout(() => { btn.textContent = orig; btn.classList.remove('copied'); }, 1500);
      }
      showToast(`${hex} をクリップボードにコピーしました`);
    }).catch(() => {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = hex;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(`${hex} をコピーしました`);
    });
  }

  // ── Toast ──
  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
  }

  // ── Events ──
  function bindEvents() {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value.trim();
      render();
    });

    viewGridBtn.addEventListener('click', () => {
      viewMode = 'grid';
      viewGridBtn.classList.add('active');
      viewListBtn.classList.remove('active');
      render();
    });

    viewListBtn.addEventListener('click', () => {
      viewMode = 'list';
      viewListBtn.classList.add('active');
      viewGridBtn.classList.remove('active');
      render();
    });
  }

  // ── Go ──
  init();

})();
