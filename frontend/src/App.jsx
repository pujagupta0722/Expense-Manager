import React, {useState, useEffect} from 'react'
import Login from './components/Login'
import Registration from './components/Registration'
import Dashboard from './components/Dashboard'
import api from './utils/api'

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [page, setPage] = useState('login')

  useEffect(() => { if (token) localStorage.setItem('token', token); else localStorage.removeItem('token') }, [token])

  const handleRegister = async (username, password) => {
    const r = await api.post('/api/auth/login',{username,password})
    setToken(r.data.token)
  }

  if (!token) {
    return page === 'register'
      ? <Registration onRegister={handleRegister} onCancel={() => setPage('login')} />
      : <Login onLogin={setToken} onSwitchToRegister={() => setPage('register')} />
  }

  return <Dashboard token={token} onLogout={() => setToken(null)} />
}
