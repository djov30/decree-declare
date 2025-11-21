import React, { useEffect, useMemo, useState } from 'react'
import { DayEntry } from '../types'
import { suggestVerseByBuckets } from '../utils/verses'

type Props = {
  entry: DayEntry
  onChange: (next: DayEntry) => void
  onSave: () => void
  onSpeak: () => void
}

type Bucket = "iam" | "iwill" | "decree" | "declare"

export default function DayCard({ entry, onChange, onSave, onSpeak }: Props) {
  const [activeTab, setActiveTab] = useState<Bucket>("iam")

  const verseLine = useMemo(
    () => (entry.verseRef ? `${entry.verseRef} — ${entry.verseText}` : ""),
    [entry.verseRef, entry.verseText],
  )

  const updateField = (field: keyof DayEntry, value: string) => {
    onChange({ ...entry, [field]: value })
  }

  const applySuggestedVerse = (bucket: Bucket) => {
    const v = suggestVerseByBuckets(bucket)
    onChange({ ...entry, verseRef: v.ref, verseText: v.text })
  }

  // Seed an initial verse if none is present
  useEffect(() => {
    if (!entry.verseRef) {
      applySuggestedVerse("iam")
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleTabClick = (bucket: Bucket) => {
    setActiveTab(bucket)
    // Optionally: change verse based on tab
    applySuggestedVerse(bucket)
  }

  return (
    <div className="card">
      <header className="card-header">
        <h1>Decree & Declare</h1>
        <p className="subtitle">I Am • I Will • Decree • Declare</p>
      </header>

      <nav className="tabs">
        <TabButton
          label="I Am"
          id="iam"
          active={activeTab === "iam"}
          onClick={() => handleTabClick("iam")}
        />
        <TabButton
          label="I Will"
          id="iwill"
          active={activeTab === "iwill"}
          onClick={() => handleTabClick("iwill")}
        />
        <TabButton
          label="Decree"
          id="decree"
          active={activeTab === "decree"}
          onClick={() => handleTabClick("decree")}
        />
        <TabButton
          label="Declare"
          id="declare"
          active={activeTab === "declare"}
          onClick={() => handleTabClick("declare")}
        />
      </nav>

      <section className="inputs">
        {activeTab === "iam" && (
          <Textarea
            label="I Am"
            placeholder="I am chosen, courageous, and full of wisdom…"
            value={entry.iam}
            onChange={v => updateField("iam", v)}
          />
        )}
        {activeTab === "iwill" && (
          <Textarea
            label="I Will"
            placeholder="I will walk by faith, steward my gifts, and love boldly…"
            value={entry.iwill}
            onChange={v => updateField("iwill", v)}
          />
        )}
        {activeTab === "decree" && (
          <Textarea
            label="I Decree"
            placeholder="I decree that doors open, favor surrounds me, and peace rules…"
            value={entry.decree}
            onChange={v => updateField("decree", v)}
          />
        )}
        {activeTab === "declare" && (
          <Textarea
            label="I Declare"
            placeholder="I declare today is aligned with God’s purpose in my life…"
            value={entry.declare}
            onChange={v => updateField("declare", v)}
          />
        )}
      </section>

      <section className="verse">
        <div className="verse-header">
          <span>Scripture (KJV)</span>
          <button className="ghost" onClick={() => applySuggestedVerse(activeTab)}>
            Shuffle Verse
          </button>
        </div>
        <p className="verse-text">{verseLine}</p>
      </section>

      <footer className="actions">
        <button onClick={onSpeak} className="primary">
          Speak
        </button>
        <button onClick={onSave} className="accent">
          Save Day
        </button>
      </footer>
    </div>
  )
}

function Textarea(props: {
  label: string
  placeholder: string
  value: string
  onChange: (v: string) => void
}) {
  const { label, placeholder, value, onChange } = props
  return (
    <div className="field">
      <label className="field-label">{label}</label>
      <textarea
        className="field-textarea"
        rows={5}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  )
}

function TabButton(props: {
  id: string
  label: string
  active: boolean
  onClick: () => void
}) {
  const { label, active, onClick } = props
  return (
    <button
      className={`tab ${active ? "active" : ""}`}
      onClick={onClick}
      aria-pressed={active}
    >
      {label}
    </button>
  )
}
