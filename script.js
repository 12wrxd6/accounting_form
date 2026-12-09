// ===== Tab icon (favicon) =====
// Uses logo.png (same folder as script.js) so every page shows the school logo in the browser tab.
(function () {
  const here = document.currentScript && document.currentScript.src;
  if (!here || document.querySelector('link[rel~="icon"]')) return;
  const link = document.createElement('link');
  link.rel = 'icon';
  link.type = 'image/png';
  link.href = new URL('logo.png', here).href;
  document.head.appendChild(link);
})();

// ===== Helpers =====
// $ = find one element, $$ = find all elements
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const LUCIDE_PATHS = {
  Archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  ArrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  BookOpen: '<path d="M12 7v14"/><path d="M3 18V5a2 2 0 0 1 2-2h3a4 4 0 0 1 4 4 4 4 0 0 1 4-4h3a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1h-4a4 4 0 0 0-4 2 4 4 0 0 0-4-2H4a1 1 0 0 1-1-1Z"/>',
  ClipboardList: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  FileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h8"/><path d="M8 17h8"/><path d="M8 9h2"/>',
  LayoutDashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  Menu: '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
  Minus: '<path d="M5 12h14"/>',
  Package: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.73V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="m7.5 4.27 9 5.15"/>',
  Plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  Printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/><path d="M18 14h.01"/>',
  Receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path d="M16 8H8"/><path d="M16 12H8"/><path d="M10 16H8"/>',
  Rows3: '<rect x="3" y="3" width="18" height="5" rx="1"/><rect x="3" y="10" width="18" height="5" rx="1"/><rect x="3" y="17" width="18" height="5" rx="1"/>',
  ShoppingCart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.96-1.61L22 7H5"/>',
  Trash2: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v5"/><path d="M14 11v5"/>',
};

