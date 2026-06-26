import { useState } from 'react'
import { Plus, Trash2, PiggyBank } from 'lucide-react'
import { formatRupiah, uid } from '../lib/finance'
import { getLimits } from '../lib/plans'

export default function Goals({ goals, currentPlan, onAdd, onContribute, onDelete, onUpgrade }) {
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [target, setTarget] = useState('')
  const limits = getLimits(currentPlan)
  const canAddMore = goals.length < limits.maxGoals

  function handleCreate(e) {
    e.preventDefault()
    const numericTarget = parseFloat(target)
    if (!name.trim() || !numericTarget || numericTarget <= 0) return
    onAdd({ id: uid(), name: name.trim(), target: numericTarget, saved: 0 })
    setName('')
    setTarget('')
    setShowForm(false)
  }

  return (
    <div className="page">
      <header className="page-header">
        <p className="page-eyebrow">Rencana jangka pendek</p>
        <h1 className="page-title">Target nabung</h1>
      </header>

      {goals.length === 0 && !showForm && (
        <div className="empty-state">
          <PiggyBank size={28} strokeWidth={1.6} />
          <p>Belum ada target tabungan. Mau nabung buat apa bulan ini?</p>
          <button className="btn btn--primary" onClick={() => setShowForm(true)}>
            <Plus size={16} strokeWidth={2.4} /> Buat target baru
          </button>
        </div>
      )}

      {goals.length > 0 && (
        <div className="goal-grid">
          {goals.map((g) => (
            <GoalCard key={g.id} goal={g} onContribute={onContribute} onDelete={onDelete} />
          ))}
        </div>
      )}

      {goals.length > 0 && !showForm && (
        canAddMore ? (
          <button className="btn btn--ghost" onClick={() => setShowForm(true)}>
            <Plus size={16} strokeWidth={2.4} /> Target baru
          </button>
        ) : (
          <button className="btn btn--ghost" onClick={onUpgrade}>
            🔒 Upgrade untuk tambah lebih banyak target
          </button>
        )
      )}

      {showForm && (
        <section className="panel">
          <form className="tx-form" onSubmit={handleCreate}>
            <label className="field">
              <span className="field-label">Nama target</span>
              <input
                type="text"
                placeholder="misal: laptop baru, dana darurat"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={40}
                autoFocus
              />
            </label>
            <label className="field">
              <span className="field-label">Target jumlah (Rp)</span>
              <input
                type="number"
                inputMode="numeric"
                placeholder="contoh: 3000000"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                min="0"
              />
            </label>
            <div className="tx-form-actions">
              <button type="submit" className="btn btn--primary">Simpan target</button>
              <button type="button" className="btn btn--ghost" onClick={() => setShowForm(false)}>Batal</button>
            </div>
          </form>
        </section>
      )}
    </div>
  )
}

function GoalCard({ goal, onContribute, onDelete }) {
  const [amount, setAmount] = useState('')
  const pct = goal.target > 0 ? Math.min(100, (goal.saved / goal.target) * 100) : 0
  const isDone = goal.saved >= goal.target

  function handleAdd(e) {
    e.preventDefault()
    const numeric = parseFloat(amount)
    if (!numeric || numeric <= 0) return
    onContribute(goal.id, numeric)
    setAmount('')
  }

  return (
    <div className={`goal-card ${isDone ? 'is-done' : ''}`}>
      <div className="goal-card-head">
        <h3 className="goal-card-name">{goal.name}</h3>
        <button
          className="icon-btn"
          aria-label={`Hapus target ${goal.name}`}
          onClick={() => onDelete(goal.id)}
        >
          <Trash2 size={14} strokeWidth={2} />
        </button>
      </div>

      <div className="track">
        <div className="track-fill" style={{ width: `${pct}%`, background: isDone ? 'var(--lavender-deep)' : 'var(--pink-deep)' }} />
      </div>

      <div className="goal-card-numbers">
        <span>{formatRupiah(goal.saved)}</span>
        <span className="goal-card-of">dari {formatRupiah(goal.target)}</span>
      </div>

      {isDone ? (
        <p className="goal-card-done">Target tercapai. Mantap! 🎉</p>
      ) : (
        <form className="goal-card-form" onSubmit={handleAdd}>
          <input
            type="number"
            inputMode="numeric"
            placeholder="Tambah tabungan"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0"
          />
          <button type="submit" className="btn btn--small">Simpan</button>
        </form>
      )}
    </div>
  )
}
