import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Explore } from './components/explore/explore'
import { Profile } from './components/profile/profile'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/explore" replace />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  )
}

export default App
