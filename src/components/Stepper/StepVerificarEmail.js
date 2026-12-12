'use client'
import React, { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { Clock } from 'lucide-react'

const URL_LOGO_FULL = 'https://res.cloudinary.com/dabyqnijl/image/upload/v1788581897/01_bl0vpw.png'

export default function StepVerificarEmail({ email, otp, onChange, cooldown, onReenviar, errors }) {
  const inputs = useRef([])
  const [focused, setFocused] = useState(-1)

  useEffect(() => {
    inputs.current[0]?.focus()
  }, [])

  const handleChange = (i, val) => {
    if (!/^\d*$/.test(val)) return
    const next = [...otp]
    next[i] = val.slice(-1)
    onChange(next)
    if (val && i < 5) inputs.current[i + 1]?.focus()
  }

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace') {
      if (otp[i]) {
        const next = [...otp]
        next[i] = ''
        onChange(next)
      } else if (i > 0) {
        inputs.current[i - 1]?.focus()
      }
    } else if (e.key === 'ArrowLeft' && i > 0) {
      inputs.current[i - 1]?.focus()
    } else if (e.key === 'ArrowRight' && i < 5) {
      inputs.current[i + 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!pasted) return
    e.preventDefault()
    const next = [...otp]
    pasted.split('').forEach((c, i) => { next[i] = c })
    onChange(next)
    inputs.current[Math.min(pasted.length, 5)]?.focus()
  }

  const mins = String(Math.floor(cooldown / 60)).padStart(1, '0')
  const secs = String(cooldown % 60).padStart(2, '0')

  return (
    <div className="flex flex-col gap-6 px-8 pt-5 pb-6">
      <Image src={URL_LOGO_FULL} width={180} height={52} alt="PuntoVenta360" />

      <div className="flex items-start gap-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
          style={{ background: 'rgba(30,179,178,0.12)' }}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1EB3B2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-extrabold" style={{ color: '#1F2F57' }}>Revisa tu correo</h2>
          <p className="text-sm mt-1" style={{ color: 'rgba(31,47,87,0.6)' }}>
            Enviamos un código de 6 dígitos a <strong style={{ color: '#1F2F57' }}>{email}</strong>. Escríbelo aquí para confirmar que es tuyo.
          </p>
        </div>
      </div>

      {/* OTP boxes */}
      <div className="flex justify-center gap-3" onPaste={handlePaste}>
        {otp.map((digit, i) => (
          <input
            key={i}
            ref={el => { inputs.current[i] = el }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={e => handleChange(i, e.target.value)}
            onKeyDown={e => handleKeyDown(i, e)}
            onFocus={() => setFocused(i)}
            onBlur={() => setFocused(-1)}
            className="w-14 h-16 text-center text-2xl font-bold rounded-2xl outline-none transition-all"
            style={{
              border: errors?.codigo && !digit
                ? '2px solid #EF4444'
                : focused === i
                ? '2px solid #1F2F57'
                : digit
                ? '1.5px solid rgba(31,47,87,0.3)'
                : '1.5px solid rgba(31,47,87,0.2)',
              color: '#1F2F57',
              background: '#fff',
            }}
          />
        ))}
      </div>

      {/* Error */}
      {errors?.codigo && (
        <p className="text-xs text-center font-semibold" style={{ color: '#EF4444' }}>
          {errors.codigo}
        </p>
      )}

      {/* Resend row */}
      <div className="flex items-center justify-center gap-4 text-sm">
        {cooldown > 0 ? (
          <span style={{ color: 'rgba(31,47,87,0.5)' }}>
            ¿No llegó? Reenviar en{' '}
            <strong style={{ color: '#1F2F57' }}>{mins}:{secs}</strong>
          </span>
        ) : (
          <button
            type="button"
            onClick={onReenviar}
            className="font-semibold transition-opacity hover:opacity-70"
            style={{ color: '#1EB3B2' }}
          >
            Reenviar código
          </button>
        )}
        <span style={{ color: 'rgba(31,47,87,0.3)' }}>·</span>
        <button type="button" className="font-semibold" style={{ color: '#3960A9' }}>
          Cambiar correo
        </button>
      </div>

      {/* Info box */}
      <div
        className="flex items-start gap-3 px-4 py-3 rounded-xl text-xs"
        style={{ background: 'rgba(31,47,87,0.04)', border: '1px solid rgba(31,47,87,0.09)' }}
      >
        <Clock size={14} className="shrink-0 mt-0.5" style={{ color: 'rgba(31,47,87,0.4)' }} />
        <p style={{ color: 'rgba(31,47,87,0.6)' }}>
          El código vence en 10 minutos. Revisa también tu carpeta de spam o «Promociones».
        </p>
      </div>
    </div>
  )
}
