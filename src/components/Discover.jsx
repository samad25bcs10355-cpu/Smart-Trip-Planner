import React, { useState } from 'react'
import { DESTS } from '../data/data.js'
import { fmt } from '../utils/helpers.js'
import './Discover.css'

export default function Discover({ saved, onToggleSave, onPlanTrip }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const tags = ['All', ...new Set(DESTS.flatMap(d => d.tags))]
  const dests = DESTS.filter(d => {
    const ms = d.name.toLowerCase().includes(search.toLowerCase())
             || d.country.toLowerCase().includes(search.toLowerCase())
    const mt = filter === 'All' || d.tags.includes(filter)
    return ms && mt
  })

  return (
    <div className="page">
      <div className="hero">
        <h1>Discover Your Perfect Journey</h1>
        <p>Real weather · Real airline routes · Prices in ₹ INR</p>
      </div>

      <div className="search-box card">
        <div className="filter-bar">
          <input
            type="text"
            placeholder="Search destinations, countries…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {tags.map(t => (
            <button
              key={t}
              className={`filter-btn${filter === t ? ' active' : ''}`}
              onClick={() => setFilter(t)}
            >{t}</button>
          ))}
        </div>
      </div>

      <div className="discover-header">
        <div className="page-title">Trending Destinations</div>
        <span className="badge badge-violet">{dests.length} found</span>
      </div>

      <div className="grid3">
        {dests.map(d => (
          <DestCard
            key={d.id}
            dest={d}
            isSaved={saved.has(d.id)}
            onSave={() => onToggleSave(d.id)}
            onPlan={() => onPlanTrip()}
          />
        ))}
      </div>
    </div>
  )
}

function DestCard({ dest: d, isSaved, onSave, onPlan }) {
  return (
    <div className="dest-card">
      <div className="dest-img">
        <img src={d.img} alt={d.name} onError={e => e.target.style.display='none'} />
        <div className="dest-img-overlay" />
        <div className="landmark-badge">
          <img
            src={d.landmark} alt={d.lname}
            onError={e => { e.target.style.display='none'; e.target.parentElement.style.background = d.accent }}
          />
        </div>
        <button className={`save-btn${isSaved ? ' saved' : ''}`} onClick={onSave}>
          {isSaved ? '♥' : '♡'}
        </button>
        <span className="season-badge">{d.temp} · {d.season}</span>
        <span className="price-badge" style={{ background: d.accent + 'cc' }}>{fmt(d.price)}</span>
      </div>
      <div className="dest-body">
        <div className="dest-header">
          <div>
            <div className="dest-name">{d.name}</div>
            <div className="dest-country">{d.country}</div>
          </div>
          <div className="dest-rating">
            <div className="stars">{'★'.repeat(Math.floor(d.rating))}</div>
            <div className="rating-num">{d.rating}</div>
          </div>
        </div>
        <div className="dest-desc">{d.desc}</div>
        <div className="tags">{d.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
        <button
          className="plan-btn"
          style={{ background: `linear-gradient(135deg,${d.accent},#7c6cfa)` }}
          onClick={onPlan}
        >Plan this trip ✈</button>
      </div>
    </div>
  )
}
