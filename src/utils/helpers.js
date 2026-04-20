import { ROUTES } from '../data/data.js'

export const fmt = v => '₹' + Math.round(v).toLocaleString('en-IN')

export function getRoute(o, d) {
  const k = `${o}-${d}`, rk = `${d}-${o}`
  return ROUTES[k] || ROUTES[rk] || null
}

export function makeFlights(o, d, adults) {
  const r = getRoute(o, d)
  if (!r) return [{
    id: 'F1', airline: 'Air India', flightNo: 'AI 101',
    dep: '08:30', arr: '13:00', durStr: '4h 30m', stops: 1,
    price: Math.round(15000 * adults),
  }]
  return r.al.slice(0, 3).map((al, i) => {
    const dh = [6, 10, 14][i], dm = [0, 30, 0][i]
    const am = dh * 60 + dm + Math.round(r.dur * 60)
    const ah = Math.floor(am / 60) % 24, aminutes = am % 60
    const stops = i === 2 ? 1 : 0
    const p = Math.round(r.base * (1 + i * .07) * (stops ? .88 : 1) * adults)
    const h = Math.floor(r.dur + (stops ? 1.5 : 0))
    const m = Math.round((r.dur % 1) * 60)
    return {
      id: `F${i + 1}`, airline: al,
      flightNo: al.split(' ').map(w => w[0]).join('') + (100 + i * 37),
      dep: String(dh).padStart(2, '0') + ':' + String(dm).padStart(2, '0'),
      arr: String(ah).padStart(2, '0') + ':' + String(aminutes).padStart(2, '0'),
      durStr: `${h}h ${m}m${stops ? ' (1 stop)' : ''}`,
      stops, price: p,
    }
  })
}
