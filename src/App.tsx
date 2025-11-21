import React, { useEffect, useMemo, useState } from 'react'
import DayCard from './components/DayCard'
import Toggle from './components/Toggle'
import Tracker from './components/Tracker'
import { DayEntry } from './types'

const STORAGE_KEY = "decree-declare-v1"

export default function App() {
  const [entries, setEntries] = useState<DayEntry[]>([])
  const [dark, setDark] = useState(true)

  const todayISO = new Date().toISOString().slice(0, 10)

  // Always derive "today" from entries, but if none exist, create a blank one
  const todayEntry = useMemo<DayEntry>(() => {
    const found = entries.find(e => e.dateISO === todayISO)
    return (
      found ?? {
        dateISO: todayISO,
        iam: "",
        iwill: "",
        decree: "",
        declare: "",
        verseRef: undefined,
        verseText: undefined,
      }
    )
  }, [entries, todayISO])

  // Load from localStorage on first mount
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try {
        const parsed: DayEntry[] = JSON.parse(raw)
        setEntries(parsed)
      } catch {
        // ignore bad JSON
      }
    }
  }, [])

  // Persist whenever entries change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  }, [entries])

  // Dark / light theme
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light"
  }, [dark])

  // 🔥 Core fix: ANY change from DayCard is immediately merged into entries
  const handleChangeToday = (next: DayEntry) => {
    setEntries(prev => {
      const idx = prev.findIndex(e => e.dateISO === next.dateISO)
      if (idx >= 0) {
        const clone = [...prev]
        clone[idx] = next
        return clone
      }
      return [...prev, next].sort((a, b) => a.dateISO.localeCompare(b.dateISO))
    })
  }

  // "Save Day" is now basically a noop, because changes are already saved;
  // we keep it for the UX (you can later add a toast).
  const saveToday = () => {
    // Optionally, you could add some “saved!” feedback here.
    console.log("Day saved:", todayISO)
  }

  const speak = () => {
    const parts = [
      `I Am: ${todayEntry.iam || "…"}`,
      `I Will: ${todayEntry.iwill || "…"}`,
      `I Decree: ${todayEntry.decree || "…"}`,
      `I Declare: ${todayEntry.declare || "…"}`,
      todayEntry.verseRef ? `Scripture: ${todayEntry.verseRef}. ${todayEntry.verseText}` : "",
    ].filter(Boolean)

    const utterance = new SpeechSynthesisUtterance(parts.join(". "))
    utterance.rate = 1
    speechSynthesis.cancel()
    speechSynthesis.speak(utterance)
  }

  return (
    <div className="wrap">
      <div className="topbar">
        <div className="brand">
          <img src="/assets/djov-badge.png" alt="DJOV" className="logo-img" />
          <span className="name">Decree & Declare</span>
          <span className="divider">•</span>
          <img src="/assets/kbm-mark.png" alt="Kingdom Builder Media" className="logo-img small" />
        </div>
        <div className="top-actions">
          <Toggle checked={dark} onChange={setDark} label={dark ? "Dark" : "Light"} />
        </div>
      </div>

      <DayCard
        entry={todayEntry}
        onChange={handleChangeToday}
        onSave={saveToday}
        onSpeak={speak}
      />

      <Tracker entries={entries} />

      <footer className="footer">
        <p>
          “<em>Thou shalt also decree a thing, and it shall be established unto thee</em>.” — Job 22:28 (KJV)
        </p>
      </footer>
    </div>
  )
}
