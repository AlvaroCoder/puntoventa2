'use client'
import React from 'react'
import Image from 'next/image'
import { Phone, Check } from 'lucide-react'
import Field from '@/shared/components/Field'

const URL_LOGO_FULL = 'https://res.cloudinary.com/dabyqnijl/image/upload/v1788581897/01_bl0vpw.png'

const DOC_TYPES = [
  { value: 'DNI',       label: 'DNI',       minLen: 8, maxLen: 8 },
  { value: 'CE',        label: 'CE',         minLen: 9, maxLen: 12 },
  { value: 'PASAPORTE', label: 'Pasaporte', minLen: 6, maxLen: 12 },
]

function InputStyled({ icon: Icon, error, children, className = '' }) {
  return (
    <div
      className={`flex items-center gap-3 px-4 rounded-xl h-14 ${className}`}
      style={{
        border: error ? '1.5px solid #EF4444' : '1.5px solid rgba(31,47,87,0.2)',
        background: '#fff',
      }}
    >
      {Icon && <Icon size={16} style={{ color: 'rgba(31,47,87,0.4)', flexShrink: 0 }} />}
      {children}
    </div>
  )
}

export default function StepDatosPersonales({ formData, onChange, errors }) {
  const docConfig = DOC_TYPES.find(d => d.value === formData.tipo_documento) ?? DOC_TYPES[0]
  const isDocValid = formData.numero_documento.length >= docConfig.minLen &&
                     formData.numero_documento.length <= docConfig.maxLen

  return (
    <div className="flex flex-col gap-5 px-8 pt-5 pb-6">
      <Image src={URL_LOGO_FULL} width={180} height={52} alt="PuntoVenta360" />

      <div>
        <h2 className="text-3xl font-extrabold" style={{ color: '#1F2F57' }}>Cuéntanos sobre ti</h2>
        <p className="text-sm mt-1" style={{ color: 'rgba(31,47,87,0.55)' }}>
          Así te reconocerán en el negocio donde trabajas.
        </p>
      </div>

      {/* Documento row */}
      <div className="grid grid-cols-[180px_1fr] gap-4 items-start">
        <Field label="Tipo de documento" required error={errors?.tipo_documento}>
          <div
            className="flex items-center gap-3 px-4 rounded-xl h-14"
            style={{ border: '1.5px solid rgba(31,47,87,0.2)', background: '#fff' }}
          >
            {/* ID icon */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(31,47,87,0.4)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="5" width="20" height="14" rx="2"/>
              <path d="M16 10h2M16 14h2M7 10h4M7 14h3"/>
            </svg>
            <select
              name="tipo_documento"
              value={formData.tipo_documento}
              onChange={onChange}
              className="flex-1 outline-none text-sm bg-transparent font-semibold"
              style={{ color: '#1F2F57' }}
            >
              {DOC_TYPES.map(d => (
                <option key={d.value} value={d.value}>{d.label}</option>
              ))}
            </select>
          </div>
        </Field>

        <Field label="Número de documento" required error={errors?.numero_documento}>
          <InputStyled error={errors?.numero_documento}>
            {/* ID icon */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(31,47,87,0.4)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="5" width="20" height="14" rx="2"/>
              <path d="M16 10h2M16 14h2M7 10h4M7 14h3"/>
            </svg>
            <input
              name="numero_documento"
              type="text"
              inputMode="numeric"
              value={formData.numero_documento}
              onChange={e => {
                const val = e.target.value.replace(/\D/g, '').slice(0, docConfig.maxLen)
                onChange({ target: { name: 'numero_documento', value: val } })
              }}
              placeholder={formData.tipo_documento === 'DNI' ? '12345678' : 'Número'}
              className="flex-1 outline-none text-sm bg-transparent min-w-0"
              style={{ color: '#1F2F57' }}
            />
            {isDocValid && (
              <span
                className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold shrink-0"
                style={{ background: 'rgba(30,179,178,0.12)', color: '#1EB3B2' }}
              >
                <Check size={11} strokeWidth={3} />
                RENIEC
              </span>
            )}
          </InputStyled>
        </Field>
      </div>

      {/* Nombre completo */}
      <Field label="Nombre completo" required error={errors?.nombre_completo} hint="Lo puedes corregir en cualquier momento.">
        <InputStyled error={errors?.nombre_completo}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(31,47,87,0.4)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
          </svg>
          <input
            name="nombre_completo"
            type="text"
            value={formData.nombre_completo}
            onChange={onChange}
            placeholder="Escribe tu nombre completo"
            className="flex-1 outline-none text-sm bg-transparent"
            style={{ color: '#1F2F57' }}
          />
        </InputStyled>
      </Field>

      {/* Teléfono */}
      <Field label="Teléfono (WhatsApp)" required error={errors?.telefono} hint="Te avisaremos por aquí cuando te acepten en un negocio.">
        <InputStyled error={errors?.telefono}>
          <Phone size={16} style={{ color: 'rgba(31,47,87,0.4)', flexShrink: 0 }} />
          <span className="text-sm font-bold shrink-0" style={{ color: '#1F2F57' }}>+51</span>
          <div className="w-px h-5 shrink-0" style={{ background: 'rgba(31,47,87,0.2)' }} />
          <input
            name="telefono"
            type="tel"
            inputMode="numeric"
            value={formData.telefono}
            onChange={e => {
              const val = e.target.value.replace(/\D/g, '').slice(0, 9)
              onChange({ target: { name: 'telefono', value: val } })
            }}
            placeholder="987 654 321"
            className="flex-1 outline-none text-sm bg-transparent"
            style={{ color: '#1F2F57' }}
          />
        </InputStyled>
      </Field>
    </div>
  )
}
