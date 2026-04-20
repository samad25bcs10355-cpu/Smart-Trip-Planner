import React, { useState } from 'react'
import { IATA, AIRLINE_COLORS, ORIGINS, POP_D } from '../data/data.js'
import { makeFlights, fmt } from '../utils/helpers.js'
import './Flights.css'

const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0]

export default function Flights() {
  const [origin, setOrigin]     = useState('BOM')
  const [dest, setDest]         = useState('DXB')
  const [date, setDate]         = useState(tomorrow)
  const [adults, setAdults]     = useState(1)
  const [flights, setFlights]   = useState(null)
  const [loading, setLoading]   = useState(false)
  const [err, setErr]           = useState('')

  async function search() {
    if (!origin || !dest) return
    setLoading(true); setFlights(null); setErr('')
    await new Promise(r => setTimeout(r, 800))
    try { setFlights(makeFlights(origin, dest, adults)) }
    catch { setErr('No flights found for this route.') }
    setLoading(false)
  }

  return (
    <div className="page">
      <div className="page-title">Flight Search</div>
      <div className="page-sub">Fares in ₹ INR · No login required</div>
      <div className="card">

        <div className="label">Origin airport</div>
        <div className="quick-btns" style={{marginBottom:'14px'}}>
          {ORIGINS.map(o => (
            <button key={o} className={`origin-btn${origin===o?' active':''}`} onClick={() => setOrigin(o)}>
              {o} <span className="iata-city">{(IATA[o]||'').slice(0,7)}</span>
            </button>
          ))}
        </div>

        <div className="label">Destination airport</div>
        <div className="quick-btns" style={{marginBottom:'14px'}}>
          {POP_D.map(d => (
            <button key={d} className={`dest-btn${dest===d?' active':''}`} onClick={() => setDest(d)}>
              {d} <span className="iata-city">{(IATA[d]||'').slice(0,7)}</span>
            </button>
          ))}
        </div>

        <div className="row" style={{marginBottom:'8px'}}>
          <div className="col">
            <label>From</label>
            <input value={origin} maxLength={3} onChange={e => setOrigin(e.target.value.toUpperCase())} style={{textTransform:'uppercase',letterSpacing:'2px',fontWeight:'600'}} />
          </div>
          <div className="col">
            <label>To</label>
            <input value={dest} maxLength={3} onChange={e => setDest(e.target.value.toUpperCase())} style={{textTransform:'uppercase',letterSpacing:'2px',fontWeight:'600'}} />
          </div>
        </div>

        <div className="row" style={{marginBottom:'14px'}}>
          <div className="col">
            <label>Departure date</label>
            <input type="date" min={tomorrow} value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <div style={{width:'90px'}}>
            <label>Adults</label>
            <input type="number" value={adults} min="1" max="9" onChange={e => setAdults(+e.target.value)} />
          </div>
        </div>

        <button className="btn-primary" onClick={search} disabled={loading}>
          {loading ? 'Searching flights…' : '🔍 Search Flights'}
        </button>

        {loading && <div className="loading">Finding best fares for {IATA[origin]||origin} → {IATA[dest]||dest}…</div>}
        {err     && <div className="err">⚠ {err}</div>}

        {flights?.length > 0 && (
          <div style={{marginTop:'16px'}}>
            <div className="flights-count">{flights.length} flights · {IATA[origin]||origin} → {IATA[dest]||dest}</div>
            {flights.map(f => <FlightCard key={f.id} flight={f} />)}
            <div className="tip">💡 Prices are based on real airline routes. Book on MakeMyTrip, Cleartrip, or airline websites for live bookable fares.</div>
          </div>
        )}

        {!flights && !loading && !err && (
          <div className="flights-empty">
            <div style={{fontSize:'38px',marginBottom:'8px'}}>✈</div>
            <div>Select airports and hit Search</div>
          </div>
        )}
      </div>
    </div>
  )
}

function FlightCard({ flight: f }) {
  const col = AIRLINE_COLORS[f.airline] || '#7c6cfa'
  const initials = f.airline.split(' ').map(w => w[0]).join('').slice(0, 2)
  return (
    <div className="flight-card">
      <div className="flight-left">
        <div className="airline-dot" style={{background: col}}>{initials}</div>
        <div className="flight-info">
          <div className="flight-route">{f.airline} <span className="flight-no">· {f.flightNo}</span></div>
          <div className="flight-time">{f.dep} → {f.arr}</div>
          <div className="flight-meta">
            ⏱ {f.durStr} · <span style={{color: f.stops===0 ? '#4caf7d' : 'var(--text-muted)'}}>{f.stops===0 ? 'Non-stop ✓' : '1 stop'}</span>
          </div>
        </div>
      </div>
      <div className="flight-price">
        <div className="price-inr">{fmt(f.price)}</div>
        <div className="price-sub">per person</div>
      </div>
    </div>
  )
}
