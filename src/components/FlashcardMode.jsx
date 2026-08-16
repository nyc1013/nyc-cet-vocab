import { useApp } from '../store/AppContext'
import { useKeyboard } from '../hooks/useKeyboard'
import ProgressBar from './ProgressBar'

export default function FlashcardMode() {
  const { currentWord, currentIndex, totalWords, isFlipped, dispatch, addWrong, updateProgress } = useApp()

  useKeyboard({
    ArrowLeft: () => handleDontKnow(),
    ArrowRight: () => handleKnow(),
    ' ': () => dispatch({ type: 'FLIP_CARD' }),
  })

  if (!currentWord) {
    return (
      <div className="mx-auto max-w-md px-4 pt-16 text-center">
        <p className="text-lg text-ink-soft">🎉 本板块已全部学完！</p>
        <p className="mt-2 text-sm text-ink-soft">换个板块继续学习吧</p>
      </div>
    )
  }

  function handleKnow() {
    updateProgress({ currentIndex: currentIndex + 1 })
    dispatch({ type: 'NEXT_WORD' })
  }

  function handleDontKnow() {
    addWrong(currentWord)
    updateProgress({ currentIndex: currentIndex + 1 })
    dispatch({ type: 'NEXT_WORD' })
  }

  return (
    <div className="mx-auto max-w-md px-4 pt-6 animate-card-enter" key={currentWord.id}>
      {/* Progress */}
      <ProgressBar current={currentIndex + 1} total={totalWords} className="mb-5" />

      {/* Flashcard */}
      <div className="flashcard-perspective cursor-pointer" onClick={() => dispatch({ type: 'FLIP_CARD' })}>
        <div className={`flashcard-inner ${isFlipped ? 'flipped' : ''}`} style={{ minHeight: '280px' }}>
          {/* Front: English word */}
          <div className="flashcard-face flex flex-col items-center justify-center rounded-lg border border-line bg-white p-8 shadow-card">
            <p className="text-center text-3xl font-bold text-ink sm:text-4xl">{currentWord.word}</p>
            <p className="mt-4 rounded-md px-3 py-1 text-sm text-ink-soft animate-hint-pulse">
              点击翻转查看释义
            </p>
          </div>

          {/* Back: Chinese meaning */}
          <div className="flashcard-face flashcard-face-back flex flex-col items-center justify-center rounded-lg border border-line bg-white p-8 shadow-card">
            <p className="text-center text-2xl font-bold text-indigo sm:text-3xl">{currentWord.meaning}</p>
            <p className="mt-4 text-xs text-ink-soft">{currentWord.word}</p>
          </div>
        </div>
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

      {/* Keyboard hint */}
      <p className="mt-3 text-center text-[11px] text-ink-soft">
        按 ← → 方向键快速操作 · 按空格翻转卡片
      </p>
    </div>
  )
}
