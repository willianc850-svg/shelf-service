/* app.js — lógica principal do Shelf Service (sem framework, JS puro). */

const ICONS = {
  search: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  gear: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  back: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
  camera: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
  trash: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M12 2l1.8 5.6L19 9l-5.2 1.4L12 16l-1.8-5.6L5 9l5.2-1.4z"/></svg>',
  link: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  edit: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  car: '<svg viewBox="0 0 160 70" width="120" height="52" fill="none" aria-hidden="true"><path d="M18 46h124l-8 10H28z" fill="currentColor" opacity="0.35"/><path d="M28 44c8-16 22-22 40-24 14-1 28 4 46 14l18 8H28z" stroke="currentColor" stroke-width="2"/><circle cx="48" cy="52" r="6" fill="currentColor"/><circle cx="116" cy="52" r="6" fill="currentColor"/></svg>',
};

const MINI_BRANDS = ['Hot Wheels', 'Matchbox', 'Tomica', 'Majorette', 'Greenlight', 'Maisto', 'Bburago', 'Jada Toys', 'Auto World', 'M2 Machines', 'Kyosho', 'Minichamps', 'Welly', 'Corgi', 'Siku'];
const REAL_BRANDS = ['Ford', 'Chevrolet', 'Toyota', 'Honda', 'Volkswagen', 'Fiat', 'Renault', 'Porsche', 'Ferrari', 'Lamborghini', 'Nissan', 'BMW', 'Mercedes-Benz', 'Subaru', 'Mazda', 'Dodge', 'Jeep', 'Chevrolet Camaro'];
const SCALES = ['1:64', '1:43', '1:36', '1:24', '1:18', '1:12', '1:87'];

