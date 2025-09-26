import React, { useState } from 'react'
import { api } from '../api'

export default function LoginForm({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false)
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'student' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setError(''); setBusy(true)
    try {
      const payload = isRegister
        ? await api('/auth/register', { method:'POST', body: form })
        : await api('/auth/login', { method:'POST', body: { email: form.email, password: form.password } })
      onLogin(payload)
    } catch (e) { setError(e.message) }
    finally { setBusy(false) }
  }

  return (
    <form onSubmit={submit} className="stack">
      {isRegister && (
        <div style={{marginBottom:10}}>
          <label>Name</label>
          <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
        </div>
      )}
      <div style={{marginBottom:10}}>
        <label>Email</label>
        <input type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
      </div>
      <div style={{marginBottom:10}}>
        <label>Password</label>
        <input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
      </div>
      {isRegister && (
        <div style={{marginBottom:14}}>
          <label>Role</label>
          <select value={form.role} onChange={e=>setForm({...form, role:e.target.value})}>
            <option value="student">student</option>
            <option value="teacher">teacher</option>
          </select>
        </div>
      )}
      {error && <p className="error">{error}</p>}
      <div className="row">
        <button className="btn" type="submit" disabled={busy}>
          {isRegister ? 'Create account' : 'Login'}
        </button>
        <button
          type="button"
          className="btn ghost"
          onClick={()=>setIsRegister(!isRegister)}
        >
          {isRegister ? 'Have an account? Login' : 'New user? Register'}
        </button>
      </div>
    </form>
  )
}
