import { useApp } from '../store/AppContext'

const BOARDS = [
  { key: 'cet4-core', label: '四级核心', sub: '高频词' },
  { key: 'cet6-core', label: '六级核心', sub: '高频词' },
  { key: 'cet4-full', label: '四级全部', sub: '完整词表' },
  { key: 'cet6-full', label: '六级全部', sub: '完整词表' },
]

export default function BoardTabs() {
  const { board, dispatch } = useApp()

  return (
    <div className="mx-auto max-w-2xl px-4 pt-4">
      <div className="flex gap-1 overflow-x-auto rounded-md bg-paper-sink p-1 scrollbar-none">
        {BOARDS.map(b => (
          <button
            key={b.key}
            onClick={() => dispatch({ type: 'SET_BOARD', payload: b.key })}
            className={`flex-shrink-0 rounded-sm px-3 py-2 text-left text-sm leading-tight transition-colors sm:flex-1 sm:text-center ${
              board === b.key
                ? 'bg-white text-indigo shadow-sm font-medium'
                : 'text-ink-soft hover:text-ink'
            }`}
          >
            <div className="text-[13px] font-medium">{b.label}</div>
            <div className="text-[10px] opacity-60">{b.sub}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