const state = {
  tab: 'cars',
  query: '',
  filters: { tag: '', brand: '', scale: '' },
  sort: 'asc',
  cars: [],
  wishlist: [],
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------------- boot ---------------- */
async function loadAll() {
  state.cars = await DB.getAll('cars');
  state.wishlist = await DB.getAll('wishlist');
  render();
}

function currentItems() {
  return state.tab === 'cars' ? state.cars : state.wishlist;
}

function filteredItems() {
  const q = state.query.trim().toLowerCase();
  const { tag, brand, scale } = state.filters;
  const items = currentItems().filter((item) => {
    if (tag && !itemTags(item).some((value) => value.toLocaleLowerCase() === tag.toLocaleLowerCase())) return false;
    if (brand && (item.miniature?.brand || '') !== brand) return false;
    if (scale && (item.miniature?.scale || '') !== scale) return false;
    if (!q) return true;
    const hay = [
      item.miniature?.brand, item.miniature?.scale,
      ...(itemTags(item)),
      item.realCar?.brand, item.realCar?.model, item.realCar?.modelYear,
      item.notes,
    ].filter(Boolean).join(' ').toLowerCase();
    return hay.includes(q);
  });
  const locale = I18n.lang === 'en' ? 'en' : 'pt';
  items.sort((a, b) => {
    const cmp = titleOf(a).localeCompare(titleOf(b), locale, { sensitivity: 'base', numeric: true });
    return state.sort === 'desc' ? -cmp : cmp;
  });
  return items;
}

/* ---------------- render: lista ---------------- */
function titleOf(item) {
  const rc = [item.realCar?.brand, item.realCar?.model].filter(Boolean).join(' ');
  return rc || item.miniature?.brand || t('untitled');
}
function subOf(item) {
  return [item.miniature?.brand, item.miniature?.scale].filter(Boolean).join(' · ') || '—';
}

function itemTags(item) {
  const tags = item?.miniature?.tags;
  return Array.isArray(tags) ? tags.map((tag) => String(tag).trim()).filter(Boolean) : [];
}

function knownTags() {
  const seen = new Map();
  [...state.cars, ...state.wishlist].flatMap(itemTags).forEach((tag) => {
    const key = tag.toLocaleLowerCase();
    if (!seen.has(key)) seen.set(key, tag);
  });
  return [...seen.values()].sort((a, b) => a.localeCompare(b));
}

function cardHtml(item) {
  const photo = item.miniature?.photos?.[0];
  const tags = itemTags(item);
  const tagLine = tags.length ? `<p class="card-tags-line">${escapeHtml(tags.join(' · '))}</p>` : '';
  const linkTag = item.purchaseLink ? `<p class="card-link-tag">${ICONS.link} ${t('card.linkSaved')}</p>` : '';
  return `
    <button type="button" class="card" data-id="${item.id}">
      <div class="card-photo">
        ${photo ? `<img src="${photo}" alt="">` : `<span class="ph-car">${ICONS.car}</span>`}
      </div>
      <div class="card-cap">
        <p class="card-kicker">${escapeHtml(subOf(item))}</p>
        <p class="card-title">${escapeHtml(titleOf(item))}</p>
        ${tagLine}
        ${linkTag}
      </div>
    </button>`;
}

function uniqueValues(values) {
  const seen = new Map();
  values.filter(Boolean).forEach((value) => {
    const text = String(value);
    const key = text.toLocaleLowerCase();
    if (!seen.has(key)) seen.set(key, text);
  });
  const locale = I18n.lang === 'en' ? 'en' : 'pt';
  return [...seen.values()].sort((a, b) => a.localeCompare(b, locale, { sensitivity: 'base', numeric: true }));
}

function filterSelect(id, label, values, current) {
  const options = [
    `<option value="">${escapeHtml(t('filter.all'))}</option>`,
    ...values.map((value) => `<option value="${escapeHtml(value)}" ${value === current ? 'selected' : ''}>${escapeHtml(value)}</option>`),
  ].join('');
  return `<label class="filter"><span>${label}</span><select id="${id}">${options}</select></label>`;
}

function currentLayout() {
  return Settings.get().layout === 'list' ? 'list' : 'grid';
}

function renderToolbar() {
  const items = currentItems();
  const tags = uniqueValues(items.flatMap(itemTags));
  const brands = uniqueValues(items.map((item) => item.miniature?.brand));
  const scales = uniqueValues(items.map((item) => item.miniature?.scale));
  $('#toolbar').innerHTML = `
    <div class="toolbar-filters">
      ${filterSelect('filter-tag', t('filter.type'), tags, state.filters.tag)}
      ${filterSelect('filter-brand', t('filter.brand'), brands, state.filters.brand)}
      ${filterSelect('filter-scale', t('filter.scale'), scales, state.filters.scale)}
    </div>
    <div class="toolbar-actions">
      <div class="seg">
        <button type="button" data-sort="asc" class="${state.sort === 'asc' ? 'active' : ''}">${t('sort.asc')}</button>
        <button type="button" data-sort="desc" class="${state.sort === 'desc' ? 'active' : ''}">${t('sort.desc')}</button>
      </div>
    </div>`;
}

function renderStats() {
  const strip = $('#stat-strip');
  const items = currentItems();
  if (state.tab === 'cars') {
    const total = items.length;
    const spent = items.reduce((s, i) => s + (Number(i.miniature?.pricePaid) || 0), 0);
    const moneyLocale = I18n.lang === 'en' ? 'en-US' : 'pt-BR';
    strip.innerHTML = `
      <div class="stat"><div class="n">${total}</div><div class="l">${t('stat.cars')}</div></div>
      <div class="stat"><div class="n">${spent ? 'R$ ' + spent.toLocaleString(moneyLocale, { minimumFractionDigits: 0 }) : '—'}</div><div class="l">${t('stat.spent')}</div></div>`;
  } else {
    const total = items.length;
    const withLink = items.filter((i) => i.purchaseLink).length;
    strip.innerHTML = `
      <div class="stat"><div class="n">${total}</div><div class="l">${t('stat.wishes')}</div></div>
      <div class="stat"><div class="n">${withLink}</div><div class="l">${t('stat.withLink')}</div></div>`;
  }
}

function render() {
  $('#count-cars').textContent = state.cars.length || '';
  $('#count-wishlist').textContent = state.wishlist.length || '';
  $('#screen-title').textContent = state.tab === 'cars' ? t('tab.collection') : t('tab.wishlist');
  const filtering = !!(state.query.trim() || state.filters.tag || state.filters.brand || state.filters.scale);
  $('#tools-dot').hidden = !filtering;
  $$('.tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === state.tab));
  const layout = currentLayout();
  $$('#layout-seg [data-layout]').forEach((btn) => btn.classList.toggle('active', btn.dataset.layout === layout));
  $('#search-input').placeholder = state.tab === 'cars' ? t('search.cars') : t('search.wishlist');

  renderToolbar();
  renderStats();

  const items = filteredItems();
  const grid = $('#grid');
  grid.classList.toggle('layout-list', currentLayout() === 'list');
  const empty = $('#empty');
  if (!items.length) {
    grid.innerHTML = '';
    empty.hidden = false;
    empty.innerHTML = emptyStateHtml();
  } else {
    empty.hidden = true;
    grid.innerHTML = items.map(cardHtml).join('');
  }
}

function emptyStateHtml() {
  if (currentItems().length === 0) {
    return state.tab === 'cars'
      ? `<p class="lead">${t('empty.cars.lead')}</p><p class="sub">${t('empty.cars.sub')}</p>
         <button class="btn btn-primary" id="empty-add">${ICONS.plus} ${t('empty.cars.btn')}</button>`
      : `<p class="lead">${t('empty.wish.lead')}</p><p class="sub">${t('empty.wish.sub')}</p>
         <button class="btn btn-primary" id="empty-add">${ICONS.plus} ${t('empty.wish.btn')}</button>`;
  }
  return `<p class="lead">${t('empty.none.lead')}</p><p class="sub">${t('empty.none.sub')}</p>`;
}

/* ---------------- sheets (tela cheia) ---------------- */
function openSheet(innerHtml) {
  const back = el(`<div class="sheet-backdrop">${innerHtml}</div>`);
  document.body.appendChild(back);
  document.body.style.overflow = 'hidden';
  return back;
}
function closeSheet(node) {
  node.remove();
  if (!document.querySelector('.sheet-backdrop')) document.body.style.overflow = '';
}

function toast(msg, isError = false) {
  const t = el(`<div class="toast ${isError ? 'error' : ''}">${escapeHtml(msg)}</div>`);
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

/* ---------- formulário de foto ---------- */
function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}
async function compressImage(file, maxDim = 1100, quality = 0.82) {
  const dataUrl = await fileToDataURL(file);
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const scale = maxDim / Math.max(width, height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }
      const canvas = document.createElement('canvas');
      canvas.width = width; canvas.height = height;
      canvas.getContext('2d').drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

/* ---------------- form (adicionar / editar) ---------------- */
function datalist(id, values) {
  return `<datalist id="${id}">${values.map((v) => `<option value="${escapeHtml(v)}">`).join('')}</datalist>`;
}

function optionSelect(name, keys, current, prefix, legacy, emptyKey) {
  const currentKey = I18n.canonical(current, keys, legacy);
  const options = [
    `<option value="">${escapeHtml(t(emptyKey))}</option>`,
    ...keys.map((key) => `<option value="${key}" ${currentKey === key ? 'selected' : ''}>${escapeHtml(t(`${prefix}.${key}`))}</option>`),
  ];
  return `<select name="${name}">${options.join('')}</select>`;
}

function formHtml(tab, item) {
  const m = item?.miniature || {};
  const rc = item?.realCar || {};
  const isWishlist = tab === 'wishlist';
  const isEdit = !!item?.id;

  return `
    <div class="sheet-header">
      <button class="icon-btn" id="form-close">${ICONS.back}</button>
      <p class="sheet-title">${t('form.title', { action: isEdit ? t('form.edit') : t('form.add'), kind: isWishlist ? t('form.wish') : t('form.car') })}</p>
      <span style="width:38px"></span>
    </div>
    <div class="sheet-body">
      <form id="item-form">
        <div class="section-label">${t('sec.photos')}</div>
        <div class="photo-strip" id="photo-strip"></div>
        <input type="file" id="photo-input" accept="image/*" multiple hidden>
        <div class="field-hint" style="margin-bottom:18px">${t('hint.photos')}</div>

        <div class="section-label">${t('sec.mini')}</div>
        <div class="field">
          <label>${t('label.miniBrand')}</label>
          <input type="text" name="m_brand" list="dl-mini-brands" value="${escapeHtml(m.brand || '')}" placeholder="${t('ph.miniBrand')}">
        </div>
        <div class="field-row">
          <div class="field">
            <label>${t('label.scale')}</label>
            <input type="text" name="m_scale" list="dl-scales" value="${escapeHtml(m.scale || '')}" placeholder="${t('ph.scale')}">
          </div>
          <div class="field">
            <label>${isWishlist ? t('label.priority') : t('label.releaseYear')}</label>
            ${isWishlist
              ? optionSelect('m_priority', I18n.PRIORITY_KEYS, m.priority, 'pri', I18n.LEGACY_PRIORITY, 'priority.unset')
              : `<input type="text" name="m_releaseYear" value="${escapeHtml(m.releaseYear || '')}" placeholder="${t('ph.releaseYear')}">`}
          </div>
        </div>
        <div class="field">
          <label>${t('label.tags')}</label>
          <div class="tag-editor" id="tag-editor" hidden></div>
          <div class="tag-add-row">
            <input type="text" id="tag-input" list="dl-tags" placeholder="${t('ph.tag')}" autocomplete="off">
            <button type="button" class="btn" id="tag-add">${t('btn.addTag')}</button>
          </div>
        </div>
        ${isWishlist ? `
        <div class="field">
          <label>${t('label.estPrice')}</label>
          <input type="number" step="0.01" name="m_estimatedPrice" value="${escapeHtml(m.estimatedPrice ?? '')}" placeholder="${t('ph.price')}">
        </div>
        <div class="field">
          <label>${t('label.purchaseLink')}</label>
          <input type="url" name="purchaseLink" value="${escapeHtml(item?.purchaseLink || '')}" placeholder="${t('ph.link')}">
          <div class="field-hint">${t('hint.purchaseLink')}</div>
        </div>` : `
        <div class="field-row">
          <div class="field">
            <label>${t('label.condition')}</label>
            ${optionSelect('m_condition', I18n.CONDITION_KEYS, m.condition, 'cond', I18n.LEGACY_CONDITION, 'cond.select')}
          </div>
          <div class="field">
            <label>${t('label.pricePaid')}</label>
            <input type="number" step="0.01" name="m_pricePaid" value="${escapeHtml(m.pricePaid ?? '')}" placeholder="${t('ph.price')}">
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label>${t('label.acqDate')}</label>
            <input type="date" name="m_acquisitionDate" value="${escapeHtml(m.acquisitionDate || '')}">
          </div>
          <div class="field">
            <label>${t('label.acqPlace')}</label>
            <input type="text" name="m_acquisitionPlace" value="${escapeHtml(m.acquisitionPlace || '')}" placeholder="${t('ph.acqPlace')}">
          </div>
        </div>`}

        <div class="section-label">${t('sec.real')}</div>
        <div class="btn-row" style="margin-bottom:14px">
          <button type="button" class="btn btn-sm" id="btn-ai-suggest">${ICONS.sparkle} ${t('btn.ai')}</button>
          <button type="button" class="btn btn-sm" id="btn-ai-copy">${t('btn.copyPrompt')}</button>
          <button type="button" class="btn btn-sm" id="btn-ai-paste">${t('btn.pasteReply')}</button>
        </div>
        <div class="field-row">
          <div class="field">
            <label>${t('label.brand')}</label>
            <input type="text" name="r_brand" list="dl-real-brands" value="${escapeHtml(rc.brand || '')}" placeholder="${t('ph.brand')}">
          </div>
          <div class="field">
            <label>${t('label.model')}</label>
            <input type="text" name="r_model" value="${escapeHtml(rc.model || '')}" placeholder="${t('ph.modelCar')}">
          </div>
        </div>
        <div class="field">
          <label>${t('label.modelYear')}</label>
          <input type="text" name="r_modelYear" value="${escapeHtml(rc.modelYear || '')}" placeholder="${t('ph.modelYear')}">
        </div>
        <div class="field-row">
          <div class="field">
            <label>${t('label.engine')}</label>
            <input type="text" name="r_engine" value="${escapeHtml(rc.engine || '')}" placeholder="${t('ph.engine')}">
          </div>
          <div class="field">
            <label>${t('label.hp')}</label>
            <input type="text" name="r_horsepower" value="${escapeHtml(rc.horsepower || '')}" placeholder="${t('ph.hp')}">
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label>${t('label.torque')}</label>
            <input type="text" name="r_torque" value="${escapeHtml(rc.torque || '')}" placeholder="${t('ph.torque')}">
          </div>
          <div class="field">
            <label>${t('label.zero')}</label>
            <input type="text" name="r_zeroToHundred" value="${escapeHtml(rc.zeroToHundred || '')}" placeholder="${t('ph.zero')}">
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label>${t('label.top')}</label>
            <input type="text" name="r_topSpeed" value="${escapeHtml(rc.topSpeed || '')}" placeholder="${t('ph.top')}">
          </div>
          <div class="field">
            <label>${t('label.body')}</label>
            <input type="text" name="r_bodyType" value="${escapeHtml(rc.bodyType || '')}" placeholder="${t('ph.body')}">
          </div>
        </div>
        <div class="field">
          <label>${t('label.other')}</label>
          <textarea name="r_otherSpecs" placeholder="${t('ph.other')}">${escapeHtml(rc.otherSpecs || '')}</textarea>
        </div>

        <div class="section-label">${t('sec.notes')}</div>
        <div class="field">
          <textarea name="notes" placeholder="${t('ph.notes')}">${escapeHtml(item?.notes || '')}</textarea>
        </div>

        <div class="btn-row" style="margin-top:8px">
          <button type="submit" class="btn btn-primary btn-block">${ICONS.check} ${t('btn.save')}</button>
        </div>
      </form>
    </div>
    ${datalist('dl-mini-brands', MINI_BRANDS)}
    ${datalist('dl-real-brands', REAL_BRANDS)}
    ${datalist('dl-scales', SCALES)}
    <datalist id="dl-tags"></datalist>
  `;
}

function openForm(tab, item = null) {
  const sheet = openSheet(formHtml(tab, item));
  let photos = [...(item?.miniature?.photos || [])];
  let tags = itemTags(item);

  function renderTags() {
    const editor = $('#tag-editor', sheet);
    editor.hidden = tags.length === 0;
    editor.innerHTML = tags.map((tag, idx) => `
      <span class="tag-chip">${escapeHtml(tag)}<button type="button" class="tag-x" data-idx="${idx}" aria-label="${escapeHtml(t('tag.remove'))}">×</button></span>
    `).join('');
    $$('.tag-x', editor).forEach((btn) => btn.addEventListener('click', () => {
      tags.splice(Number(btn.dataset.idx), 1);
      renderTags();
    }));
    const used = new Set(tags.map((tag) => tag.toLocaleLowerCase()));
    $('#dl-tags', sheet).innerHTML = knownTags()
      .filter((tag) => !used.has(tag.toLocaleLowerCase()))
      .map((tag) => `<option value="${escapeHtml(tag)}">`)
      .join('');
  }
  function addTag() {
    const input = $('#tag-input', sheet);
    const value = input.value.trim();
    if (!value) return;
    if (tags.some((tag) => tag.toLocaleLowerCase() === value.toLocaleLowerCase())) {
      input.value = '';
      return;
    }
    tags.push(value);
    input.value = '';
    renderTags();
  }
  renderTags();
  $('#tag-add', sheet).addEventListener('click', addTag);
  $('#tag-input', sheet).addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    addTag();
  });

  function renderPhotos() {
    const strip = $('#photo-strip', sheet);
    strip.innerHTML = photos.map((p, idx) => `
      <div class="photo-thumb"><img src="${p}" alt=""><button type="button" class="rm" data-idx="${idx}">${ICONS.close}</button></div>
    `).join('') + `<label class="photo-add" id="photo-add-btn">${ICONS.camera}</label>`;
    $('#photo-add-btn', strip).addEventListener('click', () => $('#photo-input', sheet).click());
    $$('.rm', strip).forEach((btn) => btn.addEventListener('click', () => {
      photos.splice(Number(btn.dataset.idx), 1);
      renderPhotos();
    }));
  }
  renderPhotos();

  $('#photo-input', sheet).addEventListener('change', async (e) => {
    const files = Array.from(e.target.files || []);
    for (const f of files) {
      try { photos.push(await compressImage(f)); } catch { /* ignora falha pontual */ }
    }
    e.target.value = '';
    renderPhotos();
  });

  $('#form-close', sheet).addEventListener('click', () => closeSheet(sheet));

  function realCarInput() {
    const form = $('#item-form', sheet);
    return {
      form,
      brand: form.r_brand.value.trim(),
      model: form.r_model.value.trim(),
      year: form.r_modelYear.value.trim(),
    };
  }

  function applySpecs(specs) {
    const { form, brand, model, year } = realCarInput();
    if (specs.brand && !brand) form.r_brand.value = specs.brand;
    if (specs.model && !model) form.r_model.value = specs.model;
    if (specs.modelYear && !year) form.r_modelYear.value = specs.modelYear;
    form.r_engine.value = specs.engine || form.r_engine.value;
    form.r_horsepower.value = specs.horsepower || form.r_horsepower.value;
    form.r_torque.value = specs.torque || form.r_torque.value;
    form.r_topSpeed.value = specs.topSpeed || form.r_topSpeed.value;
    form.r_zeroToHundred.value = specs.zeroToHundred || form.r_zeroToHundred.value;
    form.r_bodyType.value = specs.bodyType || form.r_bodyType.value;
    form.r_otherSpecs.value = specs.otherSpecs || form.r_otherSpecs.value;
    toast(t('toast.specs'));
  }

  function openCopyFallback(text) {
    const box = openSheet(`
      <div class="sheet-header">
        <button class="icon-btn" id="copy-close">${ICONS.back}</button>
        <p class="sheet-title">${t('copy.title')}</p>
        <span style="width:38px"></span>
      </div>
      <div class="sheet-body">
        <p class="field-hint" style="margin-bottom:14px">${t('copy.hint')}</p>
        <div class="field">
          <textarea id="copy-text" readonly style="min-height:220px">${escapeHtml(text)}</textarea>
        </div>
        <button type="button" class="btn btn-primary btn-block" id="copy-done">${t('btn.close')}</button>
      </div>`);
    const area = $('#copy-text', box);
    area.focus();
    area.select();
    const close = () => closeSheet(box);
    $('#copy-close', box).addEventListener('click', close);
    $('#copy-done', box).addEventListener('click', close);
  }

  function openPasteBox(initial = '') {
    const box = openSheet(`
      <div class="sheet-header">
        <button class="icon-btn" id="paste-close">${ICONS.back}</button>
        <p class="sheet-title">${t('paste.title')}</p>
        <span style="width:38px"></span>
      </div>
      <div class="sheet-body">
        <p class="field-hint" style="margin-bottom:14px">${t('paste.hint')}</p>
        <div class="field">
          <textarea id="paste-text" style="min-height:220px">${escapeHtml(initial)}</textarea>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-primary" id="paste-fill">${t('btn.fill')}</button>
          <button type="button" class="btn" id="paste-cancel">${t('btn.cancel')}</button>
        </div>
      </div>`);
    const close = () => closeSheet(box);
    $('#paste-close', box).addEventListener('click', close);
    $('#paste-cancel', box).addEventListener('click', close);
    $('#paste-fill', box).addEventListener('click', () => {
      try {
        applySpecs(AI.parseReply($('#paste-text', box).value));
        close();
      } catch (err) {
        toast(err.message || t('ai.badJson'), true);
      }
    });
    $('#paste-text', box).focus();
  }

  $('#btn-ai-suggest', sheet).addEventListener('click', async (ev) => {
    const btn = ev.currentTarget;
    const { brand, model, year } = realCarInput();
    btn.disabled = true;
    const originalHtml = btn.innerHTML;
    btn.innerHTML = t('ai.loading');
    try {
      applySpecs(await AI.suggestSpecs({ brand, model, year }));
    } catch (err) {
      toast(err.message || t('toast.aiFail'), true);
    } finally {
      btn.disabled = false;
      btn.innerHTML = originalHtml;
    }
  });

  $('#btn-ai-copy', sheet).addEventListener('click', async () => {
    const { brand, model, year } = realCarInput();
    if (!brand && !model) { toast(t('ai.needCar'), true); return; }
    const text = AI.clipboardPrompt({ brand, model, year });
    try {
      await navigator.clipboard.writeText(text);
      toast(t('toast.copied'));
    } catch {
      openCopyFallback(text);
    }
  });

  $('#btn-ai-paste', sheet).addEventListener('click', async () => {
    let text = '';
    try {
      text = await navigator.clipboard.readText();
    } catch {
      text = '';
    }
    if (!text || !text.trim()) { openPasteBox(); return; }
    try {
      applySpecs(AI.parseReply(text));
    } catch (err) {
      toast(err.message || t('ai.badJson'), true);
      openPasteBox(text);
    }
  });

  $('#item-form', sheet).addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const payload = {
      id: item?.id,
      createdAt: item?.createdAt,
      miniature: {
        brand: f.m_brand.value.trim(),
        scale: f.m_scale.value.trim(),
        tags,
        photos,
        ...(tab === 'wishlist'
          ? { priority: f.m_priority.value, estimatedPrice: f.m_estimatedPrice.value }
          : {
              releaseYear: f.m_releaseYear.value.trim(),
              condition: f.m_condition.value,
              pricePaid: f.m_pricePaid.value,
              acquisitionDate: f.m_acquisitionDate.value,
              acquisitionPlace: f.m_acquisitionPlace.value.trim(),
            }),
      },
      realCar: {
        brand: f.r_brand.value.trim(),
        model: f.r_model.value.trim(),
        modelYear: f.r_modelYear.value.trim(),
        engine: f.r_engine.value.trim(),
        horsepower: f.r_horsepower.value.trim(),
        torque: f.r_torque.value.trim(),
        topSpeed: f.r_topSpeed.value.trim(),
        zeroToHundred: f.r_zeroToHundred.value.trim(),
        bodyType: f.r_bodyType.value.trim(),
        otherSpecs: f.r_otherSpecs.value.trim(),
      },
      purchaseLink: tab === 'wishlist' ? f.purchaseLink.value.trim() : (item?.purchaseLink || ''),
      notes: f.notes.value.trim(),
    };
    await DB.put(tab, payload);
    closeSheet(sheet);
    await loadAll();
    toast(t('toast.saved'));
  });
}

