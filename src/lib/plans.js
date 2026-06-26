export const PLANS = {
  free: { id: 'free', name: 'Free', badge: null, price: null, color: 'var(--ink-faint)' },
  standard: { id: 'standard', name: 'Premium', badge: '⭐ Premium', price: 'Rp5.000', period: '2 bulan', color: 'var(--green-deep)' },
  pro: { id: 'pro', name: 'Premium Pro', badge: '💎 Pro', price: 'Rp10.000', period: '2 bulan', color: 'var(--pink-deep)' },
}

export const LIMITS = {
  free:     { maxTransactions: 30, maxGoals: 1,  customBudget: false, themes: false, charts: false, exportCsv: false, smartInsight: false },
  standard: { maxTransactions: Infinity, maxGoals: 5,  customBudget: true,  themes: true,  charts: true,  exportCsv: false, smartInsight: true },
  pro:      { maxTransactions: Infinity, maxGoals: Infinity, customBudget: true,  themes: true,  charts: true,  exportCsv: true,  smartInsight: true },
}

export function getLimits(planId) { return LIMITS[planId] || LIMITS.free }
export function canDo(planId, feature) { return getLimits(planId)[feature] ?? false }

// Time-based activation code system
// Kode berlaku 2 bulan per periode: Jan-Feb, Mar-Apr, May-Jun, Jul-Aug, Sep-Oct, Nov-Dec
// Format: MM-STD-MMYY atau MM-PRO-MMYY (MMYY = bulan awal periode + tahun)
function getCurrentPeriod() {
  const now = new Date()
  const month = now.getMonth() + 1 // 1-12
  const year = now.getFullYear()
  // Snap ke periode 2 bulan: 1, 3, 5, 7, 9, 11
  const periodStart = month % 2 === 0 ? month - 1 : month
  return { month: periodStart, year }
}

function buildCode(planKey, month, year) {
  const mm = String(month).padStart(2, '0')
  const yy = String(year).slice(-2)
  return `MM-${planKey.toUpperCase()}-${mm}${yy}`
}

export function validateCode(inputCode) {
  const code = inputCode.toUpperCase().trim()
  const { month, year } = getCurrentPeriod()

  // Check current period
  if (code === buildCode('STD', month, year)) return { valid: true, planId: 'standard' }
  if (code === buildCode('PRO', month, year)) return { valid: true, planId: 'pro' }

  // Check if it's a valid format but expired
  const expiredPattern = /^MM-(STD|PRO)-(\d{4})$/
  if (expiredPattern.test(code)) return { valid: false, reason: 'expired' }

  return { valid: false, reason: 'invalid' }
}

// Helper untuk kamu (penjual): generate kode yang harus kamu kirim ke user bulan ini
export function getCurrentCodes() {
  const { month, year } = getCurrentPeriod()
  return {
    standard: buildCode('STD', month, year),
    pro: buildCode('PRO', month, year),
    validUntil: (() => {
      const endMonth = month + 1
      const endYear = endMonth > 12 ? year + 1 : year
      const m = endMonth > 12 ? 1 : endMonth
      return `${String(m).padStart(2,'0')}/${endYear}`
    })()
  }
}

export function buildWhatsAppUrl(planName, price, period) {
  const phone = '6282195689688'
  const msg = encodeURIComponent(
    `Halo kak, saya mau upgrade MoneyMate ke *${planName}* (${price} / ${period}) 🙏\n\nMohon kirimkan QRIS dan kode aktivasinya ya kak. Terima kasih! 🐻`
  )
  return `https://wa.me/${phone}?text=${msg}`
}
