import { LayoutGrid, ArrowLeftRight, Target, PieChart, SlidersHorizontal, Crown, FileText } from 'lucide-react'
import { PLANS } from '../lib/plans'

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Ringkasan', icon: LayoutGrid },
  { key: 'transactions', label: 'Transaksi', icon: ArrowLeftRight },
  { key: 'goals', label: 'Target nabung', icon: Target },
  { key: 'charts', label: 'Grafik', icon: PieChart },
  { key: 'report', label: 'Laporan bulanan', icon: FileText },
  { key: 'settings', label: 'Pengaturan', icon: SlidersHorizontal },
  { key: 'pricing', label: 'Paket harga', icon: Crown },
]

export default function Sidebar({ active, onChange, currentPlan, className = '' }) {
  const plan = PLANS[currentPlan] || PLANS.free

  return (
    <aside className={`sidebar ${className}`}>
      <div className="sidebar-brand">
        <img src="/logo.png" alt="MoneyMate" style={{ width: 36, height: 36, objectFit: 'contain', borderRadius: 8, background: 'white', padding: 2 }} />
        <div>
          <div className="sidebar-brand-name">MoneyMate</div>
          <div className="sidebar-brand-tagline">your financial mate</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            className={`sidebar-nav-item ${active === key ? 'is-active' : ''}`}
            onClick={() => onChange(key)}
          >
            <Icon size={16} strokeWidth={2} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-plan-badge" onClick={() => onChange('pricing')}>
        {currentPlan === 'free' ? (
          <>
            <span className="sidebar-plan-label">Pakai gratis</span>
            <span className="sidebar-plan-upgrade">Upgrade →</span>
          </>
        ) : (
          <span className="sidebar-plan-active">{plan.badge}</span>
        )}
      </div>

      <div className="sidebar-footnote">
        <p>"Your financial mate,<br/>every step of the way" 🐻</p>
      </div>
    </aside>
  )
}
