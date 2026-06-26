import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { EXPENSE_CATEGORIES, INCOME_SOURCES, formatRupiah, formatDateID, uid } from '../lib/finance'
import { getLimits } from '../lib/plans'

export default function Transactions({ transactions, currentPlan, onAdd, onDelete, onUpgrade }) {
  const [type, setType] = useState('expense')
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0].key)
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const limits = getLimits(currentPlan)
  const canAddMore = transactions.length < limits.maxTransactions

  const categoryOptions = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_SOURCES

  function handleTypeChange(nextType) {
    setType(nextType)
    setCategory(nextType === 'expense' ? EXPENSE_CATEGORIES[0].key : INCOME_SOURCES[0].key)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const numericAmount = parseFloat(amount)
    if (!numericAmount || numericAmount <= 0) return
    if (!canAddMore) { onUpgrade(); return }

    const catOption = categoryOptions.find((c) => c.key === category)
    onAdd({
      id: uid(),
      type,
      category,
      categoryLabel: catOption ? catOption.label : category,
      amount: numericAmount,
      note: note.trim(),
      date: new Date().toISOString(),
    })
    setAmount('')
    setNote('')
  }

  const sorted = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <div className="page">
      <header className="page-header">
        <p className="page-eyebrow">Catatan harian</p>
        <h1 className="page-title">Transaksi</h1>
      </header>

      <section className="panel">
        <form className="tx-form" onSubmit={handleSubmit}>
          <div className="tx-form-toggle">
            <button
              type="button"
              className={`tx-toggle-btn ${type === 'expense' ? 'is-active is-expense' : ''}`}
              onClick={() => handleTypeChange('expense')}
            >
              Pengeluaran
            </button>
            <button
              type="button"
              className={`tx-toggle-btn ${type === 'income' ? 'is-active is-income' : ''}`}
              onClick={() => handleTypeChange('income')}
            >
              Pemasukan
            </button>
          </div>

          <div className="tx-form-row">
            <label className="field">
              <span className="field-label">Kategori</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categoryOptions.map((c) => (
                  <option key={c.key} value={c.key}>{c.label}</option>
                ))}
              </select>
            </label>

            <label className="field">
              <span className="field-label">Jumlah (Rp)</span>
              <input
                type="number"
                inputMode="numeric"
                placeholder="contoh: 25000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="0"
              />
            </label>
          </div>

          <label className="field">
            <span className="field-label">Catatan (opsional)</span>
            <input
              type="text"
              placeholder="misal: makan siang warteg"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={60}
            />
          </label>

          <button type="submit" className="btn btn--primary">
            <Plus size={16} strokeWidth={2.4} />
            Catat transaksi
          </button>
          {!canAddMore && (
            <p className="limit-warning">
              Batas 30 transaksi tercapai. <button className="link-btn" onClick={onUpgrade}>Upgrade Premium</button> untuk unlimited.
            </p>
          )}
        </form>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Riwayat</h2>
          <span className="panel-meta">{transactions.length} transaksi</span>
        </div>

        {sorted.length === 0 ? (
          <p className="empty-note">Belum ada transaksi. Yuk catat yang pertama di atas.</p>
        ) : (
          <ul className="tx-list">
            {sorted.map((t) => (
              <li className="tx-item" key={t.id}>
                <div className="tx-item-info">
                  <span className="tx-item-label">{t.note || t.categoryLabel}</span>
                  <span className="tx-item-meta">{t.categoryLabel} · {formatDateID(t.date)}</span>
                </div>
                <div className="tx-item-right">
                  <span className={`tx-item-amount ${t.type === 'income' ? 'is-income' : 'is-expense'}`}>
                    {t.type === 'income' ? '+' : '-'}{formatRupiah(t.amount)}
                  </span>
                  <button
                    className="icon-btn"
                    aria-label={`Hapus transaksi ${t.note || t.categoryLabel}`}
                    onClick={() => onDelete(t.id)}
                  >
                    <Trash2 size={14} strokeWidth={2} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
