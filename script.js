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

// Convert text like "1,234.50" to a number (blank = 0)
const num = (v) => parseFloat(String(v || '').replace(/,/g, '')) || 0;

// Format a number as 1,234.50
const fmt = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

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

// Copy typed values into the HTML so they can be saved
function snapshot() {
  const s = $('.sheet');
  $$('input,textarea', s).forEach((e) => {
    if (e.type === 'checkbox') e.toggleAttribute('checked', e.checked);
    else if (e.tagName === 'TEXTAREA') e.textContent = e.value;
    else e.setAttribute('value', e.value);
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

// Restore saved rows in place so form-specific scripts keep their table references.
function restore(saved) {
  const sheet = $('.sheet');
  if (!sheet || typeof saved !== 'string') return false;

  const savedSheet = document.createElement('div');
  savedSheet.innerHTML = saved;

  const bodies = $$('tbody', sheet);
  const savedBodies = $$('tbody', savedSheet);
  if (bodies.length !== savedBodies.length) return false;

  const bodyControlCount = (list) => list.reduce(
    (count, body) => count + $$('input,textarea', body).length, 0
  );
  const outsideControlCount = (root, list) =>
    $$('input,textarea', root).length - bodyControlCount(list);
  if (outsideControlCount(sheet, bodies) !== outsideControlCount(savedSheet, savedBodies)) return false;

  bodies.forEach((body, i) => { body.innerHTML = savedBodies[i].innerHTML; });

  const controls = $$('input,textarea', sheet);
  const savedControls = $$('input,textarea', savedSheet);
  if (controls.length !== savedControls.length) return false;
  controls.forEach((control, i) => {
    const savedControl = savedControls[i];
    if (control.type === 'checkbox') control.checked = savedControl.hasAttribute('checked');
    else control.value = savedControl.value;
  });
  return true;
}

function formHasValues() {
  return $$('input,textarea', $('.sheet')).some((control) => control.value.trim() !== '');
}

function refreshForm() {
  const sheet = $('.sheet');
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
}

function errorText(error) {
  return error instanceof Error ? error.message : String(error);
}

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

function addSavedRecordsList() {
  const section = document.createElement('section');
  section.id = 'savedRecords';
  section.className = 'saved-records no-print';

  const heading = document.createElement('h2');
  heading.textContent = 'Saved Records';
  section.appendChild(heading);

  const table = document.createElement('table');
  table.innerHTML = '<thead><tr><th>Name</th><th>Date Saved</th><th></th></tr></thead><tbody id="savedRecordsList"></tbody>';
  section.appendChild(table);
  $('.sheet').insertAdjacentElement('afterend', section);
  renderSavedRecords([]);
}

function renderSavedRecords(records) {
  const list = $('#savedRecordsList');
  if (!list) return;
  list.replaceChildren();

  if (!records.length) {
    const row = list.insertRow();
    const cell = row.insertCell();
    cell.colSpan = 3;
    cell.textContent = 'No saved records yet.';
    return;
  }

  records.forEach((record) => {
    const row = list.insertRow();
    row.insertCell().textContent = record.record_name || document.title;
    const date = new Date(record.created_at);
    row.insertCell().textContent = Number.isNaN(date.getTime()) ? '' : date.toLocaleString();
    const action = row.insertCell();
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Open';
    button.addEventListener('click', () => openSavedRecord(record, button));
    action.appendChild(button);
  });
}

async function loadSavedRecords(userId) {
  const { data, error } = await db.from('form_saves')
    .select('id, record_name, created_at')
    .eq('user_id', userId)
    .eq('form_key', FORM_KEY)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false });
  if (error) throw error;
  renderSavedRecords(data);
  return data.length;
}

async function saveToSupabase(button) {
  button.disabled = true;
  button.textContent = 'Saving...';
  save();
  const formState = snapshot();
  const name = recordName();
  formStatus('Saving to Supabase...');

  try {
    if (typeof db === 'undefined') throw new Error('Supabase connection is unavailable.');
    const { data: { session }, error: authError } = await db.auth.getSession();
    if (authError) throw authError;
    if (!session) throw new Error('Please log in before saving to Supabase.');

    const { error } = await db.from('form_saves').insert({
      user_id: session.user.id,
      form_key: FORM_KEY,
      record_name: name,
      form_state: formState,
    });
    if (error) throw error;

    formStatus('Saved "' + name + '" to Supabase.');
    try {
      await loadSavedRecords(session.user.id);
    } catch (error) {
      formStatus('Saved to Supabase, but the list could not refresh: ' + errorText(error));
    }
  } catch (error) {
    formStatus('Supabase save failed: ' + errorText(error));
  } finally {
    button.disabled = false;
    button.textContent = 'Save to Supabase';
  }
}

async function openSavedRecord(record, button) {
  button.disabled = true;
  try {
    if (typeof db === 'undefined') throw new Error('Supabase connection is unavailable.');
    const { data: { session }, error: authError } = await db.auth.getSession();
    if (authError) throw authError;
    if (!session) throw new Error('Please log in before opening a saved record.');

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

    const localState = localStorage.getItem(KEY);
    if (localState && localState !== data.form_state && formHasValues()
      && !confirm('Open "' + record.record_name + '" and replace the current form data?')) return;

    if (!restore(data.form_state)) {
      formStatus('This saved record does not match the current form version.');
      return;
    }
    refreshForm();
    formStatus('Opened "' + record.record_name + '".');
  } catch (error) {
    formStatus('Unable to open saved record: ' + errorText(error));
  } finally {
    button.disabled = false;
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
      button.disabled = true;
      formStatus('Log in to save this form to Supabase.');
      return;
    }
    button.disabled = false;

    const count = await loadSavedRecords(session.user.id);
    formStatus(count
      ? count + ' saved record(s). Select Open to load one into this form.'
      : 'No saved records yet. Fill in the form and select Save to Supabase.');
  } catch (error) {
    formStatus('Unable to load from Supabase: ' + errorText(error));
  }
}

