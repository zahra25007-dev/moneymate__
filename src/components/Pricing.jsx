import { useState } from 'react'
import { Check, X, Sparkles, Zap, Clock } from 'lucide-react'
import { PLANS, buildWhatsAppUrl, validateCode, getCurrentCodes } from '../lib/plans'

const PLAN_FEATURES = [
  { label: 'Catat transaksi', free: 'Maks. 30', standard: 'Unlimited', pro: 'Unlimited' },
  { label: 'Budget allocation custom', free: false, standard: true, pro: true },
  { label: 'Tema tampilan (8 pilihan)', free: false, standard: true, pro: true },
  { label: 'Target tabungan', free: 'Maks. 1', standard: 'Maks. 5', pro: 'Unlimited' },
  { label: 'Grafik & chart', free: false, standard: true, pro: true },
  { label: 'Laporan bulanan + smart insight', free: false, standard: true, pro: true },
  { label: 'Export data CSV', free: false, standard: false, pro: true },
  { label: 'Badge eksklusif', free: false, standard: '⭐ Premium', pro: '💎 Pro' },
]

function FeatureCell({ value }) {
  if (value === true) return <span style={{ color: 'var(--primary, #4CAF50)', display: 'flex', justifyContent: 'center' }}><Check size={14} strokeWidth={2.5} /></span>
  if (value === false) return <span style={{ color: 'var(--ink-faint)', display: 'flex', justifyContent: 'center' }}><X size={14} strokeWidth={2.5} /></span>
  return <span className="feat-text">{value}</span>
}

function ActivationModal({ onSuccess, onClose }) {
  const [planType, setPlanType] = useState('standard')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const codes = getCurrentCodes()

  function handleActivate() {
    if (!code.trim()) { setError('Masukkan kode aktivasi dulu ya.'); return }
    setLoading(true)
    setTimeout(() => {
      const result = validateCode(code)
      if (result.valid) {
        onSuccess(result.planId)
      } else if (result.reason === 'expired') {
        setError('Kode sudah kadaluarsa. Hubungi MoneyMate untuk perpanjangan.')
      } else {
        setError('Kode tidak valid. Cek kembali kode dari WhatsApp MoneyMate.')
      }
      setLoading(false)
    }, 800)
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <span className="modal-icon">🔑</span>
        <h2 className="modal-title">Masukkan kode aktivasi</h2>
        <p className="modal-sub">
          Kode aktivasi dikirim via WhatsApp setelah pembayaran dikonfirmasi. Kode berlaku selama 2 bulan sejak periode pembelian.
        </p>
        <div style={{ background: 'var(--primary-tint, #E8F5E9)', borderRadius: 8, padding: '8px 12px', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Clock size={14} style={{ color: 'var(--primary-deep, #2E7D32)', flexShrink: 0 }} />
          <p style={{ fontSize: '0.78rem', color: 'var(--primary-deep, #2E7D32)', margin: 0 }}>
            Kode berlaku s/d {codes.validUntil} — kode lama tidak bisa dipakai lagi setelah expired.
          </p>
        </div>
        <div className="field" style={{ marginBottom: '0.75rem' }}>
          <span className="field-label">Kode aktivasi</span>
          <input
            type="text" placeholder="Contoh: MM-STD-0626"
            value={code}
            onChange={e => { setCode(e.target.value.toUpperCase()); setError('') }}
            autoFocus
            style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'monospace' }}
          />
        </div>
        {error && <p className="modal-error">{error}</p>}
        <div className="tx-form-actions">
          <button className="btn btn--primary" onClick={handleActivate} disabled={loading}>
            {loading ? 'Memverifikasi...' : 'Aktifkan sekarang'}
          </button>
          <button className="btn btn--ghost" onClick={onClose}>Batal</button>
        </div>
        <p className="modal-footnote">Belum punya kode? Klik "Beli Sekarang" untuk hubungi MoneyMate via WhatsApp.</p>
      </div>
    </div>
  )
}

