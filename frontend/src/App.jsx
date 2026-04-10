import { Routes, Route } from 'react-router-dom'
import Home from './home/page'
import ArticlePage from './article/[slug]/page'

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/article/:slug" element={<ArticlePage />} />
      </Routes>
    </div>
  )
}

export default App
