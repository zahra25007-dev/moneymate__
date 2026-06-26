import { useState, useMemo, useEffect } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Transactions from './components/Transactions'
import Goals from './components/Goals'
import Charts from './components/Charts'
import BudgetSettings from './components/BudgetSettings'
import Pricing from './components/Pricing'
import Onboarding from './components/Onboarding'
import UpgradeModal from './components/UpgradeModal'
import MonthlyReport from './components/MonthlyReport'
import NotificationBell from './components/Notifications'
import { useLocalStorage } from './lib/useLocalStorage'
import { computeBudget, DEFAULT_BUDGET_PERCENTAGES } from './lib/finance'
import { canDo } from './lib/plans'
import { applyTheme } from './lib/themes'
import { Menu, X } from 'lucide-react'

export default function App() {
  const [monthlyIncome, setMonthlyIncome] = useLocalStorage('mm_income', null)
  const [budgetPercentages, setBudgetPercentages] = useLocalStorage('mm_budget_percentages', DEFAULT_BUDGET_PERCENTAGES)
  const [transactions, setTransactions] = useLocalStorage('mm_transactions', [])
  const [goals, setGoals] = useLocalStorage('mm_goals', [])
  const [currentPlan, setCurrentPlan] = useLocalStorage('mm_plan', 'free')
  const [currentTheme, setCurrentTheme] = useLocalStorage('mm_theme', 'green')
  const [activeTab, setActiveTab] = useState('dashboard')
  const [navOpen, setNavOpen] = useState(false)
  const [upgradeModal, setUpgradeModal] = useState(null)

  const budget = useMemo(
    () => (monthlyIncome ? computeBudget(monthlyIncome, budgetPercentages) : {}),
    [monthlyIncome, budgetPercentages]
  )

  useEffect(() => { applyTheme(currentTheme) }, [currentTheme])

  function handleActivatePlan(planId) {
    setCurrentPlan(planId)
    setActiveTab('dashboard')
  }

  function handleChangeTheme(themeId) {
    setCurrentTheme(themeId)
    applyTheme(themeId)
  }

  function handleUpgradePrompt(feature) {
    setUpgradeModal({ feature })
  }

  function goToPricing() {
    setUpgradeModal(null)
    setActiveTab('pricing')
  }

  if (monthlyIncome === null) {
    return <Onboarding onComplete={(income) => setMonthlyIncome(income)} />
  }

  return (
    <div className="app-shell">
      <Sidebar
        active={activeTab}
        onChange={(tab) => { setActiveTab(tab); setNavOpen(false) }}
        currentPlan={currentPlan}
        className={navOpen ? 'is-open' : ''}
      />

      {navOpen && <div className="nav-scrim" onClick={() => setNavOpen(false)} />}

      <div className="app-main">
        <div className="mobile-topbar">
          <span className="mobile-topbar-brand">MoneyMate</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <NotificationBell transactions={transactions} budget={budget} goals={goals} />
            <button className="icon-btn" onClick={() => setNavOpen(!navOpen)} aria-label="Buka menu">
              {navOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className="desktop-topbar-actions">
          <NotificationBell transactions={transactions} budget={budget} goals={goals} />
        </div>

        {activeTab === 'dashboard' && (
          <Dashboard transactions={transactions} budget={budget} />
        )}
        {activeTab === 'transactions' && (
          <Transactions
            transactions={transactions}
            currentPlan={currentPlan}
            onAdd={(tx) => setTransactions(p => [...p, tx])}
            onDelete={(id) => setTransactions(p => p.filter(t => t.id !== id))}
            onUpgrade={() => handleUpgradePrompt('Transaksi unlimited')}
          />
        )}
        {activeTab === 'goals' && (
          <Goals
            goals={goals}
            currentPlan={currentPlan}
            onAdd={(g) => setGoals(p => [...p, g])}
            onContribute={(id, amt) => setGoals(p => p.map(g => g.id === id ? { ...g, saved: g.saved + amt } : g))}
            onDelete={(id) => setGoals(p => p.filter(g => g.id !== id))}
            onUpgrade={() => handleUpgradePrompt('Target tabungan lebih banyak')}
          />
        )}
        {activeTab === 'charts' && (
          <Charts
            transactions={transactions}
            currentPlan={currentPlan}
            onUpgrade={() => handleUpgradePrompt('Grafik & chart')}
          />
        )}
        {activeTab === 'report' && (
          <MonthlyReport
            transactions={transactions}
            budget={budget}
            currentPlan={currentPlan}
            onUpgrade={() => handleUpgradePrompt('Laporan bulanan & Smart Insight')}
          />
        )}
        {activeTab === 'settings' && (
          <BudgetSettings
            monthlyIncome={monthlyIncome}
            percentages={budgetPercentages}
            currentPlan={currentPlan}
            currentTheme={currentTheme}
            onSavePercentages={setBudgetPercentages}
            onResetIncome={() => { setMonthlyIncome(null); setActiveTab('dashboard') }}
            onChangeTheme={handleChangeTheme}
            onUpgrade={() => handleUpgradePrompt('Pengaturan Premium')}
          />
        )}
        {activeTab === 'pricing' && (
          <Pricing currentPlan={currentPlan} onActivate={handleActivatePlan} />
        )}
      </div>

      {upgradeModal && (
        <UpgradeModal
          feature={upgradeModal.feature}
          onGoToPricing={goToPricing}
          onClose={() => setUpgradeModal(null)}
        />
      )}
    </div>
  )
}
