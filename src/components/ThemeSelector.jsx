import { THEMES } from '../lib/themes'
import { Lock } from 'lucide-react'

export default function ThemeSelector({ currentTheme, currentPlan, onSelect, onUpgrade }) {
  const isPremium = currentPlan === 'standard' || currentPlan === 'pro'

  return (
    <div className="theme-grid">
      {THEMES.map((theme) => {
        const locked = !theme.free && !isPremium
        return (
          <button
            key={theme.id}
            className={`theme-card ${currentTheme === theme.id ? 'is-active' : ''} ${locked ? 'is-locked' : ''}`}
            onClick={() => locked ? onUpgrade() : onSelect(theme.id)}
            title={theme.name}
          >
            <span className="theme-preview" style={{ background: theme.preview }} />
            <span className="theme-name">{theme.name}</span>
            {locked && (
              <span className="theme-lock">
                <Lock size={11} strokeWidth={2.5} />
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
