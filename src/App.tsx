import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Explore } from './components/explore/explore'
import { Profile } from './components/profile/profile'
import { Layout } from './components/layout/layout'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/explore" replace />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Layout>
  )
}

export default App
