// Logic inti MoneyMate: kategori, alokasi budget custom, dan helper format angka.

export const EXPENSE_CATEGORIES = [
  { key: 'kos', label: 'Kos & sewa', color: 'var(--lavender)' },
  { key: 'makan', label: 'Makan', color: 'var(--pink)' },
  { key: 'transport', label: 'Transportasi', color: 'var(--blue)' },
  { key: 'kuliah', label: 'Kebutuhan kuliah', color: 'var(--lavender-deep)' },
  { key: 'hiburan', label: 'Hiburan & jajan', color: 'var(--pink-deep)' },
  { key: 'lainnya', label: 'Lainnya', color: 'var(--blue-deep)' },
]

export const INCOME_SOURCES = [
  { key: 'uang_saku', label: 'Uang saku' },
  { key: 'beasiswa', label: 'Beasiswa' },
  { key: 'freelance', label: 'Freelance / part-time' },
  { key: 'lainnya', label: 'Lainnya' },
]

// Persentase default kalau user belum pernah atur sendiri (total = 100)
export const DEFAULT_BUDGET_PERCENTAGES = {
  kos: 30,
  makan: 28,
  transport: 10,
  kuliah: 10,
  hiburan: 12,
  lainnya: 10,
}

export function formatRupiah(value) {
  const n = Math.round(Number(value) || 0)
  return 'Rp' + n.toLocaleString('id-ID')
}

export function formatRupiahCompact(value) {
  const n = Number(value) || 0
  if (Math.abs(n) >= 1_000_000) return 'Rp' + (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'jt'
  if (Math.abs(n) >= 1_000) return 'Rp' + (n / 1_000).toFixed(0) + 'rb'
  return formatRupiah(n)
}

// Hitung alokasi nominal per kategori berdasarkan persentase (custom atau default) dan pemasukan bulanan
export function computeBudget(monthlyIncome, percentages) {
  const budget = {}
  EXPENSE_CATEGORIES.forEach((cat) => {
    const pct = percentages?.[cat.key] ?? DEFAULT_BUDGET_PERCENTAGES[cat.key] ?? 0
    budget[cat.key] = Math.round((monthlyIncome * pct) / 100)
  })
  return budget
}

export function sumPercentages(percentages) {
  return EXPENSE_CATEGORIES.reduce((sum, cat) => sum + (percentages?.[cat.key] ?? 0), 0)
}

export function sumByType(transactions, type) {
  return transactions
    .filter((t) => t.type === type)
    .reduce((sum, t) => sum + t.amount, 0)
}

export function sumByCategory(transactions, categoryKey) {
  return transactions
    .filter((t) => t.type === 'expense' && t.category === categoryKey)
    .reduce((sum, t) => sum + t.amount, 0)
}

// Data untuk donut chart: pengeluaran per kategori (hanya kategori yang ada pengeluarannya)
export function categoryBreakdown(transactions) {
  return EXPENSE_CATEGORIES
    .map((cat) => ({
      key: cat.key,
      name: cat.label,
      value: sumByCategory(transactions, cat.key),
      color: cat.color,
    }))
    .filter((c) => c.value > 0)
}

// Data untuk bar/line chart: pemasukan vs pengeluaran per bulan (6 bulan terakhir termasuk bulan ini)
export function monthlyTrend(transactions, monthsBack = 6) {
  const now = new Date()
  const months = []
  for (let i = monthsBack - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    months.push({
      key: monthKey(d),
      label: d.toLocaleDateString('id-ID', { month: 'short' }),
      income: 0,
      expense: 0,
    })
  }
  const map = Object.fromEntries(months.map((m) => [m.key, m]))
  transactions.forEach((t) => {
    const k = monthKey(new Date(t.date))
    if (map[k]) {
      if (t.type === 'income') map[k].income += t.amount
      else map[k].expense += t.amount
    }
  })
  return months
}

export function monthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

export function formatDateID(isoString) {
  const d = new Date(isoString)
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
}

export function uid() {
  return Math.random().toString(36).slice(2, 10)
}
