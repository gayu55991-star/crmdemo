import { Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from './components/layout/DashboardLayout'
import LogInteraction from './pages/LogInteraction'

function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<Navigate to="/log-interaction" replace />} />
        <Route path="log-interaction" element={<LogInteraction />} />
      </Route>
    </Routes>
  )
}

export default App