function lucideIcon(name, className = 'icon') {
  const paths = LUCIDE_PATHS[name];
  if (!paths) throw new Error('Unknown Lucide icon: ' + name);
  return `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

function renderLucideIcons(root = document) {
  $$('[data-lucide]', root).forEach((placeholder) => {
    placeholder.outerHTML = lucideIcon(placeholder.dataset.lucide, placeholder.className || 'icon');
  });
}

function parseMoney(str) {
  const value = String(str == null ? '' : str).replace(/,/g, '').trim();
  if (!value) return 0;
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function formatMoney(n) {
  const value = typeof n === 'string' ? parseMoney(n) : Number(n);
  return Number.isFinite(value)
    ? value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : '0.00';
}

const num = parseMoney;
const fmt = formatMoney;

// Set the value of an element (only if it exists)
// Number inputs cannot hold commas (1,000.00), so the commas are removed for them
const set = (e, v) => {
  if (!e) return;
  e.value = (e.type === 'number' && typeof v === 'string') ? v.replace(/,/g, '') : v;
};


// ===== Amount in words =====
// Example: 1500.50 -> One Thousand Five Hundred Pesos and Fifty Centavos Only
const U = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
  'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const T = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

// Words for a number from 1 to 999
function chunk(h) {
  let s = '';
  if (h >= 100) {
    s = U[Math.floor(h / 100)] + ' Hundred';
    h %= 100;
    if (h) s += ' ';
  }
  if (h >= 20) s += T[Math.floor(h / 10)] + (h % 10 ? '-' + U[h % 10] : '');
  else if (h) s += U[h];
  return s;
}

// Words for a whole number (thousand, million, billion, ...)
function conv(n) {
  const B = ['', ' Thousand', ' Million', ' Billion', ' Trillion'];
  let o = '', i = 0;
  while (n > 0) {
    const h = n % 1000;
    if (h) o = chunk(h) + B[i] + (o ? ' ' + o : '');
    n = Math.floor(n / 1000);
    i++;
  }
  return o || 'Zero';
}

// Full peso-and-centavo wording
function words(n) {
  n = Math.round(n * 100) / 100;
  const p = Math.floor(n), c = Math.round((n - p) * 100);
  if (!p && !c) return '';
  let s = p ? conv(p) + (p > 1 ? ' Pesos' : ' Peso') : '';
  if (c) s += (s ? ' and ' : '') + conv(c) + (c > 1 ? ' Centavos' : ' Centavo');
  return s + ' Only';
}


// ===== Auto-computation =====
// One function per form type (chosen by <table data-calc="...">)
const calc = {

  // Purchase Request / Purchase Order:
  // Amount = Quantity x Unit Cost, then the grand total and the total in words
  items(t) {
    let g = 0;
    let hasAmount = false;
    $$('tbody tr', t).forEach((r) => {
      const qty = num($('.qty', r).value), cost = num($('.cost', r).value);
      const a = qty * cost;
      hasAmount = hasAmount || qty !== 0 || cost !== 0;
      set($('.amt', r), a ? fmt(a) : '');
      g += a;
    });
    set($('.grand', t), hasAmount ? fmt(g) : '');
    set($('.words', t), words(g));
  },

  // Sum of the Amount column (Disbursement Voucher, Liquidation Report)
  sum(t) {
    let s = 0;
    let hasAmount = false;
    $$('tbody .amt', t).forEach((e) => {
      hasAmount = hasAmount || e.value.trim() !== '';
      s += num(e.value);
    });
    set($('.grand', t), hasAmount ? fmt(s) : '');
    set($('.words', t) || $('.words'), words(s));
  },

  // General / Subsidiary Ledger:
  // running balance = previous balance + debit - credit
  ledger(t) {
    let b = 0, d = 0, c = 0;
    let hasEntry = false;
    $$('tbody tr', t).forEach((r) => {
      const x = num($('.dr', r).value), y = num($('.cr', r).value);
      hasEntry = hasEntry || x !== 0 || y !== 0;
      d += x;
      c += y;
      b += x - y;
      set($('.bal', r), x || y ? fmt(b) : '');
    });
    set($('.td', t), hasEntry ? fmt(d) : '');
    set($('.tc', t), hasEntry ? fmt(c) : '');
  },

  // Stock Card: balance = previous balance + receipt - issue
  stock(t) {
    let b = 0;
    $$('tbody tr', t).forEach((r) => {
      const x = num($('.rq', r).value), y = num($('.iq', r).value);
      b += x - y;
      set($('.bq', r), x || y ? String(+b.toFixed(4)) : '');
    });
  },

  // Supplies Ledger Card: receipt, issue and balance with costs (moving average)
  supply(t) {
    let bq = 0, bt = 0, bc = 0;
    $$('tbody tr', t).forEach((r) => {
      const rq = num($('.rq', r).value);
      const rc = num($('.rc', r).value);
      const iq = num($('.iq', r).value);
      const ie = $('.ic', r);
      let ic = num(ie.value);
      ie.placeholder = iq && bc ? fmt(bc) : '';  // suggested issue cost
      if (!ic) ic = bc;                           // use the average cost if blank
      const rt = rq * rc, it = iq * ic;
      bq += rq - iq;
      bt += rt - it;
      bc = bq > 0 ? bt / bq : 0;
      const any = rq || iq;
      set($('.rt', r), rt ? fmt(rt) : '');
      set($('.it', r), it ? fmt(it) : '');
      set($('.bq', r), any ? String(+bq.toFixed(4)) : '');
      set($('.bc', r), any && bq ? fmt(bc) : '');
      set($('.bt', r), any ? fmt(bt) : '');
    });
  },

  // Journal Entry Voucher / accounting entries:
  // total debit, total credit and a balance check message
  jev(t) {
    let d = 0, c = 0;
    let hasEntry = false;
    $$('tbody tr', t).forEach((r) => {
      const debit = num($('.dr', r).value), credit = num($('.cr', r).value);
      d += debit;
      c += credit;
      hasEntry = hasEntry || debit !== 0 || credit !== 0;
    });
    set($('.td', t), hasEntry ? fmt(d) : '');
    set($('.tc', t), hasEntry ? fmt(c) : '');
    const m = $('.msg', t);
    if (m) {
      const x = Math.round((d - c) * 100) / 100;
      m.textContent = !hasEntry ? '' : x === 0 ? 'Debit = Credit' : 'Out of balance by ' + fmt(Math.abs(x));
      m.className = 'msg no-print ' + (!hasEntry ? '' : x ? 'bad' : 'ok');
    }
  },

  // Liquidation Report: total spent, refund and amount to be reimbursed
  liq(t) {
    let s = 0;
    $$('tbody .amt', t).forEach((e) => (s += num(e.value)));
    const advance = num($('#cashAdvance', t).value);
    const hasSpent = $$('tbody .amt', t).some((e) => e.value.trim() !== '');
    set($('#totalSpent', t), hasSpent ? fmt(s) : '');
    set($('#amountRefunded', t), advance > s ? fmt(advance - s) : '');
    set($('#reimbursed', t), s > advance ? fmt(s - advance) : '');
  },
};

// Recompute every table on the page
function recalc() {
  $$('table[data-calc]').forEach((t) => calc[t.dataset.calc] && calc[t.dataset.calc](t));
}


// ===== Auto-save (stored in this browser only, one key per form) =====
const KEY = 'ngas:' + location.pathname.split('/').pop();
const FORM_KEY = location.pathname.split('/').pop();
const REC_KEY = 'ngas:rec:' + FORM_KEY;      // remembers which saved record is open

// State of the saved-records feature
let currentRecordId = Number(localStorage.getItem(REC_KEY)) || null; // record being edited (for Update)
let cloudState = null;          // form snapshot at the last save / open (used for the unsaved-changes warning)
let loggedIn = false;
let allRecords = [];            // list shown in Saved Records
let skipUnloadWarning = false;
let opening = false;

// Copy typed values into the HTML so they can be saved
function snapshot() {
  const s = $('.sheet');
  $$('input,textarea', s).forEach((e) => {
    if (e.type === 'checkbox') e.toggleAttribute('checked', e.checked);
    else if (e.tagName === 'TEXTAREA') e.textContent = e.value;
    else {
      const value = e.classList.contains('money') && e.value.trim()
        ? String(parseMoney(e.value))
        : e.value;
      e.setAttribute('value', value);
    }
  });
  return s.innerHTML;
}

// Save the current form
function save() {
  if (!$('.sheet')) return;
  try {
    localStorage.setItem(KEY, snapshot());
    const s = $('#status');
    if (s) s.textContent = 'Auto-saved in this browser at ' + new Date().toLocaleTimeString();
  } catch (e) {}
}

// Text around a field (its label or table cell). Used to match fields when an old
// saved record was made with a different version of the form.
function fieldContext(control) {
  const holder = control.closest('label') || control.closest('td,th');
  if (!holder) return '';
  const copy = holder.cloneNode(true);
  $$('input,textarea,select', copy).forEach((c) => c.remove());
  return copy.textContent.replace(/\s+/g, ' ').trim().slice(0, 60).toLowerCase();
}

function fillControl(control, savedControl) {
  if (control.type === 'checkbox') control.checked = savedControl.hasAttribute('checked');
  else control.value = savedControl.value;
}

let lastRestoreLoose = false;   // true when an older record was opened in a changed form layout

// Restore saved data in place so form-specific scripts keep their table references.
// Old records always open: matching fields are filled, anything that no longer exists is skipped.
function restore(saved) {
  const sheet = $('.sheet');
  if (!sheet || typeof saved !== 'string') return false;
  lastRestoreLoose = false;

  const savedSheet = document.createElement('div');
  savedSheet.innerHTML = saved;

  // 1. Table rows
  const bodies = $$('tbody', sheet);
  const savedBodies = $$('tbody', savedSheet);
  if (bodies.length !== savedBodies.length) lastRestoreLoose = true;
  const cellCount = (body) => (body.rows[0] ? body.rows[0].cells.length : 0);
  bodies.forEach((body, i) => {
    const savedBody = savedBodies[i];
    if (savedBody && cellCount(savedBody) === cellCount(body)) body.innerHTML = savedBody.innerHTML;
    else lastRestoreLoose = true;
  });

  // 2. Fields outside the tables (header, footer, signatures)
  const outside = (root) => $$('input,textarea', root).filter((c) => !c.closest('tbody'));
  const current = outside(sheet);
  const old = outside(savedSheet);
  if (current.length === old.length) {
    current.forEach((control, i) => fillControl(control, old[i]));
  } else {
    lastRestoreLoose = true;
    const pool = new Map();
    old.forEach((control) => {
      const key = fieldContext(control);
      if (!pool.has(key)) pool.set(key, []);
      pool.get(key).push(control);
    });
    current.forEach((control) => {
      const list = pool.get(fieldContext(control));
      if (list && list.length) fillControl(control, list.shift());
    });
  }

  // 3. PAID stamp
  setPaid(!!$('.paid-stamp.show', savedSheet));
  return true;
}

function formHasValues() {
  return $$('input,textarea', $('.sheet')).some((control) => control.value.trim() !== '');
}

function refreshForm() {
  const sheet = $('.sheet');
  formatMoneyFields(sheet);
  recalc();
  $$('tbody', sheet).forEach((body) => {
    const control = $('input,textarea', body);
    if (control) control.dispatchEvent(new Event('input', { bubbles: true }));
  });
  $$('input,textarea', sheet).filter((control) => !control.closest('tbody')).forEach((control) => {
    control.dispatchEvent(new Event('input', { bubbles: true }));
  });
  save();
}

function formStatus(message) {
  const status = $('#status');
  if (status) status.textContent = message;
  const savedMsg = $('#savedMsg');
  if (savedMsg) savedMsg.textContent = message;   // also show it next to the list
}

function errorText(error) {
  return error instanceof Error ? error.message : String(error);
}

// True when the form differs from the last version saved to / opened from Supabase
function isDirty() {
  try {
    return $('.sheet') && cloudState !== null && snapshot() !== cloudState;
  } catch (e) {
    return false;
  }
}


// ===== Record names =====
const RECORD_NAME_LABELS = {
  'disbursement-voucher.html': [/DV\s*No\.?/i, /Payee/i],
  'general-ledger.html': [/Account Name/i, /Account Title/i],
  'journal-voucher.html': [/JEV\s*No\.?/i],
  'liquidation-report.html': [/Serial No\.?/i, /Period Covered/i],
  'purchase-order.html': [/P\.O\.\s*No\.?/i, /Supplier/i],
  'purchase-request.html': [/PR\s*No\.?/i, /Office\/Section/i],
  'stock-card.html': [/Item\b/i, /Stock No\.?/i],
  'subsidiary-ledger.html': [/Account of/i],
  'supplies-ledger.html': [/Item\b/i, /Stock No\.?/i],
};

function labelText(label) {
  if (!label) return '';
  const copy = label.cloneNode(true);
  $$('input,textarea,select', copy).forEach((control) => control.remove());
  return copy.textContent.replace(/\s+/g, ' ').replace(/\s*:\s*$/, '').trim();
}

function shorten(value) {
  const text = value.replace(/\s+/g, ' ').trim();
  return text.length > 48 ? text.slice(0, 45) + '...' : text;
}

function recordName() {
  const sheet = $('.sheet');
  const patterns = RECORD_NAME_LABELS[FORM_KEY] || [];
  const parts = patterns.map((pattern) => {
    const label = $$('label', sheet).find((candidate) => {
      const control = $('input,textarea', candidate);
      return control && control.value.trim() && pattern.test(labelText(candidate));
    });
    if (!label) return '';
    return labelText(label) + ': ' + shorten($('input,textarea', label).value);
  }).filter(Boolean);

  if (!parts.length) {
    $$('input,textarea', sheet)
      .filter((control) => control.value.trim() && !control.dataset.shared && !control.readOnly && control.type !== 'checkbox')
      .slice(0, 2)
      .forEach((control) => {
        const label = labelText(control.closest('label'));
        parts.push((label ? label + ': ' : '') + shorten(control.value));
      });
  }

  return parts.slice(0, 2).join(' | ') || document.title.replace(/\s+-\s+.*/, '');
}


// ===== Shared fields (type once, fills every form) =====
// Entity Name and Fund Cluster already use data-shared in the HTML.
// These are added automatically by label. Payee is NOT shared because it changes with every voucher.
const AUTO_SHARED = {
  office: /Office\s*\/\s*Section/i,
  rcc: /Responsibility Center Code/i,
};

function tagSharedFields() {
  $$('label', $('.sheet')).forEach((label) => {
    const control = $('input', label);
    if (!control || control.dataset.shared || control.readOnly || control.type !== 'text') return;
    const text = labelText(label);
    for (const [key, pattern] of Object.entries(AUTO_SHARED)) {
      if (pattern.test(text)) { control.dataset.shared = key; break; }
    }
  });
}


// ===== Suggestions (remembers what you typed before) =====
const SUGGEST_FIELDS = {
  payee: /Payee/i,
  supplier: /Supplier/i,
  office: /Office\s*\/\s*Section/i,
  item: /Item\b/i,
};

function suggestTargets() {
  const out = [];
  $$('label', $('.sheet')).forEach((label) => {
    const control = $('input', label);
    if (!control || control.readOnly || control.type !== 'text') return;
    const text = labelText(label);
    for (const [key, pattern] of Object.entries(SUGGEST_FIELDS)) {
      if (pattern.test(text)) { out.push({ control, key }); break; }
    }
  });
  return out;
}

function getSuggestions(key) {
  try { return JSON.parse(localStorage.getItem('suggest:' + key)) || []; } catch (e) { return []; }
}

function refreshDatalist(key) {
  let list = document.getElementById('dl-' + key);
  if (!list) {
    list = document.createElement('datalist');
    list.id = 'dl-' + key;
    document.body.appendChild(list);
  }
  list.replaceChildren(...getSuggestions(key).map((value) => {
    const option = document.createElement('option');
    option.value = value;
    return option;
  }));
}

function addSuggestion(key, value) {
  value = String(value || '').trim();
  if (!value || value.length > 80) return;
  const list = getSuggestions(key).filter((v) => v.toLowerCase() !== value.toLowerCase());
  list.unshift(value);
  try { localStorage.setItem('suggest:' + key, JSON.stringify(list.slice(0, 100))); } catch (e) {}
  refreshDatalist(key);
}

function setupSuggestions() {
  suggestTargets().forEach(({ control, key }) => {
    control.setAttribute('list', 'dl-' + key);
    control.setAttribute('autocomplete', 'off');
    refreshDatalist(key);
  });
}

function learnSuggestions() {
  suggestTargets().forEach(({ control, key }) => addSuggestion(key, control.value));
}


// ===== Saved Records (Supabase) =====
const TRASH_DAYS = 30;          // auto-delete from Recycle Bin after 30 days
let trashRecords = [];          // list shown in the Recycle Bin

function addRecordStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .saved-records .rec-search { width: 100%; max-width: 360px; padding: 6px 10px; margin: 0 0 10px; box-sizing: border-box; }
    .saved-records tr.clickable { cursor: pointer; }
    .saved-records tr.clickable:hover { background: #eef6ee; }
    .saved-records tr.current { background: #fff4cc; }
    .saved-records tr.current td:first-child::before { content: "Editing: "; font-weight: 600; }
    .saved-records .rec-msg { margin: 0 0 8px; font-size: 13px; color: #555; }
    .saved-records td:last-child { white-space: nowrap; width: 1%; }
    .saved-records td:last-child button { margin-left: 4px; }
  `;
  document.head.appendChild(style);
}

