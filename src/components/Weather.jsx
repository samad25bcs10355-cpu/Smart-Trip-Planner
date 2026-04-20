import React, { useState } from 'react'
import { getWeather } from '../api/claude.js'
import './Weather.css'

const QUICK = ['Dubai', 'Bali', 'Kyoto', 'Santorini', 'Goa', 'Marrakech', 'Tokyo', 'London']

export default function Weather() {
  const [city, setCity]       = useState('')
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(false)
  const [err, setErr]         = useState('')

  async function fetch_(c) {
    const q = c || city.trim()
    if (!q) return
    setCity(q)
    setLoading(true); setData(null); setErr('')
    try {
      const result = await getWeather(q)
      setData(result)
    } catch(e) {
      console.error('Weather error:', e)
      setErr(`Couldn't fetch weather for "${q}". ${e.message || 'Please try again.'}`)
    }
    setLoading(false)
  }

  const w = data
  const tip = w
    ? w.cur.temp > 30
      ? 'It\'s hot! Carry sunscreen, stay hydrated and plan outdoor activities in the early morning.'
      : w.cur.temp < 12
      ? 'Pack warm layers! Indoor attractions and hot local food are a great plan.'
      : 'Pleasant weather — great for walking tours, markets and outdoor dining!'
    : null

  return (
    <div className="page" style={{ maxWidth: '540px' }}>
      <div className="page-title">Live Weather</div>
      <div className="page-sub">AI-powered · 3-day forecast</div>
      <div className="card">

        <div className="quick-btns" style={{ marginBottom: '12px' }}>
          {QUICK.map(q => (
            <button key={q} className="quick-btn" onClick={() => fetch_(q)}>{q}</button>
          ))}
        </div>

        <div className="weather-search-row">
          <input
            type="text"
            placeholder="Enter any city…"
            value={city}
            onChange={e => setCity(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && fetch_()}
          />
          <button className="weather-search-btn" onClick={() => fetch_()} disabled={loading}>
            {loading ? '…' : 'Check →'}
          </button>
        </div>

        {loading && <div className="loading">Fetching weather…</div>}
        {err     && <div className="err">⚠ {err}</div>}

        {w && (
          <>
            <div className="weather-main">
              <div className="weather-emoji">{w.cur.emoji}</div>
              <div className="weather-temp">{w.cur.temp}°C</div>
              <div className="weather-cond">{w.cur.cond}</div>
              <div className="weather-meta">
                Feels like {w.cur.feels}°C · 💧{w.cur.hum}% · 💨{w.cur.wind} km/h
              </div>
              <div className="weather-city">📍 {w.city}{w.country ? `, ${w.country}` : ''}</div>
            </div>

            <div className="forecast">
              {w.forecast.map((f, i) => (
                <div key={i} className="fc-day">
                  <div className="fc-d">{f.day}</div>
                  <div className="fc-e">{f.emoji}</div>
                  <div className="fc-h">{f.hi}°</div>
                  <div className="fc-l">{f.lo}°</div>
                </div>
              ))}
            </div>

            <div className="tip">🧳 {tip}</div>
          </>
        )}

        {!w && !loading && !err && (
          <div className="weather-empty">
            <div style={{ fontSize: '42px', marginBottom: '10px' }}>🌍</div>
            <div>Pick a city or type any destination</div>
          </div>
        )}
      </div>
    </div>
  )
}
