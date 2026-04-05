import React, {useState} from 'react'
import api from '../utils/api'

export default function Login({onLogin, onSwitchToRegister}){
  const [username,setUsername]=useState('')
  const [password,setPassword]=useState('')
  const [error,setError]=useState(null)
  const submit = async e => {
    e.preventDefault()
    try{
      const r = await api.post('/api/auth/login',{username,password})
      onLogin(r.data.token)
    }catch(err){ setError(err?.response?.data || 'Login failed') }
  }
  return (
    <div className="auth">
      <form onSubmit={submit}>
        <h2>Login</h2>
        <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="username" />
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="password" />
        <button>Login</button>
        {error && <div className="error">{String(error)}</div>}
        <div className="switch-link">
          Don&apos;t have an account? <button type="button" onClick={onSwitchToRegister}>Register</button>
        </div>
      </form>
    </div>
  )
}
