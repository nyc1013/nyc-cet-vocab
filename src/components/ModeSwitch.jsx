import { useApp } from '../store/AppContext'

const MODES = [
  { key: 'flashcard', icon: '📇', label: '闪卡' },
  { key: 'quiz', icon: '📝', label: '测验' },
  { key: 'rapid', icon: '⚡', label: '刷词' },
]

export default function ModeSwitch() {
  const { mode, dispatch } = useApp()

  return (
    <div className="mx-auto max-w-2xl px-4 pt-3">
      <div className="flex gap-2">
        {MODES.map(m => (
          <button
            key={m.key}
            onClick={() => dispatch({ type: 'SET_MODE', payload: m.key })}
            className={`flex items-center gap-1.5 rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
              mode === m.key
                ? 'border-indigo bg-indigo text-white'
                : 'border-line bg-white text-ink-soft hover:border-indigo hover:text-indigo'
            }`}
          >
            <span className="text-base">{m.icon}</span>
            <span className="hidden sm:inline">{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