function addSavedRecordsList() {
  addRecordStyles();

  const section = document.createElement('section');
  section.id = 'savedRecords';
  section.className = 'saved-records no-print';

  const heading = document.createElement('h2');
  heading.textContent = 'Saved Records';
  section.appendChild(heading);

  const msg = document.createElement('p');
  msg.id = 'savedMsg';
  msg.className = 'rec-msg';
  msg.textContent = 'Click a row (or Open) to fill the form with that record.';
  section.appendChild(msg);

  const search = document.createElement('input');
  search.type = 'search';
  search.id = 'savedSearch';
  search.className = 'rec-search';
  search.placeholder = 'Search saved records...';
  search.addEventListener('input', (e) => {
    e.stopPropagation(); // keep the form's auto-save from reacting to the search box
    renderSavedRecords();
  });
  section.appendChild(search);

  const table = document.createElement('table');
  table.innerHTML = '<thead><tr><th>Name</th><th>Date Saved</th><th></th></tr></thead><tbody id="savedRecordsList"></tbody>';
  section.appendChild(table);
  $('.sheet').insertAdjacentElement('afterend', section);
  renderSavedRecords([]);
  addRecycleBin();
}

function renderSavedRecords(records) {
  if (Array.isArray(records)) allRecords = records;
  const list = $('#savedRecordsList');
  if (!list) return;
  list.replaceChildren();

  const term = (($('#savedSearch') || {}).value || '').trim().toLowerCase();
  const shown = !term ? allRecords : allRecords.filter((record) => {
    const date = new Date(record.created_at);
    const dateText = Number.isNaN(date.getTime()) ? '' : date.toLocaleString();
    return ((record.record_name || '') + ' ' + dateText).toLowerCase().includes(term);
  });

  if (!shown.length) {
    const row = list.insertRow();
    const cell = row.insertCell();
    cell.colSpan = 3;
    cell.textContent = allRecords.length ? 'No matching records.' : 'No saved records yet.';
    return;
  }

  shown.forEach((record) => {
    const row = list.insertRow();
    row.className = 'clickable' + (record.id === currentRecordId ? ' current' : '');
    row.title = 'Click to open this record';
    row.insertCell().textContent = record.record_name || document.title;
    const date = new Date(record.created_at);
    row.insertCell().textContent = Number.isNaN(date.getTime()) ? '' : date.toLocaleString();

    const action = row.insertCell();
    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.textContent = 'Open';
    openBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openSavedRecord(record);
    });
    action.appendChild(openBtn);
    const del = document.createElement('button');
    del.type = 'button';
    del.textContent = 'Delete';
    del.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteSavedRecord(record, del);
    });
    action.appendChild(del);

    row.addEventListener('click', () => openSavedRecord(record));
  });
}

