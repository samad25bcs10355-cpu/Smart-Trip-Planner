import React from 'react'
import { DESTS } from '../data/data.js'
import { fmt } from '../utils/helpers.js'
import './Saved.css'

export default function Saved({ saved, onToggleSave, onDiscover }) {
  const saveds = DESTS.filter(d => saved.has(d.id))

  if (saveds.length === 0) {
    return (
      <div className="page">
        <div className="page-title">Saved Destinations</div>
        <div className="page-sub">Heart destinations to save them here</div>
        <div className="saved-empty">
          <div className="saved-empty-icon">🗺</div>
          <div className="saved-empty-title">No saved destinations yet</div>
          <div className="saved-empty-sub">Explore and ♥ the places you love!</div>
          <button className="btn-primary saved-empty-btn" onClick={onDiscover}>
            Browse Destinations
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="page-title">Saved Destinations</div>
      <div className="page-sub">{saveds.length} place{saveds.length > 1 ? 's' : ''} saved</div>
      <div className="grid3">
        {saveds.map(d => (
          <div key={d.id} className="saved-card">
            <div className="saved-img">
              <img src={d.img} alt={d.name} onError={e => e.target.style.display='none'} />
              <div className="saved-img-overlay" />
              <button
                className="saved-remove-btn"
                onClick={() => onToggleSave(d.id)}
                title="Remove from saved"
              >♥</button>
              <span className="price-badge" style={{ background: d.accent + 'cc' }}>{fmt(d.price)}</span>
            </div>
            <div className="saved-body">
              <div className="saved-name">{d.name}</div>
              <div className="saved-country">{d.country}</div>
              <div className="saved-meta">
                <span>{d.temp}</span>
                <span>·</span>
                <span>{d.season}</span>
                <span>·</span>
                <span className="stars">{'★'.repeat(Math.floor(d.rating))}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{d.rating}</span>
              </div>
              <div className="saved-desc">{d.desc}</div>
              <div className="tags">{d.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
