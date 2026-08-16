const STORAGE_KEYS = {
  wrongBook: (board) => `nyc_vocab_wrong_${board}`,
  progress: (board) => `nyc_vocab_progress_${board}`,
  lastSession: 'nyc_vocab_last_session',
}

export function getWrongBook(board) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.wrongBook(board))
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

export function addToWrongBook(board, word) {
  const list = getWrongBook(board)
  if (!list.find(w => w.id === word.id)) {
    list.push({ ...word, addedAt: Date.now() })
    localStorage.setItem(STORAGE_KEYS.wrongBook(board), JSON.stringify(list))
  }
}

export function removeFromWrongBook(board, wordId) {
  const list = getWrongBook(board).filter(w => w.id !== wordId)
  localStorage.setItem(STORAGE_KEYS.wrongBook(board), JSON.stringify(list))
}

export function clearWrongBook(board) {
  localStorage.removeItem(STORAGE_KEYS.wrongBook(board))
}

export function getProgress(board) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.progress(board))
    return raw ? JSON.parse(raw) : { mastered: [], totalLearned: 0, currentIndex: 0 }
  } catch { return { mastered: [], totalLearned: 0, currentIndex: 0 } }
}

export function saveProgress(board, progress) {
  localStorage.setItem(STORAGE_KEYS.progress(board), JSON.stringify(progress))
}

export function getLastSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.lastSession)
    return raw ? JSON.parse(raw) : { board: 'cet4-core', mode: 'flashcard' }
  } catch { return { board: 'cet4-core', mode: 'flashcard' } }
}

export function saveLastSession(board, mode) {
  localStorage.setItem(STORAGE_KEYS.lastSession, JSON.stringify({ board, mode }))
}
