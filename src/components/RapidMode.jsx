import { useState } from 'react'
import { useApp } from '../store/AppContext'
import { useKeyboard } from '../hooks/useKeyboard'
import ProgressBar from './ProgressBar'

export default function RapidMode() {
  const { currentWord, currentIndex, totalWords, addWrong, updateProgress, dispatch } = useApp()
  const [revealed, setRevealed] = useState(false)

  useKeyboard({
    ArrowLeft: () => handleDontKnow(),
    ArrowRight: () => handleKnow(),
    ' ': () => setRevealed(r => !r),
  })

  if (!currentWord) {
    return (
      <div className="mx-auto max-w-md px-4 pt-16 text-center">
        <p className="text-lg text-ink-soft">🎉 本板块已全部刷完！</p>
        <p className="mt-2 text-sm text-ink-soft">换个板块继续学习吧</p>
      </div>
    )
  }

  function handleKnow() {
    updateProgress({ currentIndex: currentIndex + 1 })
    dispatch({ type: 'NEXT_WORD' })
    setRevealed(false)
  }

  function handleDontKnow() {
    addWrong(currentWord)
    updateProgress({ currentIndex: currentIndex + 1 })
    dispatch({ type: 'NEXT_WORD' })
    setRevealed(false)
  }

  return (
    <div className="mx-auto max-w-md px-4 pt-6 animate-card-enter" key={currentWord.id}>
      {/* Progress */}
      <ProgressBar current={currentIndex + 1} total={totalWords} className="mb-5" />

      {/* Word card */}
      <div
        onClick={() => setRevealed(r => !r)}
        className="cursor-pointer rounded-lg border border-line bg-white p-8 text-center shadow-card transition-all hover:-translate-y-0.5 hover:shadow-pop sm:p-10"
      >
        <p className="text-4xl font-bold text-ink sm:text-5xl">{currentWord.word}</p>
        {revealed && (
          <div className="animate-answer-rise mt-4 border-t border-line pt-4">
            <p className="text-xl text-indigo sm:text-2xl">{currentWord.meaning}</p>
          </div>
        )}
        {!revealed && (
          <p className="mt-4 text-sm text-ink-soft animate-hint-pulse rounded-md px-3 py-1">
            点击显示释义
          </p>
        )}
      </div>

      {/* Action buttons */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={handleDontKnow}
          className="flex-1 rounded-md border border-wrong bg-white px-4 py-3 text-sm font-medium text-wrong transition-all hover:bg-wrong-bg active:scale-[0.97]"
        >
          不认识 ✗
        </button>
        <button
          onClick={handleKnow}
          className="flex-1 rounded-md border border-correct bg-white px-4 py-3 text-sm font-medium text-correct transition-all hover:bg-correct-bg active:scale-[0.97]"
        >
          认识 ✓
        </button>
      </div>

      {/* Hint */}
      <p className="mt-3 text-center text-[11px] text-ink-soft">
        按 ← → 方向键快速操作 · 按空格显示释义
      </p>
    </div>
  )
}