async function requireSession() {
  if (typeof db === 'undefined') throw new Error('Supabase connection is unavailable.');
  const { data: { session }, error } = await db.auth.getSession();
  if (error) throw error;
  if (!session) throw new Error('Please log in first.');
  return session;
}

// Remember which saved record is open (so Update knows what to replace)
function setCurrent(id) {
  currentRecordId = id || null;
  try {
    if (currentRecordId) localStorage.setItem(REC_KEY, String(currentRecordId));
    else localStorage.removeItem(REC_KEY);
  } catch (e) {}
  refreshButtons();
  renderSavedRecords();
}

function refreshButtons() {
  const saveBtn = $('#cloudSaveBtn');
  const updateBtn = $('#cloudUpdateBtn');
  if (saveBtn) saveBtn.disabled = !loggedIn;
  if (updateBtn) updateBtn.disabled = !(loggedIn && currentRecordId);
}

async function loadSavedRecords(userId) {
  const { data, error } = await db.from('form_saves')
    .select('id, record_name, created_at')
    .eq('user_id', userId)
    .eq('form_key', FORM_KEY)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false });
  if (error) throw error;
  // The remembered record may have been deleted already
  if (currentRecordId && !data.some((r) => r.id === currentRecordId)) {
    currentRecordId = null;
    try { localStorage.removeItem(REC_KEY); } catch (e) {}
    refreshButtons();
  }
  renderSavedRecords(data);
  await loadTrash(userId);
  return data.length;
}

