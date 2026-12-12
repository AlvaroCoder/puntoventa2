'use client'
import React, { useState } from 'react'
import { Trash2 } from 'lucide-react'
import AppButton from '@/shared/components/AppButton'

function timeLeft(expiraEn) {
  if (!expiraEn) return null
  const diff = new Date(expiraEn) - Date.now()
  if (diff <= 0) return 'Expirado'
  const h = Math.floor(diff / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  return h > 0 ? `${h}h ${m}m restantes` : `${m}m restantes`
}

export default function CodigoRow({ item, onDesactivar }) {
  const [confirmando, setConfirmando] = useState(false)
  const tiempo = timeLeft(item.expira_en)

  return (
    <div
      className="flex items-center justify-between gap-4 px-5 py-4 rounded-xl"
      style={{ border: '0.5px solid rgba(31,47,87,0.1)', background: '#fff' }}
    >
      <div className="flex flex-col gap-0.5 min-w-0">
        <span className="text-sm font-extrabold font-mono tracking-widest" style={{ color: '#1F2F57' }}>{item.codigo}</span>
        <div className="flex items-center gap-2 flex-wrap mt-0.5">
          <span className="text-[11px] px-2 py-0.5 rounded-full" style={{ background: 'rgba(57,96,169,0.1)', color: '#3960A9' }}>
            {item.rol?.nombre ?? '—'}
          </span>
          <span className="text-[11px] px-2 py-0.5 rounded-full" style={{ background: 'rgba(31,47,87,0.07)', color: 'rgba(31,47,87,0.5)' }}>
            {item.tienda?.nombre ?? '—'}
          </span>
        </div>
      </div>

      <div className="flex flex-col items-end gap-1 shrink-0">
        <span className="text-xs font-semibold" style={{ color: '#1EB3B2' }}>{tiempo}</span>
        <span className="text-[11px]" style={{ color: 'rgba(31,47,87,0.5)' }}>
          {item.solicitudes?.pendientes ?? 0} pendientes
        </span>
      </div>

      <div className="shrink-0">
        {confirmando ? (
          <div className="flex items-center gap-2">
            <AppButton
              variant="primary"
              className="text-[11px] h-8 px-3 bg-red-500 hover:bg-red-600 border-0"
              onClick={() => { onDesactivar(item.id); setConfirmando(false) }}
            >
              Sí, desactivar
            </AppButton>
            <button
              onClick={() => setConfirmando(false)}
              className="text-[11px] font-semibold px-2 py-1.5 rounded-lg"
              style={{ color: 'rgba(31,47,87,0.5)' }}
            >
              Cancelar
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmando(true)}
            className="p-2 rounded-lg transition-all hover:bg-red-50"
            title="Desactivar código"
          >
            <Trash2 size={15} style={{ color: '#EF4444' }} />
          </button>
        )}
      </div>
    </div>
  )
}
