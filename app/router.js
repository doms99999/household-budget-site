// Hash router + the site's only mutable state. All pages share one
// header/footer (in index.html); the router renders the right view
// into #app and wires every control with event delegation, so every
// button, filter and form on the site actually works.
//
//   #/            Beranda (dashboard)
//   #/anggaran    Anggaran (12 amplop + ubah anggaran)
//   #/transaksi   Transaksi (filter, cari, tambah)
//   #/tagihan     Tagihan & tujuan (top-up tabungan)
//   #/laporan     Laporan (grafik + wawasan)
//
// window.__shotReady is false while a page renders and true once it is
// on screen, so a screenshot script knows when to capture.

import { createState, computeSummary } from './data.js';
import { dashboardPage } from './views-dashboard.js';
import { budgetPage } from './views-budget.js';
import { transactionsPage, txListHTML, applyAddTransaction } from './views-transactions.js';
import { billsPage } from './views-bills.js';
import { reportPage } from './views-report.js';

const state = createState();
// UI-only state (never part of the money figures).
const ui = { editing: null, txFilter: 'semua', txSearch: '' };

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('header nav a')];

const PAGES = {
  '/': { title: 'Dompet Gajian — Anggaran Rumah Tangga', render: () => dashboardPage(state, ui) },
  '/anggaran': { title: 'Anggaran — Dompet Gajian', render: () => budgetPage(state, ui) },
  '/transaksi': { title: 'Transaksi — Dompet Gajian', render: () => transactionsPage(state, ui) },
  '/tagihan': { title: 'Tagihan & Tujuan — Dompet Gajian', render: () => billsPage(state, ui) },
  '/laporan': { title: 'Laporan — Dompet Gajian', render: () => reportPage(state, ui) },
};

function currentPath() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return PAGES[hash] ? hash : '/';
}

export function render() {
  window.__shotReady = false;
  const path = currentPath();
  const page = PAGES[path];
  document.title = page.title;
  app.innerHTML = page.render();
  navLinks.forEach((a) => {
    const on = a.getAttribute('href') === `#${path}`;
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

export function summary() {
  return computeSummary(state);
}

function rerender() {
  render();
}

// Every control on the site is wired here, by delegation.
app.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  const id = btn.dataset.id;

  if (action === 'edit-budget') {
    ui.editing = id;
    rerender();
    const input = app.querySelector(`.budget-input[data-envelope="${id}"]`);
    if (input) input.focus();
  }
  if (action === 'cancel-edit') {
    ui.editing = null;
    rerender();
  }
  if (action === 'save-budget') {
    const input = app.querySelector(`.budget-input[data-envelope="${id}"]`);
    const value = Math.round(Number(input ? input.value : NaN));
    if (Number.isFinite(value) && value >= 0) {
      const env = state.envelopes.find((e) => e.id === id);
      if (env) env.budget = value;
    }
    ui.editing = null;
    rerender();
  }
  if (action === 'topup-goal') {
    const goal = state.goals.find((g) => g.id === id);
    if (goal) goal.saved = Math.min(goal.target, goal.saved + 100000);
    rerender();
  }
});

// Transaction filter: re-render the whole page (the select keeps its
// value from ui, so the choice survives).
app.addEventListener('change', (event) => {
  if (event.target.id === 'tx-filter') {
    ui.txFilter = event.target.value;
    rerender();
  }
});

// Live search: refresh only the list, so the search box keeps focus.
app.addEventListener('input', (event) => {
  if (event.target.id === 'tx-search') {
    ui.txSearch = event.target.value;
    const list = document.getElementById('tx-list');
    if (list) list.innerHTML = txListHTML(state, ui);
  }
});

// Add-transaction form: appends the transaction and updates the
// envelope spent, so every total on the site moves with it.
app.addEventListener('submit', (event) => {
  if (event.target.id !== 'add-tx') return;
  event.preventDefault();
  const note = document.getElementById('tx-form-note');
  const err = applyAddTransaction(state, event.target);
  if (err) {
    if (note) note.textContent = err;
    return;
  }
  ui.txFilter = 'semua';
  ui.txSearch = '';
  rerender();
  const ok = document.getElementById('tx-form-note');
  if (ok) ok.textContent = 'Transaksi ditambahkan — amplop, total, dan Beranda sudah ikut berubah.';
});

window.addEventListener('hashchange', render);

export function init() {
  render();
}