/* ---------------- detalhe ---------------- */
function specRow(k, v) {
  if (!v) return '';
  return `<div class="spec-item"><div class="k">${k}</div><div class="v">${escapeHtml(v)}</div></div>`;
}

function openDetail(tab, item) {
  const rc = item.realCar || {};
  const m = item.miniature || {};
  const html = `
    <div class="sheet-header">
      <button class="icon-btn" id="detail-close">${ICONS.back}</button>
      <p class="sheet-title">${escapeHtml(titleOf(item))}</p>
      <button class="icon-btn" id="detail-edit">${ICONS.edit}</button>
    </div>
    <div class="sheet-body">
      <div class="detail-photo">${m.photos?.[0] ? `<img src="${m.photos[0]}" alt="">` : ICONS.car}</div>
      ${m.photos?.length > 1 ? `<div class="photo-strip" style="margin-bottom:18px">${m.photos.slice(1).map((p) => `<div class="photo-thumb"><img src="${p}" alt=""></div>`).join('')}</div>` : ''}

      <div class="section-label">${t('sec.mini')}</div>
      <div class="spec-grid">
        ${specRow(t('spec.brand'), m.brand)}
        ${specRow(t('spec.scale'), m.scale)}
        ${tab === 'wishlist' ? specRow(t('spec.priority'), I18n.optionLabel(m.priority, 'pri', I18n.PRIORITY_KEYS, I18n.LEGACY_PRIORITY)) : specRow(t('spec.releaseYear'), m.releaseYear)}
        ${tab === 'wishlist' ? specRow(t('spec.estPrice'), m.estimatedPrice && `R$ ${m.estimatedPrice}`) : specRow(t('spec.condition'), I18n.optionLabel(m.condition, 'cond', I18n.CONDITION_KEYS, I18n.LEGACY_CONDITION))}
        ${tab === 'cars' ? specRow(t('spec.pricePaid'), m.pricePaid && `R$ ${m.pricePaid}`) : ''}
        ${tab === 'cars' ? specRow(t('spec.acquired'), m.acquisitionDate) : ''}
        ${tab === 'cars' ? specRow(t('spec.place'), m.acquisitionPlace) : ''}
      </div>
      ${itemTags(item).length ? `<div class="tag-editor">${itemTags(item).map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`).join('')}</div>` : ''}

      ${(rc.brand || rc.model) ? `
      <div class="section-label" style="margin-top:26px">${t('sec.real')}</div>
      <div class="spec-grid">
        ${specRow(t('spec.brand'), rc.brand)}
        ${specRow(t('spec.model'), rc.model)}
        ${specRow(t('spec.year'), rc.modelYear)}
        ${specRow(t('spec.engine'), rc.engine)}
        ${specRow(t('spec.hp'), rc.horsepower)}
        ${specRow(t('spec.torque'), rc.torque)}
        ${specRow(t('spec.zero'), rc.zeroToHundred)}
        ${specRow(t('spec.topShort'), rc.topSpeed)}
        ${specRow(t('spec.body'), rc.bodyType)}
      </div>
      ${rc.otherSpecs ? `<p class="notes-block">${escapeHtml(rc.otherSpecs)}</p>` : ''}` : ''}

      ${item.purchaseLink ? `<a class="link-pill" href="${escapeHtml(item.purchaseLink)}" target="_blank" rel="noopener">${ICONS.link} ${t('btn.openLink')}</a>` : ''}
      ${item.notes ? `<div class="section-label" style="margin-top:26px">${t('sec.notes')}</div><p class="notes-block">${escapeHtml(item.notes)}</p>` : ''}

      <div class="btn-row" style="margin-top:30px">
        ${tab === 'wishlist' ? `<button class="btn btn-primary" id="detail-acquired">${ICONS.check} ${t('btn.bought')}</button>` : ''}
        <button class="btn btn-danger" id="detail-delete">${ICONS.trash} ${t('btn.delete')}</button>
      </div>
    </div>`;
  const sheet = openSheet(html);
  $('#detail-close', sheet).addEventListener('click', () => closeSheet(sheet));
  $('#detail-edit', sheet).addEventListener('click', () => { closeSheet(sheet); openForm(tab, item); });
  $('#detail-delete', sheet).addEventListener('click', () => {
    if (!confirm(t('confirm.delete'))) return;
    DB.remove(tab, item.id).then(() => { closeSheet(sheet); loadAll(); toast(t('toast.deleted')); });
  });
  const acqBtn = $('#detail-acquired', sheet);
  if (acqBtn) acqBtn.addEventListener('click', async () => {
    await DB.moveWishlistToCollection(item.id);
    closeSheet(sheet);
    state.tab = 'cars';
    await loadAll();
    toast(t('toast.moved'));
  });
}

/* ---------------- configurações / exportar / importar ---------------- */
function settingsHtml(draft) {
  const s = Settings.get();
  const provider = draft?.provider ?? s.provider;
  const apiKey = draft?.apiKey ?? (s.apiKey || '');
  const model = draft?.model ?? (s.model || '');
  const accent = (Theme.isHex(s.accent) ? s.accent : Theme.DEFAULT_ACCENT).toLowerCase();
  return `
    <div class="sheet-header">
      <button class="icon-btn" id="settings-close">${ICONS.back}</button>
      <p class="sheet-title">${t('settings.title')}</p>
      <span style="width:38px"></span>
    </div>
    <div class="sheet-body">
      <div class="section-label">${t('sec.update')}</div>
      <button class="btn btn-primary btn-block" id="btn-update-app">${t('btn.updateApp')}</button>
      <div class="field-hint" style="margin-top:8px">${t('hint.updateApp')}</div>

      <div class="section-label" style="margin-top:32px">${t('sec.appearance')}</div>
      <div class="field">
        <label>${t('label.language')}</label>
        <select id="s-lang">
          <option value="pt" ${I18n.lang === 'pt' ? 'selected' : ''}>Português</option>
          <option value="en" ${I18n.lang === 'en' ? 'selected' : ''}>English</option>
        </select>
      </div>
      <div class="field">
        <label>${t('label.accent')}</label>
        <div class="color-row">
          <input type="color" id="s-accent" value="${accent}" aria-label="${escapeHtml(t('label.accent'))}">
          <button type="button" class="btn" id="s-accent-reset">${t('btn.resetAccent')}</button>
        </div>
      </div>

      <div class="section-label" style="margin-top:32px">${t('sec.ai')}</div>
      <p class="field-hint" style="margin-bottom:14px">${t('hint.ai')}</p>
      <div class="field">
        <label>${t('label.provider')}</label>
        <select id="s-provider">
          ${Object.entries(AI.PROVIDER_LABELS).map(([k, v]) => `<option value="${k}" ${provider === k ? 'selected' : ''}>${v}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label>${t('label.apiKey')}</label>
        <input type="password" id="s-apikey" value="${escapeHtml(apiKey)}" placeholder="${t('ph.apiKey')}">
      </div>
      <div class="field">
        <label>${t('label.modelOpt')}</label>
        <input type="text" id="s-model" value="${escapeHtml(model)}" placeholder="${escapeHtml(t('ph.model', { model: AI.DEFAULT_MODELS[provider] || '' }))}">
        <div class="field-hint">${t('hint.model')}</div>
      </div>
      <button class="btn btn-primary btn-block" id="s-save">${t('btn.saveSettings')}</button>

      <div class="section-label" style="margin-top:32px">${t('sec.exportCars')}</div>
      <div class="btn-row">
        <button class="btn" data-export="cars-json">JSON</button>
        <button class="btn" data-export="cars-csv">CSV</button>
        <button class="btn" data-export="cars-pdf">PDF</button>
      </div>

      <div class="section-label" style="margin-top:22px">${t('sec.exportWish')}</div>
      <div class="btn-row">
        <button class="btn" data-export="wishlist-json">JSON</button>
        <button class="btn" data-export="wishlist-csv">CSV</button>
        <button class="btn" data-export="wishlist-pdf">PDF</button>
      </div>

      <div class="section-label" style="margin-top:22px">${t('sec.backup')}</div>
      <button class="btn btn-primary btn-block" id="export-zip">${t('btn.zip')}</button>
      <div class="field-hint" style="margin-top:8px">${t('hint.zip')}</div>

      <div class="section-label" style="margin-top:26px">${t('sec.import')}</div>
      <input type="file" accept="application/json" id="import-input" hidden>
      <div class="btn-row">
        <button class="btn" id="import-cars">${t('btn.importCars')}</button>
        <button class="btn" id="import-wishlist">${t('btn.importWish')}</button>
      </div>
      <div class="field-hint" style="margin-top:8px">${t('hint.import')}</div>
    </div>`;
}

function refreshSettings(sheet) {
  const draft = {
    provider: $('#s-provider', sheet).value,
    apiKey: $('#s-apikey', sheet).value,
    model: $('#s-model', sheet).value,
  };
  sheet.innerHTML = settingsHtml(draft);
  wireSettings(sheet);
}

async function updateAppShell() {
  const keys = await caches.keys();
  await Promise.all(keys.map((key) => caches.delete(key)));
  location.reload();
}

function wireSettings(sheet) {
  $('#settings-close', sheet).addEventListener('click', () => closeSheet(sheet));
  $('#btn-update-app', sheet).addEventListener('click', () => {
    updateAppShell().catch(() => location.reload());
  });

  $('#s-lang', sheet).addEventListener('change', (e) => {
    Settings.set({ lang: e.target.value === 'en' ? 'en' : 'pt' });
    I18n.apply(Settings.get().lang);
    render();
    refreshSettings(sheet);
  });

  $('#s-accent', sheet).addEventListener('input', (e) => {
    const accent = Theme.apply(e.target.value);
    Settings.set({ accent });
  });
  $('#s-accent-reset', sheet).addEventListener('click', () => {
    const accent = Theme.apply(Theme.DEFAULT_ACCENT);
    Settings.set({ accent });
    $('#s-accent', sheet).value = accent;
  });

  $('#s-provider', sheet).addEventListener('change', (e) => {
    $('#s-model', sheet).placeholder = t('ph.model', { model: AI.DEFAULT_MODELS[e.target.value] || '' });
  });
  $('#s-save', sheet).addEventListener('click', () => {
    Settings.set({
      provider: $('#s-provider', sheet).value,
      apiKey: $('#s-apikey', sheet).value.trim(),
      model: $('#s-model', sheet).value.trim(),
    });
    toast(t('toast.savedSettings'));
  });

  let importTarget = null;
  $('#import-cars', sheet).addEventListener('click', () => { importTarget = 'cars'; $('#import-input', sheet).click(); });
  $('#import-wishlist', sheet).addEventListener('click', () => { importTarget = 'wishlist'; $('#import-input', sheet).click(); });
  $('#import-input', sheet).addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !importTarget) return;
    try {
      const items = await Exporter.importJSONFile(file);
      for (const it of items) {
        delete it.id;
        await DB.put(importTarget, it);
      }
      await loadAll();
      toast(t('toast.imported', { n: items.length }));
    } catch (err) {
      toast(err.message || t('toast.importFail'), true);
    }
  });

  $$('[data-export]', sheet).forEach((btn) => btn.addEventListener('click', async () => {
    const [which, fmt] = btn.dataset.export.split('-');
    const items = which === 'cars' ? state.cars : state.wishlist;
    const baseName = which === 'cars' ? t('export.carsName') : t('export.wishName');
    const title = which === 'cars' ? t('export.carsTitle') : t('export.wishTitle');
    if (!items.length) { toast(t('toast.nothingExport'), true); return; }
    try {
      if (fmt === 'json') Exporter.downloadJSON(items, baseName);
      if (fmt === 'csv') Exporter.downloadCSV(items, baseName);
      if (fmt === 'pdf') await Exporter.downloadPDF(items, title, baseName);
      toast(t('toast.exported'));
    } catch (err) {
      toast(t('toast.exportFail', { msg: err.message || '' }), true);
    }
  }));

  $('#export-zip', sheet).addEventListener('click', async () => {
    if (!state.cars.length && !state.wishlist.length) { toast(t('toast.nothingZip'), true); return; }
    toast(t('toast.zipping'));
    try {
      await Exporter.downloadZipAll({ cars: state.cars, wishlist: state.wishlist });
    } catch (err) {
      toast(t('toast.zipFail', { msg: err.message || '' }), true);
    }
  });
}

