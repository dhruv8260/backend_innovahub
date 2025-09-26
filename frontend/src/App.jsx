import React, { useEffect, useState } from 'react'
import { api, setToken } from './api'
import LoginForm from './components/LoginForm'
import IdeaForm from './components/IdeaForm'
import IdeaList from './components/IdeaList'
import Navbar from './components/Navbar'
import './index.css'

export default function App() {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user')
    return raw ? JSON.parse(raw) : null
  })
  const [ideas, setIdeas] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function loadIdeas() {
    if (!user) return
    setLoading(true)
    setError('')
    try {
      const data = await api('/ideas')
      setIdeas(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadIdeas() }, [user])

  function onLogin({ token, user }) {
    setToken(token)
    setUser(user)
    localStorage.setItem('user', JSON.stringify(user))
  }
  function onLogout() {
    setToken('')
    localStorage.removeItem('user')
    setUser(null)
    setIdeas([])
  }

  return (
    <div className="page">
      <Navbar user={user} onLogout={onLogout} />
      <main className="container">
        {!user ? (
          <section className="card">
            <h2>Welcome</h2>
            <p className="muted">Login or create an account to start posting ideas.</p>
            <LoginForm onLogin={onLogin} />
          </section>
        ) : (
          <>
            {user.role === 'student' && (
              <section className="card">
                <h2 className="section-title">Post a new idea</h2>
                <IdeaForm onPosted={loadIdeas} />
              </section>
            )}

            <section className="card">
              <div className="row between center">
                <h2 className="section-title">All ideas</h2>
                {loading && <span className="pill">Loading…</span>}
              </div>
              {error && <p className="error">{error}</p>}
              {!loading && ideas.length === 0 && (
                <p className="muted">No ideas yet.</p>
              )}
              <IdeaList user={user} ideas={ideas} refresh={loadIdeas} />
            </section>
          </>
        )}
      </main>
      <footer className="footer">
        <span className="muted">InnovaHub</span>
      </footer>
    </div>
  )
}
