'use client'
import * as React from 'react'

export function Switch({ checked, onCheckedChange }: { checked?: boolean; onCheckedChange?: (v: boolean)=>void }) {
  const [internal, setInternal] = React.useState(!!checked)
  React.useEffect(()=>{ setInternal(!!checked) }, [checked])
  return (
    <button
      type="button"
      aria-pressed={internal}
      onClick={()=>{ const v = !internal; setInternal(v); onCheckedChange && onCheckedChange(v) }}
      className={`relative h-6 w-11 rounded-full transition ${internal ? 'bg-primary' : 'bg-slate-300'}`}
    >
      <span className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition ${internal ? 'translate-x-5' : ''}`} />
    </button>
  )
}