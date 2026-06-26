export const THEMES = [
  {
    id: 'green', name: 'MoneyMate Green', free: true,
    vars: { '--paper':'#F7FAF7','--paper-raised':'#FFFFFF','--card':'#EBF3EB','--ink':'#1B2E1B','--ink-soft':'#4A6B4A','--ink-faint':'#90B090','--primary':'#4CAF50','--primary-deep':'#2E7D32','--primary-tint':'#E8F5E9','--accent':'#C2185B','--accent-tint':'#FCE4EC','--sidebar-from':'#2E7D32','--sidebar-to':'#1B5E20' },
    preview: 'linear-gradient(135deg, #4CAF50, #81C784)',
  },
  {
    id: 'pastel', name: 'Pastel', free: true,
    vars: { '--paper':'#F7F3FA','--paper-raised':'#FFFFFF','--card':'#F0E9F6','--ink':'#3A3247','--ink-soft':'#7A7088','--ink-faint':'#B0A6C0','--primary':'#8870C9','--primary-deep':'#6B52B5','--primary-tint':'#EDE7FB','--accent':'#D9789F','--accent-tint':'#FBE5EE','--sidebar-from':'#8870C9','--sidebar-to':'#D9789F' },
    preview: 'linear-gradient(135deg, #B6A6E8, #F4A6C1)',
  },
  {
    id: 'white', name: 'White Clean', free: false,
    vars: { '--paper':'#F8F8F8','--paper-raised':'#FFFFFF','--card':'#F0F0F0','--ink':'#1A1A2E','--ink-soft':'#555577','--ink-faint':'#AAAACC','--primary':'#4A4AE8','--primary-deep':'#2A2A9E','--primary-tint':'#EDEDFD','--accent':'#E84A7A','--accent-tint':'#FDE4EC','--sidebar-from':'#2A2A5E','--sidebar-to':'#4A4AE8' },
    preview: 'linear-gradient(135deg, #EDEDFD, #F0F0F0)',
  },
  {
    id: 'dark', name: 'Dark Mode', free: false,
    vars: { '--paper':'#1A1A2E','--paper-raised':'#22223B','--card':'#2D2D4E','--ink':'#E8E8F5','--ink-soft':'#A8A8C5','--ink-faint':'#6868A0','--primary':'#9B7FE8','--primary-deep':'#7B5EC9','--primary-tint':'#2D2D4E','--accent':'#E87FAB','--accent-tint':'#3E1A2E','--sidebar-from':'#0D0D1A','--sidebar-to':'#22223B' },
    preview: 'linear-gradient(135deg, #1A1A2E, #22223B)',
  },
  {
    id: 'blue', name: 'Ocean Blue', free: false,
    vars: { '--paper':'#EFF6FF','--paper-raised':'#FFFFFF','--card':'#DBEAFE','--ink':'#1E3A5F','--ink-soft':'#3B6A9E','--ink-faint':'#93C5FD','--primary':'#2563EB','--primary-deep':'#1D4ED8','--primary-tint':'#EFF6FF','--accent':'#0EA5E9','--accent-tint':'#E0F2FE','--sidebar-from':'#1E3A5F','--sidebar-to':'#2563EB' },
    preview: 'linear-gradient(135deg, #2563EB, #0EA5E9)',
  },
  {
    id: 'pink', name: 'Cherry Blossom', free: false,
    vars: { '--paper':'#FFF0F5','--paper-raised':'#FFFFFF','--card':'#FFE0EC','--ink':'#5E1A35','--ink-soft':'#A0506A','--ink-faint':'#F4A6C1','--primary':'#DB2777','--primary-deep':'#BE185D','--primary-tint':'#FCE7F3','--accent':'#EC4899','--accent-tint':'#FDF2F8','--sidebar-from':'#9D174D','--sidebar-to':'#EC4899' },
    preview: 'linear-gradient(135deg, #EC4899, #F9A8D4)',
  },
  {
    id: 'yellow', name: 'Sunny Yellow', free: false,
    vars: { '--paper':'#FFFBEB','--paper-raised':'#FFFFFF','--card':'#FEF3C7','--ink':'#451A03','--ink-soft':'#92400E','--ink-faint':'#FCD34D','--primary':'#D97706','--primary-deep':'#B45309','--primary-tint':'#FEF3C7','--accent':'#F59E0B','--accent-tint':'#FFFDE7','--sidebar-from':'#78350F','--sidebar-to':'#F59E0B' },
    preview: 'linear-gradient(135deg, #F59E0B, #FDE68A)',
  },
  {
    id: 'red', name: 'Ruby Red', free: false,
    vars: { '--paper':'#FFF5F5','--paper-raised':'#FFFFFF','--card':'#FFE0E0','--ink':'#450A0A','--ink-soft':'#991B1B','--ink-faint':'#FCA5A5','--primary':'#DC2626','--primary-deep':'#B91C1C','--primary-tint':'#FEF2F2','--accent':'#EF4444','--accent-tint':'#FEE2E2','--sidebar-from':'#7F1D1D','--sidebar-to':'#EF4444' },
    preview: 'linear-gradient(135deg, #EF4444, #FCA5A5)',
  },
]

export function applyTheme(themeId) {
  const theme = THEMES.find(t => t.id === themeId) || THEMES[0]
  const root = document.documentElement
  Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(k, v))
}
