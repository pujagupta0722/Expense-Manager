import React, {useState} from 'react'
import api from '../utils/api'

export default function Registration({onRegister, onCancel}){
  const [username,setUsername]=useState('')
  const [password,setPassword]=useState('')
  const [error,setError]=useState(null)

  const submit = async e => {
    e.preventDefault()
    try{
      await api.post('/api/auth/register',{username,password})
      onRegister(username,password)
    }catch(err){
      setError(err?.response?.data || 'Registration failed')
    }
  }

  return (
    <div className="auth">
      <form onSubmit={submit}>
        <h2>Register</h2>
        <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="username" />
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="password" />
        <button>Create account</button>
        {error && <div className="error">{String(error)}</div>}
        <div className="switch-link">
          Already have an account? <button type="button" onClick={onCancel}>Login</button>
        </div>
      </form>
    </div>
  )
}
