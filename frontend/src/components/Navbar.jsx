import React from 'react'

export default function Navbar({ user, onLogout }) {
  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="brand">InnovaHub</div>
        <div className="row center">
          {user && <span className="muted">{user.name} · {user.role}</span>}
          {user && (
            <button className="btn ghost" onClick={onLogout} style={{marginLeft:10}}>
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
