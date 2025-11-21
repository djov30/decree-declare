import React from 'react'

export default function Toggle({
  checked, onChange, label
}: { checked: boolean; onChange: (v:boolean)=>void; label?: string }) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={checked} onChange={e=>onChange(e.target.checked)} />
      <span className="slider" />
      {label && <span className="toggle-label">{label}</span>}
    </label>
  )
}