function addSupabaseSaveButton() {
  const toolbar = $('.toolbar');
  const status = $('#status');
  if (!toolbar || !status) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'cloudSaveBtn';
  button.className = 'pri';
  button.textContent = 'Save to Supabase';
  button.addEventListener('click', () => saveToSupabase(button));
  status.insertAdjacentElement('afterend', button);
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
    localStorage.removeItem(KEY);
    location.reload();
  }
}

// Delete all saved data of all forms (used by the menu page)
function resetAll() {
  if (confirm('Delete ALL form data saved in this browser? Supabase data will not be deleted.')) {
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


// ===== Start-up =====
// Restore saved data, fill the shared Entity Name / Fund Cluster, then compute
document.addEventListener('DOMContentLoaded', () => {
  renderLucideIcons();
  let restored = false;
  if ($('.sheet')) {
    const d = localStorage.getItem(KEY);
    if (d) {
      restored = restore(d);
    }
    else expand();
    addSupabaseSaveButton();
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
  if ($('.sheet')) loadFromSupabase();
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

// When a form is opened inside the main menu (iframe), hide its back link.
if (window.self !== window.top) {
  document.addEventListener('DOMContentLoaded', () => {
    const back = $('.toolbar a[href*="index.html"]');
    if (back) back.style.display = 'none';
    const title = $('.toolbar > b');
    if (title) title.style.display = 'none';
  });
}

// Format money fields (1,234.50) when the user leaves the cell
document.addEventListener('focusout', (e) => {
  const t = e.target;
  if (t.type !== 'number' && t.classList && t.classList.contains('money') && !t.readOnly && t.value.trim() !== '') {
    t.value = fmt(num(t.value));
    recalc();
    save();
  }
});

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
    e.preventDefault();
    printForm();
  }
});