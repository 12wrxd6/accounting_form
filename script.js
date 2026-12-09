// ===== Tab icon (favicon) =====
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

const set = (e, v) => {
  if (!e) return;
  e.value = (e.type === 'number' && typeof v === 'string') ? v.replace(/,/g, '') : v;
};

// ===== Amount in words =====
const U = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
  'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const T = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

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

function words(n) {
  n = Math.round(n * 100) / 100;
  const p = Math.floor(n), c = Math.round((n - p) * 100);
  if (!p && !c) return '';
  let s = p ? conv(p) + (p > 1 ? ' Pesos' : ' Peso') : '';
  if (c) s += (s ? ' and ' : '') + conv(c) + (c > 1 ? ' Centavos' : ' Centavo');
  return s + ' Only';
}

// ===== Auto-computation =====
const calc = {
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

  stock(t) {
    let b = 0;
    $$('tbody tr', t).forEach((r) => {
      const x = num($('.rq', r).value), y = num($('.iq', r).value);
      b += x - y;
      set($('.bq', r), x || y ? String(+b.toFixed(4)) : '');
    });
  },

  supply(t) {
    let bq = 0, bt = 0, bc = 0;
    $$('tbody tr', t).forEach((r) => {
      const rq = num($('.rq', r).value);
      const rc = num($('.rc', r).value);
      const iq = num($('.iq', r).value);
      const ie = $('.ic', r);
      let ic = num(ie.value);
      ie.placeholder = iq && bc ? fmt(bc) : '';
      if (!ic) ic = bc;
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

function recalc() {
  $$('table[data-calc]').forEach((t) => calc[t.dataset.calc] && calc[t.dataset.calc](t));
}

// ===== Storage Keys (Multi-User Scoped) =====
const FORM_KEY = location.pathname.split('/').pop();
let currentUserId = null;

function draftKey() {
  return currentUserId ? `ngas:${currentUserId}:${FORM_KEY}` : `ngas:${FORM_KEY}`;
}
function recKey() {
  return currentUserId ? `ngas:rec:${currentUserId}:${FORM_KEY}` : `ngas:rec:${FORM_KEY}`;
}
function sharedKey(k) {
  return currentUserId ? `shared:${currentUserId}:${k}` : `shared:${k}`;
}

let currentRecordId = Number(localStorage.getItem(recKey())) || null;
let cloudState = null;
let loggedIn = false;
let allRecords = [];
let skipUnloadWarning = false;
let opening = false;
let autoSaveTimer = null;
let cloudQueue = Promise.resolve();

function queueCloudTask(fn) {
  cloudQueue = cloudQueue.then(fn, fn);
  return cloudQueue;
}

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

function save() {
  if (!$('.sheet')) return;
  try {
    localStorage.setItem(draftKey(), snapshot());
    const s = $('#status');
    if (s) s.textContent = 'Auto-saved in browser at ' + new Date().toLocaleTimeString();
  } catch (e) {}
}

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

let lastRestoreLoose = false;

function restore(saved) {
  const sheet = $('.sheet');
  if (!sheet || typeof saved !== 'string') return false;
  lastRestoreLoose = false;

  const savedSheet = document.createElement('div');
  savedSheet.innerHTML = saved;

  const bodies = $$('tbody', sheet);
  const savedBodies = $$('tbody', savedSheet);
  if (bodies.length !== savedBodies.length) lastRestoreLoose = true;
  const cellCount = (body) => (body.rows[0] ? body.rows[0].cells.length : 0);
  bodies.forEach((body, i) => {
    const savedBody = savedBodies[i];
    if (savedBody && cellCount(savedBody) === cellCount(body)) body.innerHTML = savedBody.innerHTML;
    else lastRestoreLoose = true;
  });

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

  setPaid(!!$('.paid-stamp.show', savedSheet));
  return true;
}

// Check if form has user-entered values (ignoring auto-shared Entity/Fund unless non-shared fields are filled, or any table row has data)
function formHasValues() {
  const sheet = $('.sheet');
  if (!sheet) return false;
  const controls = $$('input,textarea', sheet);
  const hasSpecific = controls.some((c) => {
    if (c.readOnly || c.dataset.shared) return false;
    if (c.type === 'checkbox') return c.checked;
    return c.value.trim() !== '';
  });
  return hasSpecific || isPaid();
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
  if (savedMsg) savedMsg.textContent = message;
}

function errorText(error) {
  return error instanceof Error ? error.message : String(error);
}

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

// ===== Shared fields =====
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

// ===== Suggestions =====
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

// ===== Saved Records UI & Modals (Details + Confirm Delete) =====
function addRecordStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .saved-records .rec-search { width: 100%; max-width: 360px; padding: 6px 10px; margin: 0 0 10px; box-sizing: border-box; }
    .saved-records tr.clickable { cursor: pointer; }
    .saved-records tr.clickable:hover { background: #eef6ee; }
    .saved-records tr.current { background: #fff4cc; }
    .saved-records tr.current td:first-child::before { content: "Editing: "; font-weight: 600; color: #0b4a1f; }
    .saved-records .rec-msg { margin: 0 0 8px; font-size: 13px; color: #555; }
    .saved-records td:last-child { white-space: nowrap; width: 1%; }
    .saved-records td:last-child button { margin-left: 4px; cursor: pointer; }
    .btn-del { background: #fff; color: #b00; border: 1px solid #b00; border-radius: 4px; padding: 4px 8px; }
    .btn-del:hover { background: #b00; color: #fff; }
    .btn-det { background: #eef3ee; color: #0b4a1f; border: 1px solid #0b4a1f; border-radius: 4px; padding: 4px 8px; }
    .btn-det:hover { background: #0b4a1f; color: #fff; }

    /* Modal for Details & Delete Confirmation */
    .rec-modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,.5); display: none; align-items: center; justify-content: center; z-index: 9999; padding: 16px; }
    .rec-modal-backdrop.open { display: flex; }
    .rec-modal { background: #fff; border-radius: 10px; border-top: 4px solid #0b4a1f; max-width: 520px; width: 100%; max-height: 85vh; display: flex; flex-direction: column; box-shadow: 0 10px 30px rgba(0,0,0,.3); overflow: hidden; font-family: Arial, sans-serif; }
    .rec-modal.danger { border-top-color: #b00; }
    .rec-modal-head { padding: 14px 18px; border-bottom: 1px solid #e3e3e3; display: flex; align-items: center; justify-content: space-between; }
    .rec-modal-head h3 { margin: 0; font-size: 16px; color: #0b4a1f; }
    .rec-modal.danger .rec-modal-head h3 { color: #b00; }
    .rec-modal-close { background: none; border: 0; font-size: 20px; cursor: pointer; color: #666; line-height: 1; }
    .rec-modal-body { padding: 16px 18px; overflow-y: auto; font-size: 13.5px; color: #222; line-height: 1.5; }
    .rec-detail-grid { width: 100%; border-collapse: collapse; margin-top: 8px; }
    .rec-detail-grid th, .rec-detail-grid td { text-align: left; padding: 6px 8px; border-bottom: 1px solid #eee; font-size: 13px; vertical-align: top; }
    .rec-detail-grid th { width: 38%; color: #555; font-weight: 600; }
    .rec-badge-paid { display: inline-block; padding: 2px 8px; border-radius: 12px; font-size: 11px; font-weight: bold; background: #f3e8ff; color: #6b21a8; border: 1px solid #a855f7; }
    .rec-badge-unpaid { display: inline-block; padding: 2px 8px; border-radius: 12px; font-size: 11px; font-weight: bold; background: #f3f4f6; color: #4b5563; }
    .rec-modal-foot { padding: 12px 18px; border-top: 1px solid #e3e3e3; display: flex; justify-content: flex-end; gap: 8px; flex-wrap: wrap; background: #fafafa; }
    .rec-modal-foot button { padding: 7px 14px; border-radius: 6px; border: 1px solid #ccc; background: #fff; cursor: pointer; font-size: 13px; font-weight: 600; }
    .rec-modal-foot button.pri { background: #0b4a1f; border-color: #0b4a1f; color: #fff; }
    .rec-modal-foot button.danger { background: #b00; border-color: #b00; color: #fff; }
    .toolbar button.new-btn { background: #fbf6e8; border: 1px solid #d9a016; color: #7a5700; font-weight: bold; }
    .toolbar button.pdf-btn { background: #0b4a1f; border: 1px solid #0b4a1f; color: #fff; font-weight: bold; }
    @media print { .rec-modal-backdrop { display: none !important; } }
  `;
  document.head.appendChild(style);
}

function ensureModal() {
  let backdrop = $('#recModalBackdrop');
  if (backdrop) return backdrop;
  backdrop = document.createElement('div');
  backdrop.id = 'recModalBackdrop';
  backdrop.className = 'rec-modal-backdrop no-print';
  backdrop.innerHTML = `
    <div class="rec-modal" id="recModalBox" role="dialog" aria-modal="true">
      <div class="rec-modal-head">
        <h3 id="recModalTitle">Record Details</h3>
        <button type="button" class="rec-modal-close" id="recModalClose" aria-label="Close">&times;</button>
      </div>
      <div class="rec-modal-body" id="recModalBody"></div>
      <div class="rec-modal-foot" id="recModalFoot"></div>
    </div>`;
  document.body.appendChild(backdrop);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeModal(); });
  $('#recModalClose').addEventListener('click', closeModal);
  return backdrop;
}

function closeModal() {
  const backdrop = $('#recModalBackdrop');
  if (backdrop) backdrop.classList.remove('open');
}

function extractDetailsFromState(htmlState) {
  const wrap = document.createElement('div');
  wrap.innerHTML = htmlState || '';
  const paid = !!$('.paid-stamp.show', wrap);
  const items = [];
  $$('label', wrap).forEach((lbl) => {
    const ctrl = $('input,textarea', lbl);
    if (!ctrl || ctrl.type === 'checkbox') return;
    const val = (ctrl.tagName === 'TEXTAREA' ? ctrl.textContent : ctrl.getAttribute('value') || ctrl.value || '').trim();
    if (!val) return;
    const name = labelText(lbl);
    if (name && items.length < 10) items.push([name, val]);
  });
  const rowCount = $$('tbody tr', wrap).filter((tr) =>
    $$('input,textarea', tr).some((c) => ((c.getAttribute('value') || c.value || c.textContent || '').trim() !== ''))
  ).length;
  return { paid, items, rowCount };
}

async function openDetailsModal(record) {
  ensureModal();
  const box = $('#recModalBox');
  box.classList.remove('danger');
  $('#recModalTitle').textContent = 'Saved Record Details';
  $('#recModalBody').innerHTML = '<p>Loading record details...</p>';
  $('#recModalFoot').innerHTML = '<button type="button" id="mClose">Close</button>';
  $('#mClose').onclick = closeModal;
  $('#recModalBackdrop').classList.add('open');

  try {
    const session = await requireSession();
    const { data, error } = await db.from('form_saves')
      .select('id, record_name, form_key, form_state, created_at, updated_at')
      .eq('id', record.id)
      .eq('user_id', session.user.id)
      .eq('form_key', FORM_KEY)
      .is('deleted_at', null) // CHANGED
      .maybeSingle();
    if (error) throw error;
    if (!data) {
      $('#recModalBody').innerHTML = '<p>Record not found.</p>';
      return;
    }

    const details = extractDetailsFromState(data.form_state);
    const createdStr = data.created_at ? new Date(data.created_at).toLocaleString() : '-';
    const updatedStr = data.updated_at ? new Date(data.updated_at).toLocaleString() : '-';
    const formTitle = document.title.replace(/\s+-\s+.*/, '');

    const rowsHtml = [
      ['Record Name', data.record_name || formTitle],
      ['Form Type', formTitle],
      ['Status', details.paid ? '<span class="rec-badge-paid">PAID</span>' : '<span class="rec-badge-unpaid">UNPAID</span>', true],
      ['Filled Table Rows', String(details.rowCount)],
      ['Date Created', createdStr],
      ['Last Updated', updatedStr],
      ...details.items,
    ].map(([k, v, raw]) =>
      `<tr><th>${escapeHtml(k)}</th><td>${raw ? v : escapeHtml(v)}</td></tr>`
    ).join('');

    $('#recModalBody').innerHTML = `<table class="rec-detail-grid">${rowsHtml}</table>`;

    const foot = $('#recModalFoot');
    foot.innerHTML = '';

    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'pri';
    openBtn.textContent = 'Open in Form';
    openBtn.onclick = async () => { closeModal(); await openSavedRecord(record); };

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'danger';
    delBtn.textContent = 'Delete Record';
    delBtn.onclick = () => confirmDeleteModal(data);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = 'Close';
    closeBtn.onclick = closeModal;

    foot.append(openBtn, delBtn, closeBtn);
  } catch (err) {
    $('#recModalBody').innerHTML = '<p>Unable to load details: ' + escapeHtml(errorText(err)) + '</p>';
  }
}

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function confirmDeleteModal(record) {
  ensureModal();
  const box = $('#recModalBox');
  box.classList.add('danger');
  $('#recModalTitle').textContent = 'Confirm Delete Record';

  const formTitle = document.title.replace(/\s+-\s+.*/, '');
  const savedDate = record.created_at ? new Date(record.created_at).toLocaleString() : '-';

  $('#recModalBody').innerHTML = `
    <p>Are you sure you want to delete this record? It will be moved to the Recycle Bin.</p>
    <table class="rec-detail-grid">
      <tr><th>Record Name</th><td>${escapeHtml(record.record_name || formTitle)}</td></tr>
      <tr><th>Form Type</th><td>${escapeHtml(formTitle)}</td></tr>
      <tr><th>Date Saved</th><td>${escapeHtml(savedDate)}</td></tr>
      <tr><th>Record ID</th><td>#${escapeHtml(record.id)}</td></tr>
    </table>`;

  const foot = $('#recModalFoot');
  foot.innerHTML = '';

  const cancelBtn = document.createElement('button');
  cancelBtn.type = 'button';
  cancelBtn.textContent = 'Cancel';
  cancelBtn.onclick = closeModal;

  const confirmBtn = document.createElement('button');
  confirmBtn.type = 'button';
  confirmBtn.className = 'danger';
  confirmBtn.textContent = 'Yes, Delete Record';
  confirmBtn.onclick = async () => {
    confirmBtn.disabled = true;
    confirmBtn.textContent = 'Deleting...';
    const ok = await executeDeleteRecord(record);
    if (ok) closeModal();
    else {
      confirmBtn.disabled = false;
      confirmBtn.textContent = 'Yes, Delete Record';
    }
  };

  foot.append(cancelBtn, confirmBtn);
  $('#recModalBackdrop').classList.add('open');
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
  msg.textContent = 'Click Open to load a record, Details to inspect it, or Delete with confirmation.';
  section.appendChild(msg);

  const search = document.createElement('input');
  search.type = 'search';
  search.id = 'savedSearch';
  search.className = 'rec-search';
  search.placeholder = 'Search saved records...';
  search.addEventListener('input', (e) => {
    e.stopPropagation();
    renderSavedRecords();
  });
  section.appendChild(search);

  const table = document.createElement('table');
  table.innerHTML = '<thead><tr><th>Name</th><th>Date Saved</th><th>Actions</th></tr></thead><tbody id="savedRecordsList"></tbody>';
  section.appendChild(table);
  $('.sheet').insertAdjacentElement('afterend', section);
  renderSavedRecords([]);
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

    const detBtn = document.createElement('button');
    detBtn.type = 'button';
    detBtn.className = 'btn-det';
    detBtn.textContent = 'Details';
    detBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openDetailsModal(record);
    });
    action.appendChild(detBtn);

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn-del';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      confirmDeleteModal(record);
    });
    action.appendChild(delBtn);

    row.addEventListener('click', () => openSavedRecord(record));
  });
}

async function requireSession() {
  if (typeof db === 'undefined') throw new Error('Supabase connection is unavailable.');
  const { data: { session }, error } = await db.auth.getSession();
  if (error) throw error;
  if (!session) throw new Error('Please log in first.');
  currentUserId = session.user.id;
  return session;
}

function setCurrent(id) {
  currentRecordId = id || null;
  try {
    if (currentRecordId) localStorage.setItem(recKey(), String(currentRecordId));
    else localStorage.removeItem(recKey());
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
    .is('deleted_at', null) // CHANGED
    .order('created_at', { ascending: false })
    .order('id', { ascending: false });
  if (error) throw error;
  if (currentRecordId && !data.some((r) => r.id === currentRecordId)) {
    currentRecordId = null;
    try { localStorage.removeItem(recKey()); } catch (e) {}
    refreshButtons();
  }
  renderSavedRecords(data);
  return data.length;
}

function setBusy(button, text) {
  if (!button) return;
  if (!button.dataset.label) button.dataset.label = button.textContent;
  button.disabled = true;
  button.textContent = text;
}

function unsetBusy(button) {
  if (!button) return;
  button.textContent = button.dataset.label || button.textContent;
  refreshButtons();
}

// Save as NEW record
async function saveToSupabase(button, silent = false) {
  return queueCloudTask(async () => {
    if (button) setBusy(button, 'Saving...');
    save();
    learnSuggestions();
    const formState = snapshot();
    const name = recordName();
    if (!silent) formStatus('Saving to Supabase...');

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
      try { localStorage.setItem(recKey(), String(data.id)); } catch (e) {}
      formStatus((silent ? 'Auto-saved new record "' : 'Saved new record "') + name + '" to Supabase.');
      try {
        await loadSavedRecords(session.user.id);
      } catch (error) {
        formStatus('Saved to Supabase, but the list could not refresh: ' + errorText(error));
      }
      return true;
    } catch (error) {
      formStatus('Supabase save failed: ' + errorText(error));
      return false;
    } finally {
      if (button) unsetBusy(button);
    }
  });
}

// Replace open record
async function updateSupabaseRecord(button, silent = false) {
  return queueCloudTask(async () => {
    if (!currentRecordId) {
      if (!silent) formStatus('Open a saved record first, or use Save as New.');
      return false;
    }
    const record = allRecords.find((r) => r.id === currentRecordId);
    const label = record ? record.record_name : 'this record';
    if (!silent && !confirm('Replace the saved record "' + label + '" with the current form data?')) return false;

    if (button) setBusy(button, 'Updating...');
    save();
    learnSuggestions();
    const formState = snapshot();
    const name = recordName();
    if (!silent) formStatus('Updating record...');

    try {
      const session = await requireSession();
      const { data, error } = await db.from('form_saves')
        .update({ record_name: name, form_state: formState })
        .eq('id', currentRecordId)
        .eq('user_id', session.user.id)
        .eq('form_key', FORM_KEY)
        .is('deleted_at', null) // CHANGED
        .select('id');
      if (error) throw error;
      if (!data || !data.length) {
        setCurrent(null);
        throw new Error('That record no longer exists. Use Save as New.');
      }

      cloudState = formState;
      formStatus((silent ? 'Auto-updated "' : 'Updated "') + name + '".');
      try {
        await loadSavedRecords(session.user.id);
      } catch (error) {
        formStatus('Updated, but the list could not refresh: ' + errorText(error));
      }
      return true;
    } catch (error) {
      formStatus('Update failed: ' + errorText(error));
      return false;
    } finally {
      if (button) unsetBusy(button);
    }
  });
}

// Silent Cloud + Local Auto-Save (on typing pause, form switch, or exit)
async function autoSaveNow() {
  if (!$('.sheet')) return;
  save();
  if (!loggedIn || !formHasValues() || !isDirty()) return;
  if (currentRecordId) {
    await updateSupabaseRecord(null, true);
  } else {
    await saveToSupabase(null, true);
  }
}
window.autoSaveNow = autoSaveNow;

function scheduleCloudAutoSave() {
  clearTimeout(autoSaveTimer);
  if (!loggedIn || !$('.sheet')) return;
  autoSaveTimer = setTimeout(() => {
    if (formHasValues() && isDirty()) autoSaveNow();
  }, 2000);
}

async function executeDeleteRecord(record) {
  try {
    const session = await requireSession();
    const { error } = await db.from('form_saves')
      .update({ deleted_at: new Date().toISOString() }) // CHANGED: soft delete
      .eq('id', record.id)
      .eq('user_id', session.user.id)
      .eq('form_key', FORM_KEY);
    if (error) throw error;
    if (record.id === currentRecordId) setCurrent(null);
    await loadSavedRecords(session.user.id);
    formStatus('Moved "' + record.record_name + '" to Recycle Bin.');
    return true;
  } catch (error) {
    formStatus('Unable to delete: ' + errorText(error));
    return false;
  }
}

async function openSavedRecord(record) {
  if (opening) return;
  opening = true;
  try {
    if (loggedIn && formHasValues() && isDirty()) {
      await autoSaveNow();
    }
    const session = await requireSession();

    const { data, error } = await db.from('form_saves')
      .select('form_state')
      .eq('id', record.id)
      .eq('user_id', session.user.id)
      .eq('form_key', FORM_KEY)
      .is('deleted_at', null) // CHANGED
      .maybeSingle();
    if (error) throw error;
    if (!data) {
      formStatus('This saved record was not found.');
      return;
    }

    if (!restore(data.form_state)) {
      formStatus('This saved record does not match the current form version.');
      return;
    }
    refreshForm();
    cloudState = snapshot();
    learnSuggestions();
    setCurrent(record.id);
    formStatus('Opened "' + record.record_name + '". Changes auto-save as you edit.'
      + (lastRestoreLoose ? ' (Older layout: a few fields may be blank.)' : ''));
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
    currentUserId = session.user.id;
    currentRecordId = Number(localStorage.getItem(recKey())) || null;

    // Load user-specific draft if present
    const userDraft = localStorage.getItem(draftKey());
    if (userDraft && !formHasValues()) {
      restore(userDraft);
      refreshForm();
      cloudState = snapshot();
    }
    $$('[data-shared]').forEach((e) => {
      if (!e.value) e.value = localStorage.getItem(sharedKey(e.dataset.shared)) || '';
    });

    loggedIn = true;
    refreshButtons();

    const count = await loadSavedRecords(session.user.id);
    formStatus(count
      ? count + ' saved record(s). Click Open, Details, or New Form.'
      : 'No saved records yet. Fill in the form — auto-save is active.');
  } catch (error) {
    formStatus('Unable to load from Supabase: ' + errorText(error));
  }
}

// ===== Create New Form =====
async function createNewForm() {
  const sheet = $('.sheet');
  if (!sheet) return;
  if (formHasValues() && loggedIn && isDirty()) {
    formStatus('Saving current form before creating a new one...');
    await autoSaveNow();
  }

  clearTimeout(autoSaveTimer);
  setCurrent(null);
  try {
    localStorage.removeItem(draftKey());
    localStorage.removeItem(recKey());
  } catch (e) {}

  // Keep only 1 row per table and clear all non-shared fields
  $$('table[data-rows]', sheet).forEach((t) => {
    const b = $('tbody', t);
    while (b.rows.length > 1) b.deleteRow(-1);
  });

  $$('input,textarea', sheet).forEach((e) => {
    if (e.dataset && e.dataset.shared) return;
    if (e.type === 'checkbox') e.checked = false;
    else { e.value = ''; e.removeAttribute('value'); }
  });

  expand();
  setPaid(false);
  recalc();
  cloudState = snapshot();
  save();
  formStatus('New blank form ready. Previous work was saved.');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== Save to PDF =====
let pdfLibPromise = null;
function loadHtml2Pdf() {
  if (window.html2pdf) return Promise.resolve(window.html2pdf);
  if (pdfLibPromise) return pdfLibPromise;
  pdfLibPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js';
    s.onload = () => (window.html2pdf ? resolve(window.html2pdf) : reject(new Error('PDF library failed to initialize.')));
    s.onerror = () => reject(new Error('Unable to load PDF generator.'));
    document.head.appendChild(s);
  });
  return pdfLibPromise;
}

function buildPrintableClone(sheet) {
  const clone = sheet.cloneNode(true);
  clone.style.margin = '0 auto';
  clone.style.boxShadow = 'none';
  $$('.no-print', clone).forEach((el) => el.remove());

  const origControls = $$('input,textarea', sheet);
  const cloneControls = $$('input,textarea', clone);
  cloneControls.forEach((ctrl, i) => {
    const orig = origControls[i];
    if (!orig) return;
    const span = document.createElement('span');
    if (orig.type === 'checkbox') {
      span.textContent = orig.checked ? '☑' : '☐';
      span.style.fontSize = '14px';
    } else {
      span.textContent = orig.value;
      span.style.whiteSpace = orig.tagName === 'TEXTAREA' ? 'pre-wrap' : 'nowrap';
      span.style.display = 'inline-block';
      span.style.minHeight = '14px';
      span.style.width = '100%';
      const cs = getComputedStyle(orig);
      span.style.textAlign = cs.textAlign || 'left';
      span.style.fontWeight = cs.fontWeight;
      span.style.fontSize = cs.fontSize;
    }
    ctrl.replaceWith(span);
  });
  return clone;
}

async function saveToPdf() {
  const sheet = $('.sheet');
  if (!sheet) return;
  const btn = $('#pdfBtn');
  if (btn) setBusy(btn, 'Saving PDF...');
  save();

  const safeName = (recordName() || 'Accounting_Form')
    .replace(/[<>:"/\\|?*]+/g, '_')
    .replace(/\s+/g, '_')
    .slice(0, 80);

  try {
    const html2pdf = await loadHtml2Pdf();
    const clone = buildPrintableClone(sheet);
    const holder = document.createElement('div');
    holder.style.position = 'fixed';
    holder.style.left = '-99999px';
    holder.style.top = '0';
    holder.style.width = sheet.offsetWidth + 'px';
    holder.style.background = '#fff';
    holder.appendChild(clone);
    document.body.appendChild(holder);

    await html2pdf().set({
      margin: [8, 8, 8, 8],
      filename: safeName + '.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: 'mm', format: 'a4', orientation: sheet.offsetWidth > 900 ? 'landscape' : 'portrait' }
    }).from(clone).save();

    holder.remove();
    formStatus('Saved PDF file: ' + safeName + '.pdf');
  } catch (err) {
    formStatus('Opening browser Save as PDF dialog...');
    const oldTitle = document.title;
    document.title = safeName;
    printForm();
    setTimeout(() => { document.title = oldTitle; }, 1000);
  } finally {
    if (btn) {
      btn.textContent = btn.dataset.label || 'Save to PDF';
      btn.disabled = false;
    }
  }
}

function addToolbarButtons() {
  const toolbar = $('.toolbar');
  const status = $('#status');
  if (!toolbar || !status) return;

  const newBtn = document.createElement('button');
  newBtn.type = 'button';
  newBtn.id = 'newFormBtn';
  newBtn.className = 'new-btn';
  newBtn.textContent = 'New Form';
  newBtn.title = 'Save current form and start a brand-new blank form';
  newBtn.addEventListener('click', createNewForm);

  const saveBtn = document.createElement('button');
  saveBtn.type = 'button';
  saveBtn.id = 'cloudSaveBtn';
  saveBtn.className = 'pri';
  saveBtn.textContent = 'Save as New';
  saveBtn.title = 'Save this form as a new record';
  saveBtn.disabled = true;
  saveBtn.addEventListener('click', () => saveToSupabase(saveBtn, false));

  const updateBtn = document.createElement('button');
  updateBtn.type = 'button';
  updateBtn.id = 'cloudUpdateBtn';
  updateBtn.textContent = 'Update Record';
  updateBtn.title = 'Replace the saved record you opened';
  updateBtn.disabled = true;
  updateBtn.addEventListener('click', () => updateSupabaseRecord(updateBtn, false));

  const pdfBtn = document.createElement('button');
  pdfBtn.type = 'button';
  pdfBtn.id = 'pdfBtn';
  pdfBtn.className = 'pdf-btn';
  pdfBtn.textContent = 'Save to PDF';
  pdfBtn.title = 'Download this form directly as a PDF file';
  pdfBtn.addEventListener('click', saveToPdf);

  status.insertAdjacentElement('afterend', newBtn);
  newBtn.insertAdjacentElement('afterend', saveBtn);
  saveBtn.insertAdjacentElement('afterend', updateBtn);
  updateBtn.insertAdjacentElement('afterend', pdfBtn);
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

  let btn = $('#paidBtn');
  if (!btn) {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'paidBtn';
    const anchor = $('#pdfBtn') || $('#cloudUpdateBtn');
    if (anchor) anchor.insertAdjacentElement('afterend', btn);
    else toolbar.appendChild(btn);
  }
  btn.classList.add('paid');
  btn.title = 'Mark this form as paid (violet PAID stamp)';
  btn.addEventListener('click', () => {
    setPaid(!isPaid());
    save();
    scheduleCloudAutoSave();
  });
  setPaid(isPaid());
}

// ===== Row and form buttons =====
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
  scheduleCloudAutoSave();
}

function removeRow(id) {
  const b = $('#' + id + ' tbody');
  if (b.rows.length > 1) {
    b.deleteRow(-1);
    recalc();
    save();
    scheduleCloudAutoSave();
  }
}

function clearForm() {
  if (confirm('Clear this form in this browser? Supabase saved records will remain available in the list below.')) {
    skipUnloadWarning = true;
    localStorage.removeItem(draftKey());
    localStorage.removeItem(recKey());
    location.reload();
  }
}

function resetAll() {
  if (confirm('Delete ALL form data saved in this browser? Supabase data will not be deleted.')) {
    skipUnloadWarning = true;
    Object.keys(localStorage)
      .filter((k) => k.startsWith('ngas:') || k.startsWith('shared:'))
      .forEach((k) => localStorage.removeItem(k));
    location.reload();
  }
}

// Direct Print (works inside iframe without popup blockers)
function printForm() {
  document.activeElement && document.activeElement.blur();
  save();
  window.focus();
  window.print();
}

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
document.addEventListener('DOMContentLoaded', () => {
  renderLucideIcons();
  let restored = false;
  if ($('.sheet')) {
    const d = localStorage.getItem(draftKey());
    if (d) {
      restored = restore(d);
      if (!restored) expand();
    } else {
      expand();
    }
    formatMoneyFields($('.sheet'));
    tagSharedFields();
    setupSuggestions();
    addToolbarButtons();
    addPaidButton();
    addSavedRecordsList();
  }
  $$('[data-shared]').forEach((e) => {
    if (!e.value) e.value = localStorage.getItem(sharedKey(e.dataset.shared)) || '';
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
    cloudState = snapshot();
    loadFromSupabase();
  }
});

// Auto-save on every keystroke + schedule cloud auto-save
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'savedSearch') return;
  if (t.dataset && t.dataset.shared) localStorage.setItem(sharedKey(t.dataset.shared), t.value);
  recalc();
  save();
  scheduleCloudAutoSave();
});

document.addEventListener('change', (e) => {
  if (e.target && e.target.id === 'savedSearch') return;
  save();
  scheduleCloudAutoSave();
});

// Auto-save when switching tabs, minimizing, or exiting
document.addEventListener('visibilitychange', () => {
  if (document.hidden && $('.sheet')) autoSaveNow();
});
window.addEventListener('pagehide', () => {
  if ($('.sheet')) autoSaveNow();
});
window.addEventListener('beforeunload', (e) => {
  if ($('.sheet')) save();
  if (skipUnloadWarning || !$('.sheet')) return;
  if (loggedIn && formHasValues() && isDirty()) {
    autoSaveNow();
  }
});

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

document.addEventListener('focusout', (e) => {
  const input = e.target;
  if (input.classList && input.classList.contains('money') && !input.readOnly) {
    input.value = formatMoney(input.value);
    recalc();
    save();
    scheduleCloudAutoSave();
  }
});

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