function setBusy(button, text) {
  if (!button.dataset.label) button.dataset.label = button.textContent;
  button.disabled = true;
  button.textContent = text;
}

function unsetBusy(button) {
  button.textContent = button.dataset.label || button.textContent;
  refreshButtons();
}

// Save as a NEW record (also works as "duplicate": open a record, edit, Save as New)
async function saveToSupabase(button) {
  setBusy(button, 'Saving...');
  save();
  learnSuggestions();
  const formState = snapshot();
  const name = recordName();
  formStatus('Saving to Supabase...');

  try {
    const session = await requireSession();
    const { data, error } = await db.from('form_saves').insert({
      user_id: session.user.id,
      form_key: FORM_KEY,
      record_name: name,
      form_state: formState,
    }).select('id').single();
    if (error) throw error;

    cloudState = formState;
    currentRecordId = data.id;
    try { localStorage.setItem(REC_KEY, String(data.id)); } catch (e) {}
    formStatus('Saved new record "' + name + '" to Supabase.');
    try {
      await loadSavedRecords(session.user.id);
    } catch (error) {
      formStatus('Saved to Supabase, but the list could not refresh: ' + errorText(error));
    }
  } catch (error) {
    formStatus('Supabase save failed: ' + errorText(error));
  } finally {
    unsetBusy(button);
  }
}

// Replace the record that is currently open
async function updateSupabaseRecord(button) {
  if (!currentRecordId) {
    formStatus('Open a saved record first, or use Save as New.');
    return;
  }
  const record = allRecords.find((r) => r.id === currentRecordId);
  const label = record ? record.record_name : 'this record';
  if (!confirm('Replace the saved record "' + label + '" with the current form data?')) return;

  setBusy(button, 'Updating...');
  save();
  learnSuggestions();
  const formState = snapshot();
  const name = recordName();
  formStatus('Updating record...');

  try {
    const session = await requireSession();
    const { data, error } = await db.from('form_saves')
      .update({ record_name: name, form_state: formState })
      .eq('id', currentRecordId)
      .eq('user_id', session.user.id)
      .eq('form_key', FORM_KEY)
      .is('deleted_at', null)
      .select('id');
    if (error) throw error;
    if (!data || !data.length) {
      setCurrent(null);
      throw new Error('That record no longer exists. Use Save as New.');
    }

    cloudState = formState;
    formStatus('Updated "' + name + '".');
    try {
      await loadSavedRecords(session.user.id);
    } catch (error) {
      formStatus('Updated, but the list could not refresh: ' + errorText(error));
    }
  } catch (error) {
    formStatus('Update failed: ' + errorText(error));
  } finally {
    unsetBusy(button);
  }
}

