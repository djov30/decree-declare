import React from 'react'
import { DayEntry } from '../types'

export default function Tracker({ entries }: { entries: DayEntry[] }) {
  const today = new Date()
  const days = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() - (29 - i))
    const iso = d.toISOString().slice(0,10)
    const hit = entries.some(e => e.dateISO === iso)
    return { iso, hit }
  })

  const streak = calcStreak(entries)

  return (
    <div className="tracker">
      <div className="tracker-header">
        <h2>30-Day Challenge</h2>
        <span className="streak">🔥 Streak: {streak} day{streak===1?"":"s"}</span>
      </div>
      <div className="grid">
        {days.map(d =>
          <div key={d.iso} className={`dot ${d.hit ? "hit" : ""}`} title={d.iso} />
        )}
      </div>
    </div>
  )
}

function calcStreak(entries: DayEntry[]) {
  const set = new Set(entries.map(e => e.dateISO))
  let n = 0
  const cursor = new Date()
  while (true) {
    const iso = cursor.toISOString().slice(0,10)
    if (set.has(iso)) { n++; cursor.setDate(cursor.getDate()-1) }
    else break
  }
  return n
}
