import { useApp } from '../store/AppContext'

export default function WrongBookModal() {
  const { wrongBook, showWrongBook, dispatch, removeWrong, clearWrong } = useApp()

  if (!showWrongBook) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" onClick={() => dispatch({ type: 'TOGGLE_WRONG_BOOK' })}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink/30 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative z-10 w-full max-w-lg rounded-t-3xl bg-white shadow-pop sm:rounded-lg sm:m-4"
        onClick={e => e.stopPropagation()}
        style={{ maxHeight: '80vh' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-serif text-lg font-bold text-ink">
            错题本
            <span className="ml-2 text-sm font-normal text-ink-soft">({wrongBook.length} 词)</span>
          </h2>
          <div className="flex gap-2">
            {wrongBook.length > 0 && (
              <button
                onClick={() => { if (confirm('确定清空错题本？')) clearWrong() }}
                className="rounded-md px-3 py-1.5 text-xs font-medium text-wrong transition-colors hover:bg-wrong-bg"
              >
                清空
              </button>
            )}
            <button
              onClick={() => dispatch({ type: 'TOGGLE_WRONG_BOOK' })}
              className="rounded-md px-2 py-1 text-lg text-ink-soft transition-colors hover:text-ink"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-4" style={{ maxHeight: 'calc(80vh - 65px)' }}>
          {wrongBook.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-3xl">🎉</p>
              <p className="mt-2 text-sm text-ink-soft">错题本为空，继续保持！</p>
            </div>
          ) : (
            <div className="space-y-2">
              {wrongBook.map(w => (
                <div
                  key={w.id}
                  className="flex items-center justify-between rounded-md border border-line bg-white p-3 transition-colors hover:bg-paper-sink"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ink">{w.word}</p>
                    <p className="mt-0.5 truncate text-sm text-ink-soft">{w.meaning}</p>
                  </div>
                  <button
                    onClick={() => removeWrong(w.id)}
                    className="ml-3 shrink-0 rounded-md px-2 py-1 text-xs text-ink-soft transition-colors hover:text-wrong"
                  >
                    移除
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-line px-5 py-3 text-center">
          <button
            onClick={() => dispatch({ type: 'TOGGLE_WRONG_BOOK' })}
            className="w-full rounded-md bg-indigo px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-hover"
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  )
}
