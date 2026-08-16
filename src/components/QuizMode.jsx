import { useState, useMemo, useEffect } from 'react'
import { useApp } from '../store/AppContext'
import ProgressBar from './ProgressBar'

function shuffleArray(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function QuizMode() {
  const { currentWord, currentIndex, totalWords, words, addWrong, updateProgress, dispatch } = useApp()
  const [selectedIdx, setSelectedIdx] = useState(null)
  const [answered, setAnswered] = useState(false)

  // Generate 4 options (1 correct + 3 random distractors)
  const options = useMemo(() => {
    if (!currentWord) return []
    const others = words.filter(w => w.id !== currentWord.id)
    const shuffled = shuffleArray(others)
    const distractors = shuffled.slice(0, 3).map(w => w.meaning)
    const allOptions = shuffleArray([
      { text: currentWord.meaning, correct: true },
      ...distractors.map(text => ({ text, correct: false }))
    ])
    return allOptions
  }, [currentWord, words])

  // Auto-advance 1.2s after answer
  useEffect(() => {
    if (answered) {
      const timer = setTimeout(() => {
        setSelectedIdx(null)
        setAnswered(false)
        const nextIndex = currentIndex + 1
        updateProgress({ currentIndex: nextIndex })
        dispatch({ type: 'SET_INDEX', payload: nextIndex })
      }, 1200)
      return () => clearTimeout(timer)
    }
  }, [answered, currentIndex, updateProgress, dispatch])

  if (!currentWord) {
    return (
      <div className="mx-auto max-w-md px-4 pt-16 text-center">
        <p className="text-lg text-ink-soft">🎉 本板块已全部学完！</p>
        <p className="mt-2 text-sm text-ink-soft">换个板块继续学习吧</p>
      </div>
    )
  }

  function handleSelect(idx) {
    if (answered) return
    setSelectedIdx(idx)
    setAnswered(true)
    if (!options[idx].correct) {
      addWrong(currentWord)
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 pt-6 animate-card-enter" key={currentWord.id}>
      {/* Progress */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <ProgressBar current={currentIndex + 1} total={totalWords} className="flex-1" />
        <span className="text-xs font-medium text-ink-soft">
          第 {currentIndex + 1} 题
        </span>
      </div>

      {/* Word card */}
      <div className="rounded-lg border border-line bg-white p-8 text-center shadow-card">
        <p className="text-3xl font-bold text-ink sm:text-4xl">{currentWord.word}</p>
      </div>

      {/* 4 options */}
      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {options.map((opt, idx) => {
          let btnClass = 'border-line bg-white text-ink hover:border-indigo hover:bg-paper-sink'
          if (answered) {
            if (opt.correct) {
              btnClass = 'border-correct bg-correct-bg text-correct ring-2 ring-correct/30'
            } else if (idx === selectedIdx && !opt.correct) {
              btnClass = 'border-wrong bg-wrong-bg text-wrong ring-2 ring-wrong/30'
            } else {
              btnClass = 'border-line bg-white text-ink/40'
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={answered}
              className={`rounded-md border px-4 py-3 text-left text-sm leading-6 transition-all active:scale-[0.97] disabled:cursor-default ${btnClass}`}
            >
              <span className="font-medium text-ink-soft mr-2">{String.fromCharCode(65 + idx)}.</span>
              {opt.text}
              {answered && opt.correct && <span className="ml-2 text-correct">✓</span>}
              {answered && idx === selectedIdx && !opt.correct && <span className="ml-2 text-wrong">✗</span>}
            </button>
          )
        })}
      </div>

      {/* Hint */}
      <p className="mt-4 text-center text-[11px] text-ink-soft">
        点击选项作答 · 1.2秒后自动跳转下一题
      </p>
    </div>
  )
}
