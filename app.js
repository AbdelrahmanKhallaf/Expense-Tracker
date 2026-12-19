const KEYS = { tx: 'et_transactions_v1', budget: 'et_monthly_budget_v1', lang: 'et_lang_v1', curr: 'et_currency_v1' };

const CATS = {
  expense: [
    ['food', 'Food & Dining', 'طعام ومشروبات'],
    ['transport', 'Transportation', 'مواصلات وانتقالات'],
    ['housing', 'Housing & Rent', 'سكن وإيجار'],
    ['bills', 'Utilities & Bills', 'فواتير وخدمات'],
    ['shopping', 'Shopping', 'تسوق'],
    ['health', 'Healthcare', 'صحة وعلاج'],
    ['entertainment', 'Entertainment', 'ترفيه'],
    ['education', 'Education', 'تعليم'],
    ['other_exp', 'Other', 'أخرى']
  ],
  income: [
    ['salary', 'Salary', 'راتب'],
    ['freelance', 'Freelance', 'عمل حر'],
    ['investments', 'Investments', 'استثمارات'],
    ['bonus', 'Bonus', 'مكافأة'],
    ['other_inc', 'Other Income', 'دخل آخر']
  ]
};

const TXT = {
  en: {
    pageTitle: 'ExpenseTracker', brandName: 'ExpenseTracker', exportCsv: 'Export CSV',
    addTransaction: 'Add Transaction', addTransactionPlus: '+ Add Transaction',
    overviewTitle: 'Financial Overview', overviewSubtitle: 'Track your income, daily expenses, and monthly budget limit.',
    periodLabel: 'Period:', allTimeBtn: 'All Time', totalBalanceLabel: 'Total Balance',
    balanceOk: 'Net available funds', balanceNegative: 'Expenses exceed income',
    totalIncomeLabel: 'Total Income', totalExpensesLabel: 'Total Expenses', monthlyBudgetLabel: 'Monthly Budget',
    editBtn: 'Edit', budgetUsedSuffix: 'used', recentTransactionsTitle: 'Recent Transactions',
    filterAll: 'All', filterIncome: 'Income', filterExpenses: 'Expenses',
    searchPlaceholder: 'Search by title or notes...', allCategoriesOption: 'All Categories',
    thTransaction: 'Transaction', thCategory: 'Category', thDate: 'Date', thAmount: 'Amount', thActions: 'Actions',
    emptyTitle: 'No transactions found', emptySubtitle: 'Add your first income or expense entry to start tracking.',
    spendingByCategoryTitle: 'Spending by Category', noExpenseData: 'No expense data for this period.',
    quickEntryTitle: 'Quick Entry', typeExpense: 'Expense', typeIncome: 'Income',
    quickTitlePlaceholder: 'Description (e.g. Groceries, Salary)', amountPlaceholder: 'Amount',
    saveEntryBtn: 'Save Entry', localStorageLabel: 'Local Storage Data', clearAllBtn: 'Clear All',
    newTransactionModalTitle: 'New Transaction', editTransactionModalTitle: 'Edit Transaction',
    descriptionLabel: 'Description', modalTitlePlaceholder: 'e.g. Monthly Rent, Freelance Payment',
    amountLabel: 'Amount', dateLabel: 'Date', categoryLabel: 'Category',
    notesLabel: 'Notes (optional)', notesPlaceholder: 'Additional details...', cancelBtn: 'Cancel',
    saveTransactionBtn: 'Save Transaction', budgetModalTitle: 'Monthly Budget Limit',
    budgetModalHint: 'Set your target monthly spending cap', saveBudgetBtn: 'Save Budget',
    toastAdded: 'Transaction added.', toastUpdated: 'Transaction updated.', toastDeleted: 'Transaction deleted.',
    toastBudgetUpdated: 'Monthly budget updated.', toastExported: 'CSV exported.',
    toastNoExport: 'No transactions to export.', toastCleared: 'All data cleared.',
    confirmClear: 'Delete all stored transactions?', entryOne: 'entry', entryMany: 'entries'
  },
  ar: {
    pageTitle: 'متتبع المصروفات', brandName: 'متتبع المصروفات', exportCsv: 'تصدير CSV',
    addTransaction: 'إضافة معاملة', addTransactionPlus: '+ إضافة معاملة',
    overviewTitle: 'الملخص المالي', overviewSubtitle: 'متابعة الدخل والمصروفات اليومية وحد الميزانية الشهرية.',
    periodLabel: 'الفترة:', allTimeBtn: 'كل الفترات', totalBalanceLabel: 'الرصيد الإجمالي',
    balanceOk: 'صافي الرصيد المتاح', balanceNegative: 'المصروفات تجاوزت الدخل',
    totalIncomeLabel: 'إجمالي الدخل', totalExpensesLabel: 'إجمالي المصروفات', monthlyBudgetLabel: 'الميزانية الشهرية',
    editBtn: 'تعديل', budgetUsedSuffix: 'مستهلك', recentTransactionsTitle: 'المعاملات الأخيرة',
    filterAll: 'الكل', filterIncome: 'الدخل', filterExpenses: 'المصروفات',
    searchPlaceholder: 'ابحث بالعنوان أو الملاحظات...', allCategoriesOption: 'كل الفئات',
    thTransaction: 'المعاملة', thCategory: 'الفئة', thDate: 'التاريخ', thAmount: 'المبلغ', thActions: 'إجراءات',
    emptyTitle: 'لا توجد معاملات', emptySubtitle: 'أضف أول عملية دخل أو مصروف للبدء في المتابعة.',
    spendingByCategoryTitle: 'المصروفات حسب الفئة', noExpenseData: 'لا توجد مصروفات في هذه الفترة.',
    quickEntryTitle: 'إضافة سريعة', typeExpense: 'مصروف', typeIncome: 'دخل',
    quickTitlePlaceholder: 'الوصف (مثال: بقالة، راتب)', amountPlaceholder: 'المبلغ',
    saveEntryBtn: 'حفظ العملية', localStorageLabel: 'بيانات المتصفح (Local Storage)', clearAllBtn: 'مسح الكل',
    newTransactionModalTitle: 'معاملة جديدة', editTransactionModalTitle: 'تعديل معاملة',
    descriptionLabel: 'الوصف', modalTitlePlaceholder: 'مثال: إيجار شهري، دفعة مشروع',
    amountLabel: 'المبلغ', dateLabel: 'التاريخ', categoryLabel: 'الفئة',
    notesLabel: 'ملاحظات (اختياري)', notesPlaceholder: 'تفاصيل إضافية...', cancelBtn: 'إلغاء',
    saveTransactionBtn: 'حفظ المعاملة', budgetModalTitle: 'حد الميزانية الشهرية',
    budgetModalHint: 'حدد الحد الأقصى المستهدف للمصروفات الشهرية', saveBudgetBtn: 'حفظ الميزانية',
    toastAdded: 'تمت إضافة المعاملة.', toastUpdated: 'تم تحديث المعاملة.', toastDeleted: 'تم حذف المعاملة.',
    toastBudgetUpdated: 'تم تحديث الميزانية الشهرية.', toastExported: 'تم تصدير ملف CSV.',
    toastNoExport: 'لا توجد معاملات لتصديرها.', toastCleared: 'تم مسح جميع البيانات.',
    confirmClear: 'هل تريد حذف جميع المعاملات المحفوظة؟', entryOne: 'عملية', entryMany: 'عمليات'
  }
};

