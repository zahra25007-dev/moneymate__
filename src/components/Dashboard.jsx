import { TrendingUp, TrendingDown, Wallet2 } from 'lucide-react'
import { EXPENSE_CATEGORIES, formatRupiah, sumByType, sumByCategory } from '../lib/finance'

export default function Dashboard({ transactions, budget }) {
  const income = sumByType(transactions, 'income')
  const expense = sumByType(transactions, 'expense')
  const remaining = income - expense
  const totalBudget = Object.values(budget).reduce((a, b) => a + b, 0)
  const spentPct = totalBudget > 0 ? Math.min(100, (expense / totalBudget) * 100) : 0

  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)

  return (
    <div className="page">
      <header className="page-header">
        <p className="page-eyebrow">Bulan ini</p>
        <h1 className="page-title">Ringkasan keuangan</h1>
      </header>

      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-icon stat-icon--blue"><TrendingUp size={14} strokeWidth={2.2} /></span>
            <span className="stat-label">Pemasukan</span>
          </div>
          <p className="stat-value" style={{ color: 'var(--blue-deep, #1565C0)' }}>{formatRupiah(income)}</p>
        </div>
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-icon stat-icon--rose"><TrendingDown size={14} strokeWidth={2.2} /></span>
            <span className="stat-label">Pengeluaran</span>
          </div>
          <p className="stat-value" style={{ color: 'var(--rose, #E57373)' }}>{formatRupiah(expense)}</p>
        </div>
        <div className="stat-card stat-card--accent">
          <div className="stat-card-top">
            <span className="stat-icon stat-icon--ink"><Wallet2 size={14} strokeWidth={2.2} /></span>
            <span className="stat-label">Sisa saldo</span>
          </div>
          <p className="stat-value">{formatRupiah(remaining)}</p>
        </div>
      </div>

      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Pemakaian budget bulan ini</h2>
          <span className="panel-meta">{Math.round(spentPct)}% terpakai</span>
        </div>
        <div className="track">
          <div className="track-fill" style={{
            width: `${spentPct}%`,
            background: spentPct > 90 ? 'var(--rose)' : spentPct > 70 ? '#FF9800' : 'var(--primary, #4CAF50)',
          }} />
        </div>
        <div className="category-list">
          {EXPENSE_CATEGORIES.map((cat) => {
            const spent = sumByCategory(transactions, cat.key)
            const allotted = budget[cat.key] || 0
            const pct = allotted > 0 ? Math.min(100, (spent / allotted) * 100) : 0
            return (
              <div className="category-row" key={cat.key}>
                <div className="category-row-head">
                  <span className="category-row-label">{cat.label}</span>
                  <span className="category-row-amount">
                    {formatRupiah(spent)} <span className="category-row-amount-of">/ {formatRupiah(allotted)}</span>
                  </span>
                </div>
                <div className="track track--thin">
                  <div className="track-fill" style={{
                    width: `${pct}%`,
                    background: pct > 100 ? 'var(--rose)' : pct > 85 ? '#FF9800' : 'var(--primary, #4CAF50)',
                  }} />
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Transaksi terbaru</h2>
        </div>
        {recent.length === 0 ? (
          <p className="empty-note">Belum ada transaksi. Mulai catat dari tab Transaksi ya.</p>
        ) : (
          <ul className="tx-mini-list">
            {recent.map((t) => (
              <li key={t.id} className="tx-mini-item">
                <span>{t.note || t.categoryLabel}</span>
                <span className={`tx-mini-amount ${t.type === 'income' ? 'is-income' : 'is-expense'}`}>
                  {t.type === 'income' ? '+' : '-'}{formatRupiah(t.amount)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
