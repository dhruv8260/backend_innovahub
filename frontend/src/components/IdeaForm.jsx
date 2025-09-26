import React, { useState } from 'react'
import { api } from '../api'

export default function IdeaForm({ onPosted }) {
  const [form, setForm] = useState({ title:'', description:'' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e){
    e.preventDefault()
    setError(''); setBusy(true)
    try{
      await api('/ideas', { method:'POST', body: form })
      setForm({ title:'', description:'' })
      onPosted && onPosted()
    }catch(e){ setError(e.message) }
    finally{ setBusy(false) }
  }

  return (
    <form onSubmit={submit}>
      <div style={{marginBottom:10}}>
        <label>Title</label>
        <input value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required />
      </div>
      <div style={{marginBottom:12}}>
        <label>Description</label>
        <textarea rows="4" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} required />
      </div>
      {error && <p className="error">{error}</p>}
      <button className="btn" type="submit" disabled={busy}>Submit</button>
    </form>
  )
}

