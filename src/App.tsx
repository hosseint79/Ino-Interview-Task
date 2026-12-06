import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Explore } from './components/explore/explore'
import { Profile } from './components/profile/profile'
import { Layout } from './components/layout/layout'
import { ContentModalProvider } from './components/content-detail/content-modal/content-modal-context'

function App() {
  return (
    <ContentModalProvider>
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/explore" replace />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Layout>
    </ContentModalProvider>
  )
}

export default App
