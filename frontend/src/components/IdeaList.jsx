import React, { useState } from 'react'
import { api } from '../api'

export default function IdeaList({ user, ideas, refresh }) {
  const [err, setErr] = useState('')

  async function del(id){
    setErr('')
    try { await api(`/ideas/${id}`, { method:'DELETE' }); refresh() }
    catch (e) { setErr(e.message) }
  }
  async function updateStatus(id, status){
    setErr('')
    try { await api(`/ideas/${id}`, { method:'PUT', body: { status } }); refresh() }
    catch (e) { setErr(e.message) }
  }
  async function addComment(id){
    const text = prompt('Enter your review comment:')
    if (!text) return
    try { await api(`/ideas/${id}/comments`, { method:'POST', body: { text } }); refresh() }
    catch (e) { setErr(e.message) }
  }

  return (
    <>
      {err && <p className="error">{err}</p>}
      {ideas.map(idea => (
        <div key={idea.id} className="idea">
          <div className="row between center">
            <strong>{idea.title}</strong>
            <span className="status">{idea.status}</span>
          </div>
          <p style={{margin:'6px 0 8px'}}>{idea.description}</p>
          <small className="muted">by {idea.authorName}</small>
          <div style={{marginTop:10}}>
            {user.role === 'teacher' && (
              <>
                <button className="btn" onClick={()=>updateStatus(idea.id,'Approved')}>Approve</button>
                <button className="btn ghost" onClick={()=>updateStatus(idea.id,'Rejected')}>Reject</button>
                <button className="btn ghost" onClick={()=>addComment(idea.id)}>Add comment</button>
              </>
            )}
            {user.role === 'student' && user.id === idea.authorId && (
              <button className="btn danger" onClick={()=>del(idea.id)}>Delete</button>
            )}
          </div>
          <div style={{marginTop:10}}>
            <b>Comments</b>
            {!idea.comments?.length && <p className="muted" style={{margin:0}}>No comments yet.</p>}
            {idea.comments?.map(c => (
              <div key={c.id} className="comment">
                <small className="muted"><b>{c.authorName}</b> — {new Date(c.createdAt).toLocaleString()}</small>
                <div>{c.text}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  )
}
