import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import VocabPage from './pages/VocabPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/app" element={<VocabPage />} />
    </Routes>
  )
}
