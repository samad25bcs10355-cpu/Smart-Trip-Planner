import React, { useState, useEffect, useRef } from 'react'
import { claudeChat, claudeJSON } from '../api/claude.js'
import './Planner.css'

const INITIAL_MSG = { role: 'assistant', content: '👋 Namaste! I\'m your AI travel concierge. Ask me anything — best time to visit, hidden gems, visa tips, local food, or budget advice in ₹. Where shall we explore? 🌏' }
const QUICK = ['Plan 5 days in Bali for couples', 'Hidden gems in Kyoto', 'Budget tips for Goa trip', 'Best street food in Marrakech']

export default function Planner() {
  const [msgs, setMsgs]           = useState([INITIAL_MSG])
  const [chatLoading, setChatLoad] = useState(false)
  const [input, setInput]         = useState('')
  const [packDest, setPackDest]   = useState('Santorini, Greece')
  const [packDays, setPackDays]   = useState(7)
  const [packSeason, setSeason]   = useState('Summer')
  const [packLoading, setPackLoad] = useState(false)
  const [packList, setPackList]   = useState(null)
  const chatRef = useRef(null)

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight
  }, [msgs, chatLoading])

  async function sendChat(text) {
    const msg = text || input.trim()
    if (!msg || chatLoading) return
    setInput('')
    const next = [...msgs, { role: 'user', content: msg }]
    setMsgs(next)
    setChatLoad(true)
    try {
      const reply = await claudeChat(next.map(m => ({ role: m.role, content: m.content })))
      setMsgs(m => [...m, { role: 'assistant', content: reply }])
    } catch(e) {
      console.error('Chat error:', e)
      setMsgs(m => [...m, { role: 'assistant', content: `Sorry, something went wrong: ${e.message}. Please try again.` }])
    }
    setChatLoad(false)
  }

  async function genPacking() {
    setPackLoad(true); setPackList(null)
    try {
      const raw = await claudeJSON(
        'You must return ONLY a valid JSON object — no markdown, no explanation, no text before or after. The JSON object must have these exact keys: "clothing" (array of strings), "essentials" (array of strings), "documents" (array of strings), "tech" (array of strings), "tips" (a single string).',
        `Generate a packing list for ${packDays} days in ${packDest} during ${packSeason}. Return ONLY the JSON object.`
      )
      setPackList(JSON.parse(raw))
    } catch(e) {
      console.error('Packing error:', e)
    }
    setPackLoad(false)
  }

  return (
    <div className="page">
      <div className="page-title">AI Travel Planner</div>
      <div className="page-sub">Chat concierge + Smart packing list</div>
      <div className="grid2">

        {/* AI Chat */}
        <div className="card">
          <div className="planner-section-title">🤖 AI Concierge</div>
          <div className="quick-btns">
            {QUICK.map(q => (
              <button key={q} className="quick-btn" onClick={() => sendChat(q)}>{q}</button>
            ))}
          </div>
          <div className="chat-msgs" ref={chatRef}>
            {msgs.map((m, i) => m.role === 'user'
              ? <div key={i} className="msg-user"><div className="msg-user-bubble">{m.content}</div></div>
              : <div key={i} className="msg-ai">
                  <div className="msg-ai-icon">AI</div>
                  <div className="msg-ai-bubble">{m.content}</div>
                </div>
            )}
            {chatLoading && (
              <div className="msg-ai">
                <div className="msg-ai-icon">AI</div>
                <div className="msg-ai-bubble"><div className="dots"><span>•</span><span>•</span><span>•</span></div></div>
              </div>
            )}
          </div>
          <div className="chat-input-row">
            <input
              type="text"
              placeholder="Ask anything about travel…"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendChat()}
            />
            <button className="chat-send" onClick={() => sendChat()} disabled={chatLoading}>Send →</button>
          </div>
        </div>

        {/* Packing List */}
        <div className="card">
          <div className="planner-section-title">🧳 Smart Packing List</div>
          <div className="pack-inputs">
            <div>
              <label>Destination</label>
              <input value={packDest} onChange={e => setPackDest(e.target.value)} />
            </div>
            <div>
              <label>Days</label>
              <input type="number" value={packDays} min="1" max="30" onChange={e => setPackDays(e.target.value)} />
            </div>
            <div>
              <label>Season</label>
              <select value={packSeason} onChange={e => setSeason(e.target.value)}>
                {['Spring','Summer','Autumn','Winter'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <button className="btn-primary" onClick={genPacking} disabled={packLoading}>
            {packLoading ? 'Packing your bags…' : '🧳 Generate Packing List'}
          </button>
          {packLoading && <div className="loading">AI is packing your bags…</div>}
          {packList && (
            <>
              <div className="tip" style={{marginTop:'12px',marginBottom:'12px'}}>💡 {packList.tips}</div>
              <div className="packing-grid">
                {[['👔 Clothing', packList.clothing], ['📋 Essentials', packList.essentials], ['📄 Documents', packList.documents], ['💻 Tech', packList.tech]]
                  .filter(([, items]) => items?.length)
                  .map(([label, items]) => (
                    <div key={label} className="pack-section">
                      <h4>{label}</h4>
                      <ul>{items.map((x, i) => <li key={i}>{x}</li>)}</ul>
                    </div>
                  ))
                }
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  )
}
