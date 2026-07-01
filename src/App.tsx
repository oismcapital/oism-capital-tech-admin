import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Withdrawals from './pages/Withdrawals'
import { AuthProvider, useAuth } from './contexts/AuthContext'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isAdmin } = useAuth()
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />
  }
  
  if (!isAdmin) {
    return <div>Acesso negado. Você não tem permissão de administrador.</div>
  }
  
  return <>{children}</>
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/withdrawals" element={
            <ProtectedRoute>
              <Withdrawals />
            </ProtectedRoute>
          } />
          <Route path="/" element={<Navigate to="/withdrawals" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
