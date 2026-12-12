'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { Mail, Lock, Eye, EyeOff, Check } from 'lucide-react'
import Field from '@/shared/components/Field'

const URL_LOGO_FULL = 'https://res.cloudinary.com/dabyqnijl/image/upload/v1788581897/01_bl0vpw.png'

const REQS = [
  { label: '8+ caracteres',  fn: p => p.length >= 8 },
  { label: 'Una mayúscula',  fn: p => /[A-Z]/.test(p) },
  { label: 'Una minúscula',  fn: p => /[a-z]/.test(p) },
  { label: 'Un número',      fn: p => /\d/.test(p) },
  { label: 'Un símbolo',     fn: p => /[!@#$%^&*(),.?":{}|<>]/.test(p) },
]

function InputWithIcon({ icon: Icon, children, error }) {
  return (
    <div
      className="flex items-center gap-3 px-4 rounded-xl h-14"
      style={{
        border: error ? '1.5px solid #EF4444' : '1.5px solid rgba(31,47,87,0.2)',
        background: '#fff',
      }}
    >
      <Icon size={16} style={{ color: 'rgba(31,47,87,0.4)', flexShrink: 0 }} />
      {children}
    </div>
  )
}

export default function StepCuenta({ formData, onChange, errors }) {
  const [showPass,    setShowPass]    = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const strength      = REQS.filter(r => r.fn(formData.password)).length
  const strengthLabel = strength <= 2 ? 'Débil' : strength <= 4 ? 'Media' : 'Fuerte'
  const strengthColor = strength <= 2 ? '#EF4444' : strength <= 4 ? '#F59E0B' : '#1EB3B2'

  return (
    <div className="flex flex-col gap-5 px-8 pt-5 pb-6">
      <Image src={URL_LOGO_FULL} width={180} height={52} alt="PuntoVenta360" />

      <div>
        <h2 className="text-3xl font-extrabold" style={{ color: '#1F2F57' }}>Crea tu cuenta</h2>
        <p className="text-sm mt-1" style={{ color: 'rgba(31,47,87,0.55)' }}>
          Una sola cuenta, seas dueño de un negocio o trabajes en uno.
        </p>
      </div>

      {/* Google */}
      <button
        type="button"
        onClick={() => {}}
        className="w-full flex items-center justify-center gap-3 h-13 rounded-xl font-bold text-sm transition-all hover:bg-gray-50"
        style={{ border: '1.5px solid rgba(31,47,87,0.2)', color: '#1F2F57', height: 52 }}
      >
        <svg width="20" height="20" viewBox="0 0 48 48">
          <path fill="#4285F4" d="M44.5 20H24v8.5h11.7C34 33.5 29.5 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.2 0 6.1 1.2 8.3 3.1L38 8.5C34.3 5.1 29.4 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21c10.9 0 20-7.9 20-21 0-1.4-.1-2.7-.5-4z"/>
          <path fill="#34A853" d="M6.3 14.7l7 5.1C15.1 16.1 19.2 13 24 13c3.2 0 6.1 1.2 8.3 3.1L38 8.5C34.3 5.1 29.4 3 24 3c-7.8 0-14.5 4.6-17.7 11.7z"/>
          <path fill="#FBBC05" d="M24 45c5.4 0 10.3-1.8 14.1-4.9l-6.5-5.4C29.6 36.6 26.9 37.5 24 37.5c-5.4 0-10-3.5-11.7-8.3l-7 5.4C8.8 41.4 15.9 45 24 45z"/>
          <path fill="#EA4335" d="M44.5 20H24v8.5h11.7c-.8 2.4-2.4 4.4-4.4 5.9l6.5 5.4c3.9-3.6 6.2-8.9 6.2-15.3 0-1.4-.1-2.7-.5-4z"/>
        </svg>
        Continuar con Google
      </button>

      <div className="flex items-center gap-3">
        <div className="flex-1 h-px" style={{ background: 'rgba(31,47,87,0.1)' }} />
        <span className="text-xs" style={{ color: 'rgba(31,47,87,0.4)' }}>o con tu correo</span>
        <div className="flex-1 h-px" style={{ background: 'rgba(31,47,87,0.1)' }} />
      </div>

      {/* Email */}
      <Field label="Correo electrónico" required error={errors?.email}>
        <InputWithIcon icon={Mail} error={errors?.email}>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={onChange}
            placeholder="nombre@correo.com"
            className="flex-1 outline-none text-sm bg-transparent"
            style={{ color: '#1F2F57' }}
          />
        </InputWithIcon>
      </Field>

      {/* Password row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Contraseña" required error={errors?.password}>
          <InputWithIcon icon={Lock} error={errors?.password}>
            <input
              name="password"
              type={showPass ? 'text' : 'password'}
              value={formData.password}
              onChange={onChange}
              placeholder="••••••••"
              className="flex-1 outline-none text-sm bg-transparent min-w-0"
              style={{ color: '#1F2F57' }}
            />
            <button type="button" onClick={() => setShowPass(p => !p)} className="shrink-0">
              {showPass
                ? <EyeOff size={15} style={{ color: 'rgba(31,47,87,0.4)' }} />
                : <Eye    size={15} style={{ color: 'rgba(31,47,87,0.4)' }} />}
            </button>
          </InputWithIcon>
        </Field>

        <Field label="Confirmar contraseña" required error={errors?.confirmPassword}>
          <InputWithIcon icon={Lock} error={errors?.confirmPassword}>
            <input
              name="confirmPassword"
              type={showConfirm ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={onChange}
              placeholder="••••••••"
              className="flex-1 outline-none text-sm bg-transparent min-w-0"
              style={{ color: '#1F2F57' }}
            />
            <button type="button" onClick={() => setShowConfirm(p => !p)} className="shrink-0">
              {showConfirm
                ? <EyeOff size={15} style={{ color: 'rgba(31,47,87,0.4)' }} />
                : <Eye    size={15} style={{ color: 'rgba(31,47,87,0.4)' }} />}
            </button>
          </InputWithIcon>
        </Field>
      </div>

      {/* Strength bar + requirements */}
      {formData.password.length > 0 && (
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'rgba(31,47,87,0.1)' }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${(strength / 5) * 100}%`, background: strengthColor }}
              />
            </div>
            <span className="text-xs font-bold shrink-0" style={{ color: strengthColor }}>{strengthLabel}</span>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {REQS.map(({ label, fn }) => (
              <span key={label} className="flex items-center gap-1 text-xs" style={{ color: fn(formData.password) ? '#1EB3B2' : 'rgba(31,47,87,0.4)' }}>
                <Check size={11} strokeWidth={3} />
                {label}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Terms */}
      <p className="text-xs text-center" style={{ color: 'rgba(31,47,87,0.5)' }}>
        Al registrarte aceptas nuestros{' '}
        <span className="font-semibold cursor-pointer" style={{ color: '#1EB3B2' }}>Términos de Uso</span>
        {' '}y{' '}
        <span className="font-semibold cursor-pointer" style={{ color: '#1EB3B2' }}>Privacidad</span>.
        {' '}¿Ya tienes cuenta?{' '}
        <a href="/login" className="font-bold" style={{ color: '#1F2F57' }}>Iniciar sesión</a>
      </p>
    </div>
  )
}