function openSettings() {
  const sheet = openSheet(settingsHtml());
  wireSettings(sheet);
}

/* ---------------- eventos globais ---------------- */
function wireGlobalEvents() {
  $$('.tab').forEach((t) => t.addEventListener('click', () => {
    state.tab = t.dataset.tab;
    state.filters = { tag: '', brand: '', scale: '' };
    state.query = '';
    $('#search-input').value = '';
    render();
  }));

  $('#search-input').addEventListener('input', (e) => { state.query = e.target.value; render(); });

  $('#toolbar').addEventListener('change', (e) => {
    const select = e.target.closest('select');
    if (!select) return;
    if (select.id === 'filter-tag') state.filters.tag = select.value;
    if (select.id === 'filter-brand') state.filters.brand = select.value;
    if (select.id === 'filter-scale') state.filters.scale = select.value;
    render();
  });

  $('#toolbar').addEventListener('click', (e) => {
    const sort = e.target.closest('[data-sort]');
    if (!sort) return;
    state.sort = sort.dataset.sort === 'desc' ? 'desc' : 'asc';
    render();
  });

  $('#layout-seg').addEventListener('click', (e) => {
    const layout = e.target.closest('[data-layout]');
    if (!layout) return;
    Settings.set({ layout: layout.dataset.layout === 'list' ? 'list' : 'grid' });
    render();
  });

  $('#grid').addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (!card) return;
    const item = currentItems().find((i) => i.id === card.dataset.id);
    if (item) openDetail(state.tab, item);
  });

  $('#empty').addEventListener('click', (e) => {
    if (e.target.closest('#empty-add')) openForm(state.tab);
  });

  $('#fab').addEventListener('click', () => openForm(state.tab));
  $('#btn-settings').addEventListener('click', () => openSettings());
  $('#btn-tools').addEventListener('click', () => {
    const panel = $('#tools-panel');
    const open = panel.hidden;
    panel.hidden = !open;
    $('#btn-tools').setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) $('#search-input').focus();
  });
}

/* ---------------- init ---------------- */
I18n.apply(Settings.get().lang);
Theme.apply(Settings.get().accent);

window.addEventListener('DOMContentLoaded', () => {
  wireGlobalEvents();
  loadAll();
  if ('serviceWorker' in navigator) {
    // Já havia um app instalado: quando a versão nova assumir, recarrega uma vez.
    // A coleção está no IndexedDB e não entra nesse recarregamento.
    if (navigator.serviceWorker.controller) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.location.reload();
      });
    }
    navigator.serviceWorker.register('sw.js').then((reg) => reg.update()).catch(() => {});
  }
});
