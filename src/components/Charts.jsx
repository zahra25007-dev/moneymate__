import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from 'recharts'
import { categoryBreakdown, monthlyTrend, formatRupiah, formatRupiahCompact } from '../lib/finance'
import { canDo } from '../lib/plans'
import { Lock } from 'lucide-react'

// Resolve CSS variable color strings (e.g. "var(--pink)") to actual hex,
// because recharts/SVG fill needs a real color value, not a CSS var reference in some browsers.
function resolveColor(cssVar) {
  if (typeof window === 'undefined') return '#B6A6E8'
  const match = cssVar.match(/var\((--[a-z-]+)\)/)
  if (!match) return cssVar
  const value = getComputedStyle(document.documentElement).getPropertyValue(match[1])
  return value.trim() || '#B6A6E8'
}

function DonutTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const item = payload[0]
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-label">{item.name}</p>
      <p className="chart-tooltip-value">{formatRupiah(item.value)}</p>
    </div>
  )
}

function TrendTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-label">{label}</p>
      {payload.map((p) => (
        <p className="chart-tooltip-value" key={p.dataKey} style={{ color: p.fill }}>
          {p.name}: {formatRupiah(p.value)}
        </p>
      ))}
    </div>
  )
}

export default function Charts({ transactions, currentPlan, onUpgrade }) {
  const canCharts = canDo(currentPlan, 'charts')

  if (!canCharts) {
    return (
      <div className="page">
        <header className="page-header">
          <p className="page-eyebrow">Visualisasi</p>
          <h1 className="page-title">Grafik keuangan</h1>
        </header>
        <div className="locked-feature-full" onClick={onUpgrade}>
          <Lock size={28} strokeWidth={1.6} />
          <h3>Fitur Premium</h3>
          <p>Grafik & chart tersedia untuk pengguna Premium dan Premium Pro. Mulai dari Rp2.500/bulan.</p>
          <button className="btn btn--primary">Upgrade sekarang</button>
        </div>
      </div>
    )
  }
  const breakdown = categoryBreakdown(transactions)
  const trend = monthlyTrend(transactions, 6)
  const hasExpenses = breakdown.length > 0
  const hasTrendData = trend.some((m) => m.income > 0 || m.expense > 0)

  return (
    <div className="page">
      <header className="page-header">
        <p className="page-eyebrow">Visualisasi</p>
        <h1 className="page-title">Grafik keuangan</h1>
      </header>

      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Pengeluaran per kategori</h2>
        </div>
        {!hasExpenses ? (
          <p className="empty-note">Belum ada pengeluaran tercatat. Grafik akan muncul setelah ada transaksi.</p>
        ) : (
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={breakdown}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={62}
                  outerRadius={92}
                  paddingAngle={3}
                  stroke="none"
                >
                  {breakdown.map((entry) => (
                    <Cell key={entry.key} fill={resolveColor(entry.color)} />
                  ))}
                </Pie>
                <Tooltip content={<DonutTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <ul className="chart-legend">
              {breakdown.map((entry) => (
                <li className="chart-legend-item" key={entry.key}>
                  <span className="chart-legend-dot" style={{ background: entry.color }} />
                  <span className="chart-legend-label">{entry.name}</span>
                  <span className="chart-legend-value">{formatRupiahCompact(entry.value)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Tren 6 bulan terakhir</h2>
        </div>
        {!hasTrendData ? (
          <p className="empty-note">Belum ada data cukup untuk menampilkan tren bulanan.</p>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={trend} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 12, fill: 'var(--ink-soft)' }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 11, fill: 'var(--ink-faint)' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => formatRupiahCompact(v)}
                width={56}
              />
              <Tooltip content={<TrendTooltip />} cursor={{ fill: 'var(--card)' }} />
              <Legend
                wrapperStyle={{ fontSize: 12, color: 'var(--ink-soft)' }}
                formatter={(value) => (value === 'income' ? 'Pemasukan' : 'Pengeluaran')}
              />
              <Bar dataKey="income" name="income" fill={resolveColor('var(--blue)')} radius={[6, 6, 0, 0]} />
              <Bar dataKey="expense" name="expense" fill={resolveColor('var(--pink)')} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </section>
    </div>
  )
}