// Soft delete: move the record to the Recycle Bin
async function deleteSavedRecord(record, button) {
  if (!confirm('Move "' + (record.record_name || 'this record') + '" to the Recycle Bin?')) return;
  button.disabled = true;
  try {
    const session = await requireSession();
    const { error } = await db.from('form_saves')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', record.id)
      .eq('user_id', session.user.id)
      .eq('form_key', FORM_KEY);
    if (error) throw error;
    if (record.id === currentRecordId) setCurrent(null);
    await loadSavedRecords(session.user.id);
    formStatus('Moved "' + record.record_name + '" to the Recycle Bin.');
  } catch (error) {
    formStatus('Unable to delete: ' + errorText(error));
    button.disabled = false;
  }
}


// ===== Recycle Bin =====
async function loadTrash(userId) {
  try {
    // Permanently remove items older than TRASH_DAYS
    const cutoff = new Date(Date.now() - TRASH_DAYS * 86400000).toISOString();
    await db.from('form_saves').delete()
      .eq('user_id', userId).eq('form_key', FORM_KEY).lt('deleted_at', cutoff);

    const { data, error } = await db.from('form_saves')
      .select('id, record_name, deleted_at')
      .eq('user_id', userId)
      .eq('form_key', FORM_KEY)
      .not('deleted_at', 'is', null)
      .order('deleted_at', { ascending: false });
    if (error) throw error;
    trashRecords = data;
  } catch (e) {
    trashRecords = [];
  }
  renderTrash();
}

function addRecycleBin() {
  const records = $('#savedRecords');
  if (!records) return;

  // Button beside the "Saved Records" heading
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'trashToggle';
  btn.style.cssText = 'float:right;';
  btn.addEventListener('click', () => {
    const panel = $('#recycleBin');
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
  });
  records.insertBefore(btn, records.firstChild);

  // Recycle Bin panel
  const panel = document.createElement('section');
  panel.id = 'recycleBin';
  panel.className = 'saved-records no-print';
  panel.style.display = 'none';
  panel.innerHTML =
    '<h2>Recycle Bin</h2>' +
    '<p class="rec-msg">Deleted records stay here for ' + TRASH_DAYS + ' days, then are removed permanently.</p>' +
    '<button type="button" id="emptyTrashBtn" style="margin-bottom:8px;">Empty Recycle Bin</button>' +
    '<table><thead><tr><th>Name</th><th>Date Deleted</th><th></th></tr></thead>' +
    '<tbody id="trashList"></tbody></table>';
  records.insertAdjacentElement('afterend', panel);
  $('#emptyTrashBtn').addEventListener('click', (e) => emptyTrash(e.target));
  renderTrash();
}

function renderTrash() {
  const toggle = $('#trashToggle');
  if (toggle) toggle.textContent = 'Recycle Bin (' + trashRecords.length + ')';
  const empty = $('#emptyTrashBtn');
  if (empty) empty.disabled = !trashRecords.length;
  const list = $('#trashList');
  if (!list) return;
  list.replaceChildren();

  if (!trashRecords.length) {
    const cell = list.insertRow().insertCell();
    cell.colSpan = 3;
    cell.textContent = 'Recycle Bin is empty.';
    return;
  }

  trashRecords.forEach((record) => {
    const row = list.insertRow();
    row.insertCell().textContent = record.record_name || document.title;
    const d = new Date(record.deleted_at);
    row.insertCell().textContent = Number.isNaN(d.getTime()) ? '' : d.toLocaleString();

    const action = row.insertCell();
    const restoreBtn = document.createElement('button');
    restoreBtn.type = 'button';
    restoreBtn.textContent = 'Restore';
    restoreBtn.addEventListener('click', () => restoreRecord(record, restoreBtn));
    action.appendChild(restoreBtn);

    const purgeBtn = document.createElement('button');
    purgeBtn.type = 'button';
    purgeBtn.textContent = 'Delete Permanently';
    purgeBtn.addEventListener('click', () => purgeRecord(record, purgeBtn));
    action.appendChild(purgeBtn);
  });
}

async function restoreRecord(record, button) {
  button.disabled = true;
  try {
    const session = await requireSession();
    const { error } = await db.from('form_saves')
      .update({ deleted_at: null })
      .eq('id', record.id)
      .eq('user_id', session.user.id)
      .eq('form_key', FORM_KEY);
    if (error) throw error;
    await loadSavedRecords(session.user.id);
    formStatus('Restored "' + record.record_name + '".');
  } catch (error) {
    formStatus('Unable to restore: ' + errorText(error));
    button.disabled = false;
  }
}

async function purgeRecord(record, button) {
  if (!confirm('Permanently delete "' + (record.record_name || 'this record') + '"? This cannot be undone.')) return;
  button.disabled = true;
  try {
    const session = await requireSession();
    const { error } = await db.from('form_saves')
      .delete()
      .eq('id', record.id)
      .eq('user_id', session.user.id)
      .eq('form_key', FORM_KEY)
      .not('deleted_at', 'is', null);
    if (error) throw error;
    await loadTrash(session.user.id);
    formStatus('Permanently deleted "' + record.record_name + '".');
  } catch (error) {
    formStatus('Unable to delete permanently: ' + errorText(error));
    button.disabled = false;
  }
}

