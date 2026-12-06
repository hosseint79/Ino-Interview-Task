import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Explore } from './components/explore/explore'
import { Profile } from './components/profile/profile'
import { Layout } from './components/layout/layout'
import { ContentDetail } from './components/content-detail/content-detail'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/explore" replace />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/content/:contentId" element={<ContentDetail />} />
      </Routes>
    </Layout>
  )
}

export default App
