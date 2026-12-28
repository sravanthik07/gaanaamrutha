import { useState, type FormEvent } from 'react'
import { students } from '../data'
import { messages } from '../store'

const QUICK = ['Namaskaram. Class is at the usual time today.', 'Please upload your practice recording.', 'Your classes are due for renewal.']

export default function Messages({ id }: { id?: string }) {
  const student = students.find((s) => s.id === id) ?? students[0]
  const [text, setText] = useState('')
  const sent = messages[student.id] ?? []

  function send(e: FormEvent) {
    e.preventDefault()
    if (!text.trim()) return
    messages[student.id] = [...sent, text.trim()]
    setText('')
  }

  return (
    <>
      <h1>Messages</h1>
      <div className="split">
        <nav className="people" aria-label="Students">
          {students.map((s) => <a key={s.id} href={`#/messages/${s.id}`} aria-current={s.id === student.id ? 'true' : undefined}>{s.name}</a>)}
        </nav>
        <div>
          <div className="thread">
            {sent.length === 0 ? <p className="empty">No messages to {student.name} yet.</p> : sent.map((m, i) => <p key={i}>{m}</p>)}
          </div>
          <div className="chips">
            {QUICK.map((q) => <button key={q} type="button" onClick={() => setText(q)}>{q}</button>)}
          </div>
          <form className="form" onSubmit={send}>
            <label><span>Message</span><textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} /></label>
            <div className="actions">
              <button type="submit" className="primary">Add to thread</button>
              {text.trim() && <a href={`https://wa.me/?text=${encodeURIComponent(text.trim())}`} target="_blank" rel="noreferrer">Open in WhatsApp</a>}
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
