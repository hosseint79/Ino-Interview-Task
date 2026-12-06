import './App.css'
import { Navigate, Route, Routes, useLocation, matchPath } from 'react-router-dom'
import { Explore } from './components/explore/explore'
import { Profile } from './components/profile/profile'
import { Layout } from './components/layout/layout'
import { ContentModal } from './components/content-detail/content-modal/content-modal'

function App() {
  const location = useLocation()
  const backgroundLocation = location.state?.backgroundLocation
  const isContent = Boolean(matchPath('/content/:contentId', location.pathname))
  return (
    <Layout>
      <Routes location={backgroundLocation || (isContent ? '/explore' : location)}>
        <Route path="/" element={<Navigate to="/explore" replace />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      {isContent && <Routes><Route path="/content/:contentId" element={<ContentModal />} /></Routes>}
    </Layout>
  )
}

export default App
