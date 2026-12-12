'use client'
import React from 'react'
import { QrCode, Copy, Clock, Store, Shield } from 'lucide-react'
import AppButton from '@/shared/components/AppButton'

function qrImageUrl(texto, size = 220) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(texto)}&bgcolor=ffffff&color=1F2F57&qzone=2`
}

function formatExpiry(expiraEn) {
  if (!expiraEn) return '—'
  const d = new Date(expiraEn)
  return d.toLocaleString('es-PE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false })
}

function timeLeft(expiraEn) {
  if (!expiraEn) return null
  const diff = new Date(expiraEn) - Date.now()
  if (diff <= 0) return 'Expirado'
  const h = Math.floor(diff / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  return h > 0 ? `${h}h ${m}m restantes` : `${m}m restantes`
}

export default function QRDisplay({ codigo, onCopyCodigo, onCopyLink }) {
  if (!codigo) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 h-full py-16">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(31,47,87,0.07)' }}>
          <QrCode size={28} style={{ color: 'rgba(31,47,87,0.4)' }} />
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold" style={{ color: '#1F2F57' }}>Genera un código QR</p>
          <p className="text-xs mt-1" style={{ color: 'rgba(31,47,87,0.5)' }}>Configura el rol y tienda, luego presiona Generar</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-5 py-4">
      <div className="p-4 rounded-2xl" style={{ background: '#fff', border: '1px solid rgba(31,47,87,0.1)' }}>
        <img
          src={qrImageUrl(codigo.qr_texto)}
          alt="QR de invitación"
          width={220}
          height={220}
          className="rounded-lg"
        />
      </div>

      <div className="flex flex-col items-center gap-1 w-full">
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(31,47,87,0.5)' }}>Código</p>
        <div
          className="flex items-center gap-3 px-5 py-3 rounded-xl w-full justify-between"
          style={{ background: 'rgba(31,47,87,0.04)', border: '1px dashed rgba(31,47,87,0.2)' }}
        >
          <span className="text-xl font-extrabold font-mono tracking-widest" style={{ color: '#1F2F57' }}>
            {codigo.codigo}
          </span>
          <button
            onClick={() => onCopyCodigo(codigo.codigo)}
            className="p-2 rounded-lg transition-all hover:bg-white"
            title="Copiar código"
          >
            <Copy size={16} style={{ color: '#1EB3B2' }} />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2 w-full">
        {[
          { icon: Shield, label: 'Rol',    value: codigo.rol?.nombre   ?? '—' },
          { icon: Store,  label: 'Tienda', value: codigo.tienda?.nombre ?? '—' },
          { icon: Clock,  label: 'Expira', value: formatExpiry(codigo.expira_en) },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center justify-between px-4 py-2.5 rounded-xl" style={{ background: 'rgba(31,47,87,0.04)' }}>
            <div className="flex items-center gap-2">
              <Icon size={14} style={{ color: 'rgba(31,47,87,0.5)' }} />
              <span className="text-xs" style={{ color: 'rgba(31,47,87,0.5)' }}>{label}</span>
            </div>
            <span className="text-xs font-bold" style={{ color: '#1F2F57' }}>{value}</span>
          </div>
        ))}
      </div>

      {codigo.expira_en && (
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl w-full" style={{ background: 'rgba(30,179,178,0.08)', border: '1px solid rgba(30,179,178,0.2)' }}>
          <Clock size={13} style={{ color: '#1EB3B2' }} />
          <span className="text-xs font-semibold" style={{ color: '#1EB3B2' }}>{timeLeft(codigo.expira_en)}</span>
        </div>
      )}

      <AppButton variant="secondary" className="w-full text-xs" onClick={() => onCopyLink(codigo.qr_texto)}>
        Copiar enlace de invitación
      </AppButton>
    </div>
  )
}
