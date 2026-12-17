import './App.css'
import { Container } from 'react-bootstrap'
import { Route, Routes } from 'react-router'
import MyNavbar from './components/common/MyNavbar'
import Home from './components/Home'
import NewsDetail from './components/NewsDetail'
import NotFound from './components/NotFound'
import SavedPage from './components/SavedPage'

const App = () => (
  <>
    <MyNavbar />
    <Container as="main" className="py-4">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news/:newsId" element={<NewsDetail />} />
        <Route path="/saved" element={<SavedPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Container>
  </>
)

export default App