import React, { useState } from 'react'
import { fmt } from '../utils/helpers.js'
import './Budget.css'

const CATS = [
  { n:'Flights',    e:'✈', p:38, c:'#7c6cfa' },
  { n:'Hotels',     e:'🏨', p:28, c:'#f06292' },
  { n:'Food',       e:'🍽', p:16, c:'#4caf7d' },
  { n:'Activities', e:'🎭', p:11, c:'#ffb347' },
  { n:'Shopping',   e:'🛍', p:7,  c:'#feca57' },
]

export default function Budget() {
  const [budgetINR, setBudget]     = useState(250000)
  const [travelers, setTravelers]  = useState(2)
  const [days, setDays]            = useState(7)

  const ppd  = Math.round(budgetINR / travelers / days)
  const tier = ppd < 3000 ? 'Budget 🎒' : ppd < 7000 ? 'Mid-Range 🏨' : 'Luxury 🌟'

  return (
    <div className="page" style={{maxWidth:'700px'}}>
      <div className="page-title">Budget Planner</div>
      <div className="page-sub">Smart allocation in ₹ INR</div>
      <div className="card">

        <div className="budget-inputs">
          <div>
            <label>Total budget (₹)</label>
            <input type="number" value={budgetINR} min="10000" max="5000000" step="5000" onChange={e => setBudget(+e.target.value||250000)} />
          </div>
          <div>
            <label>Travelers</label>
            <input type="number" value={travelers} min="1" max="30" onChange={e => setTravelers(+e.target.value||1)} />
          </div>
          <div>
            <label>Days</label>
            <input type="number" value={days} min="1" max="90" onChange={e => setDays(+e.target.value||1)} />
          </div>
        </div>

        <div className="stat-grid">
          <div className="stat-card"><div className="stat-label">Total budget</div><div className="stat-val" style={{color:'var(--violet)'}}>{fmt(budgetINR)}</div></div>
          <div className="stat-card"><div className="stat-label">Per person</div><div className="stat-val" style={{color:'var(--teal)'}}>{fmt(budgetINR/travelers)}</div></div>
          <div className="stat-card"><div className="stat-label">Per day/person</div><div className="stat-val" style={{color:'var(--amber)'}}>{fmt(ppd)}</div></div>
        </div>

        <div className="alloc-title">Recommended allocation</div>
        {CATS.map(cat => {
          const amt = Math.round(budgetINR * cat.p / 100)
          return (
            <div key={cat.n} className="budget-bar-wrap">
              <div className="budget-bar-label">
                <span>{cat.e} {cat.n}</span>
                <span style={{color:cat.c,fontWeight:600}}>{fmt(amt)} <span style={{color:'var(--text-muted)',fontWeight:400}}>({cat.p}%)</span></span>
              </div>
              <div className="budget-bar">
                <div className="budget-bar-fill" style={{width:`${cat.p}%`,background:cat.c}} />
              </div>
            </div>
          )
        })}

        <div className="tip">💡 Trip style: <b>{tier}</b> · {fmt(ppd)}/person/day</div>
      </div>
    </div>
  )
}
