import { Sparkles } from 'lucide-react'

export default function UpgradeModal({ feature, onGoToPricing, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <span className="modal-icon">✨</span>
        <h2 className="modal-title">Fitur Premium</h2>
        <p className="modal-sub">
          <strong>{feature}</strong> tersedia untuk pengguna Premium dan Premium Pro.
          Mulai dari <strong>Rp2.500/bulan</strong> — harga segelas kopi!
        </p>
        <div className="tx-form-actions" style={{ justifyContent: 'center' }}>
          <button className="btn btn--primary" onClick={onGoToPricing}>
            <Sparkles size={15} strokeWidth={2.2} />
            Lihat paket harga
          </button>
          <button className="btn btn--ghost" onClick={onClose}>Nanti aja</button>
        </div>
      </div>
    </div>
  )
}
