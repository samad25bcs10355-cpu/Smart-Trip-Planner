import React from 'react'
import { TABS } from '../data/data.js'
import './Navbar.css'

export default function Navbar({ activeTab, savedCount, onTabChange }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <div className="navbar-logo-icon">✈</div>
        <span>SmartTrip</span>
      </div>
      <div className="navbar-tabs">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`navbar-tab${activeTab === t.id ? ' active' : ''}`}
            onClick={() => onTabChange(t.id)}
          >
            {t.label}
            {t.id === 'saved' && savedCount > 0 && (
              <span className="saved-count">{savedCount}</span>
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}