const $ = (id) => document.getElementById(id);
const todayISO = () => new Date().toISOString().split('T')[0];
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let state = { tx: [], budget: 3000, lang: 'en', curr: 'USD' };

const t = (k) => TXT[state.lang]?.[k] ?? TXT.en[k] ?? k;

function catRow(type, keyOrLabel) {
  return (CATS[type] || []).find(([k, en, ar]) => [k, en, ar].includes(keyOrLabel));
}
const catKey = (type, v) => catRow(type, v)?.[0] ?? v;
const catLabel = (type, v, lang = state.lang) => {
  const r = catRow(type, v);
  return r ? (lang === 'ar' ? r[2] : r[1]) : (v || '');
};

function fmtMoney(val) {
  const num = Number(val || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (state.curr === 'EGP') {
    const sym = state.lang === 'ar' ? 'ج.م' : 'EGP';
    return state.lang === 'ar' ? `${num} ${sym}` : `${sym} ${num}`;
  }
  return state.lang === 'ar' ? `${num} $` : `$${num}`;
}

function saveState() {
  localStorage.setItem(KEYS.tx, JSON.stringify(state.tx));
  localStorage.setItem(KEYS.budget, String(state.budget));
  localStorage.setItem(KEYS.lang, state.lang);
  localStorage.setItem(KEYS.curr, state.curr);
}

function loadState() {
  try {
    const tx = JSON.parse(localStorage.getItem(KEYS.tx) || '[]');
    if (Array.isArray(tx)) state.tx = tx;
  } catch {}
  const b = parseFloat(localStorage.getItem(KEYS.budget));
  if (!isNaN(b) && b > 0) state.budget = b;
  const l = localStorage.getItem(KEYS.lang);
  if (l === 'en' || l === 'ar') state.lang = l;
  const c = localStorage.getItem(KEYS.curr);
  if (c === 'USD' || c === 'EGP') state.curr = c;
}

document.addEventListener('DOMContentLoaded', () => {
  const txModal = new bootstrap.Modal($('transactionModal'));
  const budgetModal = new bootstrap.Modal($('budgetModal'));
  const toast = new bootstrap.Toast($('liveToast'), { delay: 2500 });
  const notify = (msg) => { $('toastMessage').textContent = msg; toast.show(); };

  function fillCatSelect(el, type, selected) {
    const idx = state.lang === 'ar' ? 2 : 1;
    el.innerHTML = (CATS[type] || CATS.expense).map(r => `<option value="${esc(r[0])}">${esc(r[idx])}</option>`).join('');
    const k = catKey(type, selected);
    if (k && [...el.options].some(o => o.value === k)) el.value = k;
  }

  function fillFilterCats() {
    const prev = $('categoryFilter').value || 'all';
    const idx = state.lang === 'ar' ? 2 : 1;
    const all = [...CATS.expense, ...CATS.income];
    $('categoryFilter').innerHTML =
      `<option value="all">${esc(t('allCategoriesOption'))}</option>` +
      all.map(r => `<option value="${esc(r[0])}">${esc(r[idx])}</option>`).join('');
    $('categoryFilter').value = prev;
  }

  const scopedTx = () => {
    const p = $('periodFilter').value;
    return p ? state.tx.filter(x => String(x.date).startsWith(p)) : state.tx;
  };

  function renderKPIs() {
    const list = scopedTx();
    let inc = 0, exp = 0, incN = 0, expN = 0;
    list.forEach(x => {
      const a = Number(x.amount) || 0;
      if (x.type === 'income') { inc += a; incN++; } else { exp += a; expN++; }
    });

    const bal = inc - exp;
    $('totalBalance').textContent = fmtMoney(bal);
    $('totalBalance').className = 'kpi-value ' + (bal < 0 ? 'text-rose' : 'text-dark');
    $('balanceStatus').textContent = bal < 0 ? t('balanceNegative') : t('balanceOk');

    $('totalIncome').textContent = fmtMoney(inc);
    $('incomeCount').textContent = `${incN} ${incN === 1 ? t('entryOne') : t('entryMany')}`;

    $('totalExpense').textContent = fmtMoney(exp);
    $('expenseCount').textContent = `${expN} ${expN === 1 ? t('entryOne') : t('entryMany')}`;

    $('monthlyBudgetDisplay').textContent = fmtMoney(state.budget);
    const month = $('periodFilter').value || todayISO().slice(0, 7);
    const monthExp = state.tx
      .filter(x => x.type === 'expense' && String(x.date).startsWith(month))
      .reduce((s, x) => s + (Number(x.amount) || 0), 0);

    const pct = state.budget > 0 ? Math.round((monthExp / state.budget) * 100) : 0;
    $('budgetProgressBar').style.width = `${Math.min(Math.max(pct, 0), 100)}%`;
    $('budgetProgressBar').className = 'progress-bar ' + (pct >= 90 ? 'bg-danger' : pct >= 75 ? 'bg-warning' : 'bg-dark');
    $('budgetUsageText').textContent = `${pct}% ${t('budgetUsedSuffix')} (${fmtMoney(monthExp)})`;
  }

  function renderBreakdown() {
    const exps = scopedTx().filter(x => x.type === 'expense');
    if (!exps.length) {
      $('categoryBreakdown').innerHTML = `<p class="text-muted small text-center my-3 mb-0">${esc(t('noExpenseData'))}</p>`;
      return;
    }
    const total = exps.reduce((s, x) => s + (Number(x.amount) || 0), 0);
    const map = {};
    exps.forEach(x => { const k = catKey('expense', x.category); map[k] = (map[k] || 0) + (Number(x.amount) || 0); });

    $('categoryBreakdown').innerHTML = Object.entries(map).sort((a, b) => b[1] - a[1]).map(([k, amt]) => {
      const pct = total > 0 ? ((amt / total) * 100).toFixed(1) : '0.0';
      return `
        <div class="breakdown-row">
          <div class="d-flex justify-content-between align-items-center small mb-1">
            <span class="fw-medium text-dark">${esc(catLabel('expense', k))}</span>
            <span class="text-muted">${fmtMoney(amt)} (${pct}%)</span>
          </div>
          <div class="progress" style="height: 6px;"><div class="progress-bar bg-dark" style="width:${pct}%"></div></div>
        </div>`;
    }).join('');
  }

  function renderTable() {
    const q = $('searchInput').value.trim().toLowerCase();
    const cat = $('categoryFilter').value;
    const type = document.querySelector('input[name="typeFilterRadio"]:checked')?.value || 'all';

    const rows = scopedTx().filter(x => {
      const okType = type === 'all' || x.type === type;
      const okCat = cat === 'all' || catKey(x.type, x.category) === cat;
      const okSearch = !q || [x.title, x.notes, catLabel(x.type, x.category)].some(v => String(v || '').toLowerCase().includes(q));
      return okType && okCat && okSearch;
    }).sort((a, b) => new Date(b.date) - new Date(a.date));

    $('txCountBadge').textContent = rows.length;
    $('emptyState').classList.toggle('d-none', rows.length > 0);

    $('transactionsBody').innerHTML = rows.map(x => {
      const inc = x.type === 'income';
      return `
        <tr>
          <td class="ps-3">
            <div class="fw-semibold text-dark">${esc(x.title)}</div>
            ${x.notes ? `<div class="text-muted small">${esc(x.notes)}</div>` : ''}
          </td>
          <td><span class="category-badge">${esc(catLabel(x.type, x.category))}</span></td>
          <td class="text-muted small">${esc(x.date)}</td>
          <td class="text-end fw-semibold ${inc ? 'text-emerald' : 'text-rose'}">${inc ? '+' : '-'}${fmtMoney(x.amount)}</td>
          <td class="text-end pe-3">
            <button type="button" class="action-icon-btn edit-btn" data-id="${esc(x.id)}" title="${esc(t('editBtn'))}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button type="button" class="action-icon-btn delete del-btn" data-id="${esc(x.id)}" title="${esc(t('clearAllBtn'))}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </td>
        </tr>`;
    }).join('');
  }

  const renderAll = () => { renderKPIs(); renderBreakdown(); renderTable(); };

  function applyUI() {
    const isAr = state.lang === 'ar';
    const isEgp = state.curr === 'EGP';
    document.documentElement.lang = isAr ? 'ar' : 'en';
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.title = t('pageTitle');
    $('bootstrapCss').href = isAr
      ? 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css'
      : 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css';

    $('langEnBtn').className = isAr ? 'btn btn-outline-secondary' : 'btn btn-dark active';
    $('langArBtn').className = isAr ? 'btn btn-dark active' : 'btn btn-outline-secondary';
    $('currUsdBtn').className = isEgp ? 'btn btn-outline-secondary' : 'btn btn-dark active';
    $('currEgpBtn').className = isEgp ? 'btn btn-dark active' : 'btn btn-outline-secondary';

    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });

    fillCatSelect($('qCategory'), document.querySelector('input[name="quickType"]:checked')?.value || 'expense', $('qCategory').value);
    fillCatSelect($('mCategory'), document.querySelector('input[name="modalType"]:checked')?.value || 'expense', $('mCategory').value);
    fillFilterCats();
    renderAll();
  }

  const addTx = (entry) => {
    state.tx.unshift({ id: 'tx_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), notes: '', ...entry });
    saveState();
    renderAll();
    notify(t('toastAdded'));
  };

  $('currUsdBtn').onclick = () => { state.curr = 'USD'; saveState(); applyUI(); };
  $('currEgpBtn').onclick = () => { state.curr = 'EGP'; saveState(); applyUI(); };
  $('langEnBtn').onclick = () => { state.lang = 'en'; saveState(); applyUI(); };
  $('langArBtn').onclick = () => { state.lang = 'ar'; saveState(); applyUI(); };

  document.querySelectorAll('input[name="quickType"]').forEach(r => { r.onchange = () => fillCatSelect($('qCategory'), r.value); });
  document.querySelectorAll('input[name="modalType"]').forEach(r => { r.onchange = () => fillCatSelect($('mCategory'), r.value); });

  $('quickForm').onsubmit = (e) => {
    e.preventDefault();
    const title = $('qTitle').value.trim();
    const amount = parseFloat($('qAmount').value);
    const date = $('qDate').value;
    if (!title || isNaN(amount) || amount <= 0 || !date) return;

    addTx({ type: document.querySelector('input[name="quickType"]:checked').value, title, amount, date, category: $('qCategory').value });
    $('quickForm').reset();
    $('qExpense').checked = true;
    fillCatSelect($('qCategory'), 'expense');
    $('qDate').value = todayISO();
  };

  $('addTxNavBtn').onclick = () => {
    $('editTxId').value = '';
    $('modalTransactionForm').reset();
    $('mExpense').checked = true;
    fillCatSelect($('mCategory'), 'expense');
    $('mDate').value = todayISO();
    $('transactionModalLabel').textContent = t('newTransactionModalTitle');
  };

  $('modalTransactionForm').onsubmit = (e) => {
    e.preventDefault();
    const id = $('editTxId').value;
    const title = $('mTitle').value.trim();
    const amount = parseFloat($('mAmount').value);
    const date = $('mDate').value;
    const type = document.querySelector('input[name="modalType"]:checked').value;
    const category = $('mCategory').value;
    const notes = $('mNotes').value.trim();
    if (!title || isNaN(amount) || amount <= 0 || !date) return;

    if (id) {
      const i = state.tx.findIndex(x => x.id === id);
      if (i !== -1) { state.tx[i] = { ...state.tx[i], type, title, amount, date, category, notes }; saveState(); renderAll(); notify(t('toastUpdated')); }
    } else {
      addTx({ type, title, amount, date, category, notes });
    }
    txModal.hide();
  };

  $('transactionsBody').onclick = (e) => {
    const edit = e.target.closest('.edit-btn');
    if (edit) {
      const x = state.tx.find(item => item.id === edit.dataset.id);
      if (!x) return;
      $('editTxId').value = x.id;
      document.querySelector(`input[name="modalType"][value="${x.type}"]`).checked = true;
      fillCatSelect($('mCategory'), x.type, x.category);
      $('mTitle').value = x.title;
      $('mAmount').value = x.amount;
      $('mDate').value = x.date;
      $('mNotes').value = x.notes || '';
      $('transactionModalLabel').textContent = t('editTransactionModalTitle');
      txModal.show();
      return;
    }
    const del = e.target.closest('.del-btn');
    if (del) {
      state.tx = state.tx.filter(item => item.id !== del.dataset.id);
      saveState(); renderAll(); notify(t('toastDeleted'));
    }
  };

  $('budgetModal').addEventListener('show.bs.modal', () => { $('budgetInput').value = state.budget; });
  $('saveBudgetBtn').onclick = () => {
    const val = parseFloat($('budgetInput').value);
    if (isNaN(val) || val <= 0) return;
    state.budget = val;
    saveState(); budgetModal.hide(); renderKPIs(); notify(t('toastBudgetUpdated'));
  };

  $('periodFilter').onchange = renderAll;
  $('resetPeriodBtn').onclick = () => { $('periodFilter').value = ''; renderAll(); };
  $('searchInput').oninput = renderTable;
  $('categoryFilter').onchange = renderTable;
  document.querySelectorAll('input[name="typeFilterRadio"]').forEach(r => { r.onchange = renderTable; });

  $('exportCsvBtn').onclick = () => {
    if (!state.tx.length) return notify(t('toastNoExport'));
    const csvCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = [
      ['Type', 'Title', 'Category', 'Amount', 'Currency', 'Date', 'Notes'].join(','),
      ...state.tx.map(x => [x.type, csvCell(x.title), csvCell(catLabel(x.type, x.category, 'en')), x.amount, state.curr, x.date, csvCell(x.notes)].join(','))
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `expense-tracker-${todayISO()}.csv`; a.click();
    URL.revokeObjectURL(url);
    notify(t('toastExported'));
  };

  $('clearAllBtn').onclick = () => {
    if (!state.tx.length || !confirm(t('confirmClear'))) return;
    state.tx = []; saveState(); renderAll(); notify(t('toastCleared'));
  };

  loadState();
  $('qDate').value = todayISO();
  $('mDate').value = todayISO();
  applyUI();
});
