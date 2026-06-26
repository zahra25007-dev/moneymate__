import { useState } from 'react'

export default function Onboarding({ onComplete }) {
  const [income, setIncome] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const numeric = parseFloat(income)
    if (!numeric || numeric <= 0) return
    onComplete(numeric)
  }

  return (
    <div className="onboarding">
      <div className="onboarding-card">
        <div className="onboarding-logo">
          <img src="/logo.png" alt="MoneyMate mascot" style={{ width: 96, height: 96, objectFit: 'contain' }} />
        </div>
        <h1 className="onboarding-title">MoneyMate</h1>
        <p className="onboarding-tagline">"Your financial mate, every step of the way"</p>
        <p className="onboarding-sub">
          Sebelum mulai, kasih tau berapa kira-kira uang yang kamu terima tiap bulan
          (uang saku, beasiswa, atau gabungan semuanya). Ini buat hitungkan saran budget otomatis.
        </p>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <label className="field">
            <span className="field-label">Pemasukan per bulan (Rp)</span>
            <input
              type="number" inputMode="numeric"
              placeholder="contoh: 1500000"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              autoFocus min="0"
            />
          </label>
          <button type="submit" className="btn btn--primary btn--full">Mulai catat keuangan 🐻</button>
        </form>

        <p className="onboarding-footnote">Data tersimpan di browser kamu — aman & privat.</p>
      </div>
    </div>
  )
}
