import { Route, Routes } from 'react-router-dom'
import SiteLayout from './components/layout/SiteLayout.jsx'

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<main id="main-content" className="min-h-[40vh]" />} />
      </Route>
    </Routes>
  )
}

export default App
