import React, { useState } from 'react'
import Navbar    from './components/Navbar.jsx'
import Discover  from './components/Discover.jsx'
import Planner   from './components/Planner.jsx'
import Flights   from './components/Flights.jsx'
import Budget    from './components/Budget.jsx'
import Weather   from './components/Weather.jsx'
import Saved     from './components/Saved.jsx'

export default function App() {
  const [tab, setTab]   = useState('discover')
  const [saved, setSaved] = useState(new Set())

  function toggleSave(id) {
    setSaved(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  function renderPage() {
    switch (tab) {
      case 'discover': return <Discover saved={saved} onToggleSave={toggleSave} onPlanTrip={() => setTab('plan')} />
      case 'plan':     return <Planner />
      case 'flights':  return <Flights />
      case 'budget':   return <Budget />
      case 'weather':  return <Weather />
      case 'saved':    return <Saved saved={saved} onToggleSave={toggleSave} onDiscover={() => setTab('discover')} />
      default:         return null
    }
  }

  return (
    <>
      <Navbar activeTab={tab} savedCount={saved.size} onTabChange={setTab} />
      {renderPage()}
    </>
  )
}
