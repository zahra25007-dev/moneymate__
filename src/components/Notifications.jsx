import { useState } from 'react'
import { Bell, X } from 'lucide-react'
import { sumByCategory, sumByType, EXPENSE_CATEGORIES } from '../lib/finance'

function generateNotifications(transactions, budget, goals) {
  const notifs = []
  const income = sumByType(transactions, 'income')
  const expense = sumByType(transactions, 'expense')

  // Cek kategori yang hampir habis
  EXPENSE_CATEGORIES.forEach(cat => {
    const spent = sumByCategory(transactions, cat.key)
    const allotted = budget[cat.key] || 0
    if (allotted > 0) {
      const pct = (spent / allotted) * 100
      if (pct >= 100) {
        notifs.push({ id: `over-${cat.key}`, type: 'danger', icon: '⚠️', text: `Budget ${cat.label} sudah melewati batas bulan ini!`, time: 'Baru saja' })
      } else if (pct >= 85) {
        notifs.push({ id: `warn-${cat.key}`, type: 'warning', icon: '🔔', text: `Budget ${cat.label} sudah ${Math.round(pct)}% terpakai — hati-hati!`, time: 'Hari ini' })
      }
    }
  })

  // Cek goals yang hampir tercapai
  goals.forEach(g => {
    const pct = g.target > 0 ? (g.saved / g.target) * 100 : 0
    if (pct >= 100) {
      notifs.push({ id: `goal-done-${g.id}`, type: 'success', icon: '🎉', text: `Target "${g.name}" tercapai! Selamat!`, time: 'Baru saja' })
    } else if (pct >= 80) {
      notifs.push({ id: `goal-near-${g.id}`, type: 'info', icon: '💪', text: `Target "${g.name}" sudah ${Math.round(pct)}% — hampir sampai!`, time: 'Kemarin' })
    }
  })

  // Cek saldo menipis
  const remaining = income - expense
  if (income > 0 && remaining > 0 && remaining / income < 0.2) {
    notifs.push({ id: 'low-balance', type: 'warning', icon: '💸', text: `Saldo kamu tinggal ${Math.round((remaining/income)*100)}% dari pemasukan — jaga pengeluaran ya!`, time: '1 jam lalu' })
  }

  // Default jika tidak ada
  if (notifs.length === 0) {
    notifs.push({ id: 'all-good', type: 'success', icon: '✅', text: 'Keuangan kamu aman bulan ini. Pertahankan ya!', time: 'Hari ini' })
  }

  return notifs
}

const TYPE_COLOR = {
  danger: 'var(--rose)',
  warning: 'var(--amber-deep, #F57F17)',
  success: 'var(--green, #4CAF50)',
  info: 'var(--blue-deep, #1565C0)',
}

export default function NotificationBell({ transactions, budget, goals }) {
  const [open, setOpen] = useState(false)
  const notifs = generateNotifications(transactions, budget, goals)
  const unread = notifs.filter(n => n.type !== 'success' || notifs.length === 1).length

  return (
    <div style={{ position: 'relative' }}>
      <button
        className="icon-btn"
        onClick={() => setOpen(!open)}
        aria-label="Notifikasi"
        style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--primary-tint, var(--green-light))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <Bell size={17} strokeWidth={2} style={{ color: 'var(--primary-deep, var(--green-deep))' }} />
        {unread > 0 && (
          <span style={{ position: 'absolute', top: 2, right: 2, width: 10, height: 10, background: 'var(--rose)', borderRadius: '50%', border: '1.5px solid white' }} />
        )}
      </button>

      {open && (
        <div style={{ position: 'absolute', right: 0, top: 44, width: 300, background: 'var(--paper-raised)', border: '1px solid var(--line-strong)', borderRadius: 'var(--radius-md)', boxShadow: '0 8px 32px rgba(0,0,0,0.12)', zIndex: 50, overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px', borderBottom: '0.5px solid var(--line)' }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>Notifikasi</span>
            <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Tutup"><X size={14} /></button>
          </div>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, maxHeight: 280, overflowY: 'auto' }}>
            {notifs.map(n => (
              <li key={n.id} style={{ display: 'flex', gap: 10, padding: '10px 14px', borderBottom: '0.5px solid var(--line)' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: TYPE_COLOR[n.type], flexShrink: 0, marginTop: 5 }} />
                <div>
                  <p style={{ fontSize: 12, lineHeight: 1.45, marginBottom: 2 }}>{n.text}</p>
                  <p style={{ fontSize: 11, color: 'var(--ink-faint)' }}>{n.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
