'use client'
import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { Button } from '../ui/Button'

export default function Page() {
  const [saved, setSaved] = useState(false)
  return (
    <main style={{ maxWidth: 480, margin: '10vh auto', fontFamily: 'system-ui', background:'var(--btn-surface)' }}>
      <h1>Preferencias</h1>
      <p role="status">{saved ? 'Guardado en esta demo' : 'Cambios pendientes'}</p>
      <div style={{ display:'flex', gap:'var(--btn-space-gap)', flexWrap:'wrap' }}>
        <Button icon={<Check />} disabled={saved} onClick={() => setSaved(true)}>Guardar</Button>
        <Button tone="secondary" side="right" icon={<X />} onClick={() => setSaved(false)}>Restablecer</Button>
        <Button tone="cancel" flush aria-label="Cancelar cambios" icon={<X />} onClick={() => setSaved(false)} />
      </div>
    </main>
  )
}