export default function Pricing({ currentPlan, onActivate }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="page">
      <header className="page-header">
        <p className="page-eyebrow">Pilih plan kamu</p>
        <h1 className="page-title">Paket harga</h1>
        <p style={{ color: 'var(--ink-soft)', fontSize: '0.92rem', marginTop: '0.5rem' }}>
          Mulai dari Rp2.500/bulan — lebih murah dari segelas kopi! ☕
        </p>
      </header>

      <div className="pricing-grid">
        <div className={`pricing-card ${currentPlan === 'free' ? 'is-current' : ''}`}>
          <div className="pricing-card-top">
            <span className="pricing-plan-name">Free</span>
            {currentPlan === 'free' && <span className="pricing-badge current-badge">Plan kamu</span>}
          </div>
          <p className="pricing-price">Gratis</p>
          <p className="pricing-period">selamanya</p>
          <button className="btn btn--ghost btn--full" disabled style={{ marginTop: '0.5rem' }}>
            {currentPlan === 'free' ? 'Sedang dipakai' : 'Free'}
          </button>
        </div>

        <div className={`pricing-card pricing-card--standard ${currentPlan === 'standard' ? 'is-current' : ''}`}>
          <div className="pricing-card-top">
            <span className="pricing-plan-name">⭐ Premium</span>
            <span className="pricing-badge popular-badge">Populer</span>
            {currentPlan === 'standard' && <span className="pricing-badge current-badge">Plan kamu</span>}
          </div>
          <p className="pricing-price">Rp5.000</p>
          <p className="pricing-period">untuk 2 bulan (Rp2.500/bulan)</p>
          {currentPlan !== 'free' ? (
            <button className="btn btn--ghost btn--full" disabled style={{ marginTop: '0.5rem' }}>
              {currentPlan === 'standard' ? 'Sedang dipakai' : 'Sudah Pro'}
            </button>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
              <button className="btn btn--primary btn--full" onClick={() => window.open(buildWhatsAppUrl('Premium', 'Rp5.000', '2 bulan'), '_blank')}>
                <Sparkles size={14} /> Beli via WhatsApp
              </button>
              <button className="btn btn--ghost btn--full" onClick={() => setShowModal(true)}>Punya kode aktivasi?</button>
            </div>
          )}
        </div>

        <div className={`pricing-card pricing-card--pro ${currentPlan === 'pro' ? 'is-current' : ''}`}>
          <div className="pricing-card-top">
            <span className="pricing-plan-name">💎 Premium Pro</span>
            {currentPlan === 'pro' && <span className="pricing-badge current-badge">Plan kamu</span>}
          </div>
          <p className="pricing-price">Rp10.000</p>
          <p className="pricing-period">untuk 2 bulan (Rp5.000/bulan)</p>
          {currentPlan === 'pro' ? (
            <button className="btn btn--ghost btn--full" disabled style={{ marginTop: '0.5rem' }}>Sedang dipakai</button>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
              <button className="btn btn--pro btn--full" onClick={() => window.open(buildWhatsAppUrl('Premium Pro', 'Rp10.000', '2 bulan'), '_blank')}>
                <Zap size={14} /> Beli via WhatsApp
              </button>
              <button className="btn btn--ghost btn--full" onClick={() => setShowModal(true)}>Punya kode aktivasi?</button>
            </div>
          )}
        </div>
      </div>

      <section className="panel">
        <div className="panel-header"><h2 className="panel-title">Perbandingan fitur</h2></div>
        <div className="feat-table">
          <div className="feat-row feat-row--header">
            <span className="feat-col-label">Fitur</span>
            <span className="feat-col">Free</span>
            <span className="feat-col feat-col--std">⭐ Premium</span>
            <span className="feat-col feat-col--pro">💎 Pro</span>
          </div>
          {PLAN_FEATURES.map(f => (
            <div className="feat-row" key={f.label}>
              <span className="feat-col-label">{f.label}</span>
              <span className="feat-col"><FeatureCell value={f.free} /></span>
              <span className="feat-col feat-col--std"><FeatureCell value={f.standard} /></span>
              <span className="feat-col feat-col--pro"><FeatureCell value={f.pro} /></span>
            </div>
          ))}
        </div>
      </section>

      <div className="pricing-footer">
        <p>Ada pertanyaan? Hubungi kami langsung via WhatsApp</p>
        <a href={buildWhatsAppUrl('', '', '')} target="_blank" rel="noreferrer" className="btn btn--ghost" style={{ marginTop: '0.5rem' }}>
          Chat MoneyMate 🐻
        </a>
      </div>

      {showModal && (
        <ActivationModal
          onSuccess={(planId) => { onActivate(planId); setShowModal(false) }}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}