async function emptyTrash(button) {
  if (!trashRecords.length) return;
  if (!confirm('Permanently delete all ' + trashRecords.length + ' item(s) in the Recycle Bin? This cannot be undone.')) return;
  button.disabled = true;
  try {
    const session = await requireSession();
    const { error } = await db.from('form_saves')
      .delete()
      .eq('user_id', session.user.id)
      .eq('form_key', FORM_KEY)
      .not('deleted_at', 'is', null);
    if (error) throw error;
    await loadTrash(session.user.id);
    formStatus('Recycle Bin emptied.');
  } catch (error) {
    formStatus('Unable to empty Recycle Bin: ' + errorText(error));
    button.disabled = false;
  }
}


async function openSavedRecord(record) {
  if (opening) return;
  opening = true;
  try {
    const session = await requireSession();

    const { data, error } = await db.from('form_saves')
      .select('form_state')
      .eq('id', record.id)
      .eq('user_id', session.user.id)
      .eq('form_key', FORM_KEY)
      .maybeSingle();
    if (error) throw error;
    if (!data) {
      formStatus('This saved record was not found.');
      return;
    }

    if (isDirty() && !confirm('You have unsaved changes. Open "' + record.record_name + '" and replace the current form data?')) return;

    if (!restore(data.form_state)) {
      formStatus('This saved record does not match the current form version.');
      return;
    }
    refreshForm();
    cloudState = snapshot();
    learnSuggestions();
    setCurrent(record.id);
    formStatus('Opened "' + record.record_name + '". Edit, then Update Record, or Save as New to make a copy.'
      + (lastRestoreLoose ? ' (This record was saved with an older form layout, so a few fields may be blank.)' : ''));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (error) {
    formStatus('Unable to open saved record: ' + errorText(error));
  } finally {
    opening = false;
  }
}

async function loadFromSupabase() {
  const button = $('#cloudSaveBtn');
  if (!button) return;

  try {
    if (typeof db === 'undefined') throw new Error('Supabase connection is unavailable.');
    const { data: { session }, error: authError } = await db.auth.getSession();
    if (authError) throw authError;
    if (!session) {
      loggedIn = false;
      refreshButtons();
      formStatus('Log in to save this form to Supabase.');
      return;
    }
    loggedIn = true;
    refreshButtons();

    const count = await loadSavedRecords(session.user.id);
    formStatus(count
      ? count + ' saved record(s). Click a row to open it.'
      : 'No saved records yet. Fill in the form and select Save as New.');
  } catch (error) {
    formStatus('Unable to load from Supabase: ' + errorText(error));
  }
}

function addSupabaseSaveButton() {
  const toolbar = $('.toolbar');
  const status = $('#status');
  if (!toolbar || !status) return;

  const saveBtn = document.createElement('button');
  saveBtn.type = 'button';
  saveBtn.id = 'cloudSaveBtn';
  saveBtn.className = 'pri';
  saveBtn.textContent = 'Save as New';
  saveBtn.title = 'Save this form as a new record';
  saveBtn.disabled = true;
  saveBtn.addEventListener('click', () => saveToSupabase(saveBtn));

  const updateBtn = document.createElement('button');
  updateBtn.type = 'button';
  updateBtn.id = 'cloudUpdateBtn';
  updateBtn.textContent = 'Update Record';
  updateBtn.title = 'Replace the saved record you opened';
  updateBtn.disabled = true;
  updateBtn.addEventListener('click', () => updateSupabaseRecord(updateBtn));

  status.insertAdjacentElement('afterend', saveBtn);
  saveBtn.insertAdjacentElement('afterend', updateBtn);
}


// ===== Paid stamp =====
function ensureStamp() {
  const sheet = $('.sheet');
  let stamp = $('.paid-stamp', sheet);
  if (!stamp) {
    stamp = document.createElement('div');
    stamp.className = 'paid-stamp';
    stamp.textContent = 'PAID';
    stamp.setAttribute('aria-hidden', 'true');
    sheet.appendChild(stamp);
  }
  return stamp;
}

function isPaid() {
  const stamp = $('.sheet .paid-stamp');
  return !!stamp && stamp.classList.contains('show');
}

function setPaid(paid) {
  ensureStamp().classList.toggle('show', paid);
  const btn = $('#paidBtn');
  if (btn) {
    btn.classList.toggle('on', paid);
    btn.textContent = paid ? 'Unmark Paid' : 'Paid';
  }
}

function addPaidButton() {
  const toolbar = $('.toolbar');
  if (!toolbar || !$('.sheet')) return;
  ensureStamp();

  let btn = $('#paidBtn');            // use your existing Paid button if the form already has one
  if (!btn) {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'paidBtn';
    const anchor = $('#cloudUpdateBtn');
    if (anchor) anchor.insertAdjacentElement('afterend', btn);
    else toolbar.appendChild(btn);
  }
  btn.classList.add('paid');
  btn.title = 'Mark this form as paid (violet PAID stamp)';
  btn.addEventListener('click', () => {
    setPaid(!isPaid());
    save();                           // auto-save + makes "Update Record" detect the change
  });
  setPaid(isPaid());
}


// ===== Row and form buttons =====

// Add a blank row (copy of the last row)
function addRow(id) {
  const b = $('#' + id + ' tbody');
  const c = b.rows[b.rows.length - 1].cloneNode(true);
  $$('input,textarea', c).forEach((e) => {
    if (e.type === 'checkbox') e.checked = false;
    else { e.value = ''; e.removeAttribute('value'); }
  });
  b.appendChild(c);
  recalc();
  save();
}

// Remove the last row (at least one row stays)
function removeRow(id) {
  const b = $('#' + id + ' tbody');
  if (b.rows.length > 1) {
    b.deleteRow(-1);
    recalc();
    save();
  }
}

// Clear the current form
function clearForm() {
  if (confirm('Clear this form in this browser? Supabase saved records will remain available in the list below.')) {
    skipUnloadWarning = true;
    localStorage.removeItem(KEY);
    localStorage.removeItem(REC_KEY);
    location.reload();
  }
}

// Delete all saved data of all forms (used by the menu page)
function resetAll() {
  if (confirm('Delete ALL form data saved in this browser? Supabase data will not be deleted.')) {
    skipUnloadWarning = true;
    Object.keys(localStorage)
      .filter((k) => k.startsWith('ngas:') || k.startsWith('shared:'))
      .forEach((k) => localStorage.removeItem(k));
    location.reload();
  }
}

// Print / Save as PDF
function printForm() {
  document.activeElement && document.activeElement.blur();
  save();
  if (window.self === window.top) {
    window.print();
    return;
  }

  const printWindow = window.open(location.href, '_blank');
  if (!printWindow) {
    window.alert('Allow pop-ups for this site to print the form.');
    return;
  }
  printWindow.addEventListener('load', () => {
    printWindow.addEventListener('afterprint', () => printWindow.close(), { once: true });
    printWindow.focus();
    printWindow.print();
  }, { once: true });
}

// Create the starting number of rows (data-rows) when a form is opened for the first time
function expand() {
  $$('table[data-rows]').forEach((t) => {
    const b = $('tbody', t);
    while (b.rows.length < +t.dataset.rows) {
      const c = b.rows[0].cloneNode(true);
      $$('input,textarea', c).forEach((e) => { e.value = ''; });
      b.appendChild(c);
    }
  });
}

function formatMoneyFields(root = document) {
  $$('input.money', root).forEach((input) => {
    if (input.type === 'number') {
      input.type = 'text';
      input.inputMode = 'decimal';
    }
    if (input.value.trim() !== '') input.value = formatMoney(input.value);
  });
}

// ===== Start-up =====
// Restore saved data, fill the shared fields, then compute
document.addEventListener('DOMContentLoaded', () => {
  renderLucideIcons();
  let restored = false;
  if ($('.sheet')) {
    const d = localStorage.getItem(KEY);
    if (d) {
      restored = restore(d);
      if (!restored) expand();
    }
    else expand();
    formatMoneyFields($('.sheet'));
    tagSharedFields();
    setupSuggestions();
    addSupabaseSaveButton();
    addPaidButton();
    addSavedRecordsList();
  }
  $$('[data-shared]').forEach((e) => {
    if (!e.value) e.value = localStorage.getItem('shared:' + e.dataset.shared) || '';
  });
  recalc();
  if (restored) {
    $$('tbody', $('.sheet')).forEach((body) => {
      const input = $('input', body);
      if (input) input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }
  if ($('.sheet')) {
    learnSuggestions();
    cloudState = snapshot();   // baseline for the unsaved-changes warning
    loadFromSupabase();
  }
});

// On every keystroke: save shared fields, recompute and auto-save
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.dataset && t.dataset.shared) localStorage.setItem('shared:' + t.dataset.shared, t.value);
  recalc();
  save();
});

