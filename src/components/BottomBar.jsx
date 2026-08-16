import { useApp } from '../store/AppContext'
import ProgressBar from './ProgressBar'

export default function BottomBar() {
  const { currentIndex, totalWords, mode, board } = useApp()

  const boardNames = {
    'cet4-core': '四级核心高频词',
    'cet6-core': '六级核心高频词',
    'cet4-full': '四级全部词汇',
    'cet6-full': '六级全部词汇',
  }

  return (
    <div className="fixed bottom-0 inset-x-0 z-30 border-t border-line bg-paper/95 backdrop-blur-sm pb-safe">
      <div className="mx-auto max-w-2xl px-4 py-2.5">
        <div className="flex items-center justify-between gap-3 text-xs text-ink-soft">
          <span className="truncate">{boardNames[board]}</span>
          <span className="shrink-0">{mode === 'flashcard' ? '闪卡' : mode === 'quiz' ? '测验' : '刷词'}</span>
        </div>
        <ProgressBar current={currentIndex + 1} total={totalWords} className="mt-1.5" />
      </div>
    </div>
  )
}
