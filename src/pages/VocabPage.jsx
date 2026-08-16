import { AppProvider, useApp } from '../store/AppContext'
import TopNav from '../components/TopNav'
import BoardTabs from '../components/BoardTabs'
import ModeSwitch from '../components/ModeSwitch'
import BottomBar from '../components/BottomBar'
import FlashcardMode from '../components/FlashcardMode'
import QuizMode from '../components/QuizMode'
import RapidMode from '../components/RapidMode'
import WrongBookModal from '../components/WrongBookModal'

function VocabContent() {
  const { mode, wordsLoaded } = useApp()

  if (!wordsLoaded) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-indigo border-t-transparent" />
          <p className="mt-3 text-sm text-ink-soft">加载词汇数据...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="pb-28">
      <div className="animate-mode-fade-in" key={mode}>
        {mode === 'flashcard' && <FlashcardMode />}
        {mode === 'quiz' && <QuizMode />}
        {mode === 'rapid' && <RapidMode />}
      </div>
    </div>
  )
}

export default function VocabPage() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-paper">
        <TopNav />
        <BoardTabs />
        <ModeSwitch />
        <VocabContent />
        <BottomBar />
        <WrongBookModal />
      </div>
    </AppProvider>
  )
}