// Also save when a checkbox or date changes
document.addEventListener('change', () => save());

// Warn before leaving the page with changes that are not saved to Supabase
window.addEventListener('beforeunload', (e) => {
  if (skipUnloadWarning || !$('.sheet')) return;
  if (isDirty()) {
    e.preventDefault();
    e.returnValue = '';
  }
});

// When a form is opened inside the main menu (iframe), hide its back link.
if (window.self !== window.top) {
  document.addEventListener('DOMContentLoaded', () => {
    const back = $('.toolbar a[href*="index.html"]');
    if (back) back.style.display = 'none';
    const title = $('.toolbar > b');
    if (title) title.style.display = 'none';
  });
}

document.addEventListener('focusin', (e) => {
  const input = e.target;
  if (!input.classList || !input.classList.contains('money') || input.readOnly) return;
  if (input.type === 'number') {
    input.type = 'text';
    input.inputMode = 'decimal';
  }
  input.value = input.value.replace(/,/g, '');
});

// Format money fields when the user leaves the cell.
document.addEventListener('focusout', (e) => {
  const input = e.target;
  if (input.classList && input.classList.contains('money') && !input.readOnly) {
    input.value = formatMoney(input.value);
    recalc();
    save();
  }
});

// Remember Payee / Supplier / Office / Item values for the suggestion lists
document.addEventListener('focusout', (e) => {
  const t = e.target;
  const list = t.getAttribute && t.getAttribute('list');
  if (list && list.startsWith('dl-')) addSuggestion(list.slice(3), t.value);
});

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
    e.preventDefault();
    printForm();
  }
});
