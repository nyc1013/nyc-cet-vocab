import { createContext, useContext, useReducer, useCallback, useEffect } from 'react'
import { getWrongBook, addToWrongBook, removeFromWrongBook, clearWrongBook, getProgress, saveProgress, getLastSession, saveLastSession } from '../utils/storage'

// Dynamic imports for vocabulary data
const vocabData = {
  'cet4-core': () => import('../data/cet4-core.json'),
  'cet6-core': () => import('../data/cet6-core.json'),
  'cet4-full': () => import('../data/cet4-full.json'),
  'cet6-full': () => import('../data/cet6-full.json'),
}

const AppContext = createContext(null)

const initialState = {
  board: 'cet4-core',
  mode: 'flashcard',
  words: [],
  wordsLoaded: false,
  currentIndex: 0,
  wrongBook: [],
  progress: null,
  isFlipped: false,
  quizAnswered: false,
  quizCorrect: null,
  showWrongBook: false,
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_BOARD':
      return { ...state, board: action.payload, wordsLoaded: false, currentIndex: 0 }
    case 'SET_MODE':
      return { ...state, mode: action.payload }
    case 'SET_WORDS':
      return { ...state, words: action.payload, wordsLoaded: true }
    case 'SET_INDEX':
      return { ...state, currentIndex: action.payload, isFlipped: false, quizAnswered: false, quizCorrect: null }
    case 'NEXT_WORD':
      return { ...state, currentIndex: state.currentIndex + 1, isFlipped: false, quizAnswered: false, quizCorrect: null }
    case 'FLIP_CARD':
      return { ...state, isFlipped: !state.isFlipped }
    case 'UNFLIP_CARD':
      return { ...state, isFlipped: false }
    case 'SET_QUIZ_ANSWER':
      return { ...state, quizAnswered: true, quizCorrect: action.payload }
    case 'SET_WRONG_BOOK':
      return { ...state, wrongBook: action.payload }
    case 'ADD_WRONG':
      return { ...state, wrongBook: [...state.wrongBook, action.payload] }
    case 'REMOVE_WRONG':
      return { ...state, wrongBook: state.wrongBook.filter(w => w.id !== action.payload) }
    case 'CLEAR_WRONG':
      return { ...state, wrongBook: [] }
    case 'SET_PROGRESS':
      return { ...state, progress: action.payload }
    case 'TOGGLE_WRONG_BOOK':
      return { ...state, showWrongBook: !state.showWrongBook }
    case 'RESTORE_SESSION':
      return { ...state, ...action.payload }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  // Restore last session on mount
  useEffect(() => {
    const last = getLastSession()
    dispatch({ type: 'RESTORE_SESSION', payload: { board: last.board, mode: last.mode } })
  }, [])

  // Load data when board changes
  useEffect(() => {
    const board = state.board
    vocabData[board]().then(mod => {
      const words = mod.default || mod
      dispatch({ type: 'SET_WORDS', payload: words })
      const progress = getProgress(board)
      dispatch({ type: 'SET_PROGRESS', payload: progress })
      dispatch({ type: 'SET_INDEX', payload: progress.currentIndex || 0 })
    })
    const wrong = getWrongBook(board)
    dispatch({ type: 'SET_WRONG_BOOK', payload: wrong })
  }, [state.board])

  // Save session on board/mode change
  useEffect(() => {
    saveLastSession(state.board, state.mode)
  }, [state.board, state.mode])

  const addWrong = useCallback((word) => {
    addToWrongBook(state.board, word)
    dispatch({ type: 'ADD_WRONG', payload: { ...word, addedAt: Date.now() } })
  }, [state.board])

  const removeWrong = useCallback((wordId) => {
    removeFromWrongBook(state.board, wordId)
    dispatch({ type: 'REMOVE_WRONG', payload: wordId })
  }, [state.board])

  const clearWrong = useCallback(() => {
    clearWrongBook(state.board)
    dispatch({ type: 'CLEAR_WRONG' })
  }, [state.board])

  const updateProgress = useCallback((progressUpdate) => {
    const newProgress = { ...state.progress, ...progressUpdate }
    saveProgress(state.board, newProgress)
    dispatch({ type: 'SET_PROGRESS', payload: newProgress })
  }, [state.board, state.progress])

  const currentWord = state.words[state.currentIndex] || null
  const totalWords = state.words.length

  return (
    <AppContext.Provider value={{
      ...state,
      currentWord,
      totalWords,
      dispatch,
      addWrong,
      removeWrong,
      clearWrong,
      updateProgress,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
