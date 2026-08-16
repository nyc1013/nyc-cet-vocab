import { Link } from 'react-router-dom'
import { useApp } from '../store/AppContext'

export default function TopNav() {
  const { wrongBook, dispatch } = useApp()

  return (
    <nav className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-sm font-medium text-ink-soft transition-colors hover:text-indigo">
          ← 返回
        </Link>
        <Link to="/" className="font-serif text-lg font-bold text-indigo">
          NYC乐园
        </Link>
        <button
          onClick={() => dispatch({ type: 'TOGGLE_WRONG_BOOK' })}
          className="relative inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium text-ink-soft transition-colors hover:bg-paper-sink hover:text-indigo"
        >
          错题本
          {wrongBook.length > 0 && (
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-wrong px-1 text-[11px] font-bold text-white">
              {wrongBook.length}
            </span>
          )}
        </button>
      </div>
    </nav>
  )
}
