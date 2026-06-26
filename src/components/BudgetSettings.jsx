import { useState, useEffect } from 'react'
import { RotateCcw, Check, Lock } from 'lucide-react'
import { EXPENSE_CATEGORIES, DEFAULT_BUDGET_PERCENTAGES, sumPercentages, formatRupiah } from '../lib/finance'
import { canDo } from '../lib/plans'
import ThemeSelector from './ThemeSelector'

export default function BudgetSettings({
  monthlyIncome, percentages, currentPlan, currentTheme,
  onSavePercentages, onResetIncome, onChangeTheme, onUpgrade
}) {
  const [draft, setDraft] = useState(percentages)
  const [confirmReset, setConfirmReset] = useState(false)
  const canCustomBudget = canDo(currentPlan, 'customBudget')
  const canThemes = canDo(currentPlan, 'themes')

  useEffect(() => { setDraft(percentages) }, [percentages])

  const total = sumPercentages(draft)
  const isValid = total === 100
  const isDirty = JSON.stringify(draft) !== JSON.stringify(percentages)

  function handleSlider(key, value) {
    setDraft((prev) => ({ ...prev, [key]: Number(value) }))
  }

  return (
    <div className="page">
      <header className="page-header">
        <p className="page-eyebrow">Atur sendiri</p>
        <h1 className="page-title">Pengaturan</h1>
      </header>

      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Pemasukan bulanan</h2>
        </div>
        <p className="settings-current-income">{formatRupiah(monthlyIncome)}</p>
        <p className="empty-note" style={{ marginBottom: '1rem' }}>
          Reset akan meminta kamu isi ulang pemasukan — transaksi & tabungan tidak terhapus.
        </p>
        {!confirmReset ? (
          <button className="btn btn--ghost" onClick={() => setConfirmReset(true)}>
            <RotateCcw size={15} strokeWidth={2.2} /> Reset pemasukan bulanan
          </button>
        ) : (
          <div className="reset-confirm">
            <p className="reset-confirm-text">Yakin mau reset pemasukan bulanan?</p>
            <div className="tx-form-actions">
              <button className="btn btn--small btn--danger" onClick={onResetIncome}>Ya, reset</button>
              <button className="btn btn--ghost" onClick={() => setConfirmReset(false)}>Batal</button>
            </div>
          </div>
        )}
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Tema tampilan</h2>
          {!canThemes && (
            <span className="premium-gate-badge" onClick={onUpgrade}>
              <Lock size={11} strokeWidth={2.5} /> Premium
            </span>
          )}
        </div>
        <ThemeSelector
          currentTheme={currentTheme}
          currentPlan={currentPlan}
          onSelect={onChangeTheme}
          onUpgrade={onUpgrade}
        />
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Alokasi budget per kategori</h2>
          {!canCustomBudget ? (
            <span className="premium-gate-badge" onClick={onUpgrade}>
              <Lock size={11} strokeWidth={2.5} /> Premium
            </span>
          ) : (
            <span className={`panel-meta ${isValid ? 'is-valid' : 'is-invalid'}`}>{total}% dari 100%</span>
          )}
        </div>

        {!canCustomBudget ? (
          <div className="locked-feature" onClick={onUpgrade}>
            <Lock size={20} strokeWidth={1.8} />
            <p>Upgrade ke Premium untuk atur persentase budget tiap kategori sendiri.</p>
            <button className="btn btn--primary btn--small">Upgrade sekarang</button>
          </div>
        ) : (
          <>
            <div className="track track--total">
              <div className="track-fill" style={{ width: `${Math.min(100, total)}%`, background: isValid ? 'var(--lavender-deep)' : 'var(--rose)' }} />
            </div>
            {!isValid && <p className="settings-warning">Total harus tepat 100%. {total > 100 ? 'Kurangi' : 'Tambah'} {Math.abs(100 - total)}% lagi.</p>}
            <div className="slider-list">
              {EXPENSE_CATEGORIES.map((cat) => {
                const pct = draft[cat.key] ?? 0
                return (
                  <div className="slider-row" key={cat.key}>
                    <div className="slider-row-head">
                      <span className="slider-row-label">{cat.label}</span>
                      <span className="slider-row-value" style={{ color: cat.color }}>{pct}%</span>
                    </div>
                    <input type="range" min="0" max="100" value={pct}
                      onChange={(e) => handleSlider(cat.key, e.target.value)}
                      style={{ accentColor: cat.color }} className="slider-input" />
                    <span className="slider-row-amount">≈ {formatRupiah((monthlyIncome * pct) / 100)} / bulan</span>
                  </div>
                )
              })}
            </div>
            <div className="tx-form-actions" style={{ marginTop: '1.25rem' }}>
              <button className="btn btn--primary" disabled={!isValid || !isDirty} onClick={() => onSavePercentages(draft)}>
                <Check size={16} strokeWidth={2.4} /> Simpan alokasi
              </button>
              <button className="btn btn--ghost" onClick={() => setDraft(DEFAULT_BUDGET_PERCENTAGES)}>Pakai default</button>
            </div>
          </>
        )}
      </section>
    </div>
  )
}
