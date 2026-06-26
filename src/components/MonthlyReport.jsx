import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { EXPENSE_CATEGORIES, formatRupiah, formatRupiahCompact, sumByType, sumByCategory, monthKey } from '../lib/finance'
import { canDo } from '../lib/plans'

function getSmartInsight(transactions, budget) {
  const cats = EXPENSE_CATEGORIES.map(cat => ({
    ...cat,
    spent: sumByCategory(transactions, cat.key),
    allotted: budget[cat.key] || 0,
  })).filter(c => c.allotted > 0)

  const overBudget = cats.filter(c => c.spent > c.allotted)
  const mostSpent = [...cats].sort((a, b) => b.spent - a.spent)[0]
  const savings = sumByType(transactions, 'income') - sumByType(transactions, 'expense')

  if (overBudget.length > 0) {
    return `Pengeluaran ${overBudget[0].label.toLowerCase()} melebihi budget bulan ini. Coba kurangi ${formatRupiahCompact(overBudget[0].spent - overBudget[0].allotted)} di bulan depan.`
  }
  if (mostSpent && mostSpent.spent > 0) {
    const pct = Math.round((mostSpent.spent / (sumByType(transactions, 'expense') || 1)) * 100)
    return `${mostSpent.label} jadi pengeluaran terbesar bulan ini (${pct}% dari total). ${savings > 0 ? `Kamu berhasil sisihkan ${formatRupiahCompact(savings)} — bagus banget!` : 'Coba lebih hemat bulan depan ya.'}`
  }
  return savings > 0
    ? `Selamat! Kamu berhasil menyisihkan ${formatRupiahCompact(savings)} bulan ini. Pertahankan kebiasaan baik ini!`
    : 'Mulai catat transaksi untuk mendapatkan insight keuangan personalmu.'
}

export default function MonthlyReport({ transactions, budget, currentPlan, onUpgrade }) {
  const now = new Date()
  const monthLabel = now.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })

  const thisMonthTx = useMemo(() => {
    const key = monthKey(now)
    return transactions.filter(t => monthKey(new Date(t.date)) === key)
  }, [transactions])

  const income = sumByType(thisMonthTx, 'income')
  const expense = sumByType(thisMonthTx, 'expense')
  const savings = income - expense
  const savingRate = income > 0 ? Math.round((savings / income) * 100) : 0

  const catData = EXPENSE_CATEGORIES.map(cat => ({
    name: cat.label.split(' ')[0],
    pengeluaran: sumByCategory(thisMonthTx, cat.key),
  })).filter(c => c.pengeluaran > 0)

  const insight = getSmartInsight(thisMonthTx, budget)

  function handleExport() {
    if (!canDo(currentPlan, 'exportCsv')) { onUpgrade(); return }
    const headers = ['Tanggal', 'Tipe', 'Kategori', 'Catatan', 'Jumlah']
    const rows = thisMonthTx.map(t => [
      new Date(t.date).toLocaleDateString('id-ID'),
      t.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
      t.categoryLabel, t.note || '', t.amount,
    ])
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = `moneymate-${monthKey(now)}.csv`; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="page">
      <header className="page-header">
        <p className="page-eyebrow">Ringkasan otomatis</p>
        <h1 className="page-title">Laporan {monthLabel}</h1>
      </header>

      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Total pemasukan</span>
          </div>
          <p className="stat-value" style={{ color: 'var(--blue-deep, #1565C0)' }}>{formatRupiah(income)}</p>
        </div>
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Total pengeluaran</span>
          </div>
          <p className="stat-value" style={{ color: 'var(--rose)' }}>{formatRupiah(expense)}</p>
        </div>
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Berhasil ditabung</span>
          </div>
          <p className="stat-value" style={{ color: 'var(--primary-deep, #2E7D32)' }}>{formatRupiah(Math.max(0, savings))}</p>
        </div>
        <div className="stat-card stat-card--accent">
          <div className="stat-card-top">
            <span className="stat-label">Saving rate</span>
          </div>
          <p className="stat-value">{savingRate}%</p>
        </div>
      </div>

      {thisMonthTx.length === 0 ? (
        <div className="panel">
          <p className="empty-note">Belum ada transaksi bulan ini. Mulai catat dari menu Transaksi.</p>
        </div>
      ) : (
        <>
          <section className="panel">
            <div className="panel-header">
              <h2 className="panel-title">Pengeluaran per kategori</h2>
            </div>
            {catData.length > 0 ? (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={catData} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--ink-soft)' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--ink-faint)' }} axisLine={false} tickLine={false} tickFormatter={v => formatRupiahCompact(v)} width={52} />
                  <Tooltip formatter={v => [formatRupiah(v), 'Pengeluaran']} cursor={{ fill: 'var(--card)' }} contentStyle={{ border: '0.5px solid var(--line)', borderRadius: 8, fontSize: 12 }} />
                  <Bar dataKey="pengeluaran" fill="var(--primary, #4CAF50)" radius={[6,6,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="empty-note">Belum ada pengeluaran tercatat bulan ini.</p>
            )}
          </section>

          <section className="panel" style={{ background: 'var(--primary-tint, #E8F5E9)', border: '1px solid var(--primary, #4CAF50)' }}>
            <div className="panel-header">
              <h2 className="panel-title">✨ Smart Insight</h2>
              {!canDo(currentPlan, 'smartInsight') && (
                <span className="premium-gate-badge" onClick={onUpgrade}>Premium</span>
              )}
            </div>
            {canDo(currentPlan, 'smartInsight') ? (
              <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--primary-deep, #2E7D32)' }}>{insight}</p>
            ) : (
              <div className="locked-feature" onClick={onUpgrade} style={{ padding: '1rem', background: 'transparent' }}>
                <p style={{ fontSize: '0.85rem' }}>Upgrade Premium untuk mendapatkan analisis keuangan personalmu setiap bulan.</p>
                <button className="btn btn--primary btn--small">Upgrade sekarang</button>
              </div>
            )}
          </section>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btn--ghost" onClick={handleExport}>
              {canDo(currentPlan, 'exportCsv') ? '⬇ Export CSV' : '🔒 Export CSV (Pro)'}
            </button>
          </div>
        </>
      )}
    </div>
  )
}
