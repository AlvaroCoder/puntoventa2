'use client'
import React, { useState, useEffect, useRef } from 'react'
import { Building2, Store, Phone, MapPin, Image as ImageIcon, Check, Loader2 } from 'lucide-react'
import Field from '@/shared/components/Field'
import CustomSelect from '@/shared/components/Selectables/CustomSelect'
import { validarRucEmpresa } from '@/Connections/empresa'
import { fetchWithAuthFormData } from '@/lib/fetchwithAuth'

const MONEDAS = [
    { id: 'PEN', nombre: 'PEN · Sol peruano' },
    { id: 'USD', nombre: 'USD · Dólar americano' },
    { id: 'EUR', nombre: 'EUR · Euro' },
]

const SPRING_BASE = process.env.NEXT_PUBLIC_API_TRANSACCIONAL_URL ?? 'http://localhost:8085'

function InputRow({ icon: Icon, children, error }) {
    return (
        <div
            className="flex items-center gap-3 px-4 rounded-xl h-12 w-full"
            style={{
                border: error ? '1.5px solid #EF4444' : '1.5px solid rgba(31,47,87,0.18)',
                background: '#fff',
            }}
        >
            {Icon && <Icon size={15} style={{ color: 'rgba(31,47,87,0.4)', flexShrink: 0 }} />}
            {children}
        </div>
    )
}

export default function StepDatosNegocio({ formData, onChange, errors, rubroNombre }) {
    const [rucStatus, setRucStatus] = useState(null) // 'found' | 'taken' | 'checking' | null
    const rucTimer = useRef(null)

    const [logoFile,     setLogoFile]     = useState(null)
    const [logoPreview,  setLogoPreview]  = useState(null)
    const [logoUploading, setLogoUploading] = useState(false)
    const fileInputRef = useRef(null)

    // RUC validation debounce
    useEffect(() => {
        const ruc = formData.ruc
        if (ruc.length !== 11) { setRucStatus(null); return }
        setRucStatus('checking')
        clearTimeout(rucTimer.current)
        rucTimer.current = setTimeout(async () => {
            const res = await validarRucEmpresa(ruc)
            if (!res.ok) { setRucStatus(null); return }
            setRucStatus(res.data?.disponible ? 'found' : 'taken')
            if (!res.data?.disponible) {
                onChange({ target: { name: '_rucError', value: 'Ya existe una empresa con ese RUC' } })
            } else {
                onChange({ target: { name: '_rucError', value: '' } })
            }
        }, 600)
        return () => clearTimeout(rucTimer.current)
    }, [formData.ruc]) // eslint-disable-line react-hooks/exhaustive-deps

    const handleFileChange = async (e) => {
        const file = e.target.files?.[0]
        if (!file) return
        setLogoFile(file)
        setLogoPreview(URL.createObjectURL(file))

        setLogoUploading(true)
        const fd = new FormData()
        fd.append('file', file)
        try {
            const res = await fetchWithAuthFormData(`${SPRING_BASE}/api/imagenes/subir`, { method: 'POST', body: fd }, 'spring')
            if (res.ok) {
                const url = res.data?.url ?? res.data
                onChange({ target: { name: 'logo_url', value: url } })
            }
        } catch {}
        setLogoUploading(false)
    }

    return (
        <div className="px-8 pb-2 flex flex-col gap-5">
            <div className="flex items-start justify-between">
                <div>
                    <h2 className="text-3xl font-extrabold" style={{ color: '#1F2F57' }}>Datos de tu negocio</h2>
                    <p className="text-sm mt-1" style={{ color: 'rgba(31,47,87,0.5)' }}>
                        Empieza por el RUC: traemos el resto desde SUNAT.
                    </p>
                </div>
                {rubroNombre && (
                    <div
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 mt-1"
                        style={{ background: 'rgba(31,47,87,0.07)', color: '#1F2F57' }}
                    >
                        🏷 {rubroNombre}
                        <button
                            type="button"
                            className="font-semibold ml-1 hover:underline"
                            style={{ color: '#1EB3B2' }}
                            onClick={() => onChange({ target: { name: '_goBack', value: true } })}
                        >
                            cambiar
                        </button>
                    </div>
                )}
            </div>

            {/* RUC + Moneda */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="RUC" error={errors?.ruc || (rucStatus === 'taken' ? 'Ya existe una empresa con ese RUC' : undefined)}>
                    <div className="relative">
                        <InputRow icon={Building2} error={errors?.ruc || rucStatus === 'taken'}>
                            <input
                                name="ruc"
                                type="text"
                                value={formData.ruc}
                                onChange={e => {
                                    const v = e.target.value.replace(/\D/g, '').slice(0, 11)
                                    onChange({ target: { name: 'ruc', value: v } })
                                }}
                                placeholder="20601234567"
                                maxLength={11}
                                className="flex-1 outline-none text-sm bg-transparent min-w-0"
                                style={{ color: '#1F2F57' }}
                            />
                        </InputRow>
                        {rucStatus === 'checking' && (
                            <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                <Loader2 size={14} className="animate-spin" style={{ color: 'rgba(31,47,87,0.4)' }} />
                            </div>
                        )}
                        {rucStatus === 'found' && (
                            <div
                                className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold text-white"
                                style={{ background: '#1F2F57' }}
                            >
                                <Check size={11} strokeWidth={3} /> Encontrado
                            </div>
                        )}
                    </div>
                </Field>

                <Field label="Moneda base" required>
                    <CustomSelect
                        value={formData.moneda_base}
                        onChange={v => onChange({ target: { name: 'moneda_base', value: v } })}
                        options={MONEDAS}
                        valueKey="id"
                        labelKey="nombre"
                    />
                </Field>
            </div>

            {/* Nombre empresa */}
            <Field label="Nombre de la empresa (razón social)" error={errors?.nombre_empresa}>
                <InputRow icon={Building2} error={errors?.nombre_empresa}>
                    <input
                        name="nombre_empresa"
                        type="text"
                        value={formData.nombre_empresa}
                        onChange={onChange}
                        placeholder="BODEGA ANA S.A.C."
                        className="flex-1 outline-none text-sm bg-transparent"
                        style={{ color: '#1F2F57' }}
                    />
                </InputRow>
            </Field>

            {/* Nombre comercial */}
            <Field label="Nombre comercial" required error={errors?.nombre_comercial}>
                <InputRow icon={Store} error={errors?.nombre_comercial}>
                    <input
                        name="nombre_comercial"
                        type="text"
                        value={formData.nombre_comercial}
                        onChange={onChange}
                        placeholder="Bodega Ana"
                        className="flex-1 outline-none text-sm bg-transparent"
                        style={{ color: '#1F2F57' }}
                    />
                </InputRow>
            </Field>

            {/* Teléfono */}
            <Field label="Teléfono" error={errors?.telefono}>
                <InputRow icon={Phone} error={errors?.telefono}>
                    <span className="text-sm font-medium pr-3 shrink-0" style={{ color: 'rgba(31,47,87,0.4)', borderRight: '1px solid rgba(31,47,87,0.12)' }}>
                        +51
                    </span>
                    <input
                        name="telefono"
                        type="text"
                        value={formData.telefono}
                        onChange={e => onChange({ target: { name: 'telefono', value: e.target.value.replace(/\D/g, '').slice(0, 9) } })}
                        placeholder="920 663 473"
                        className="flex-1 outline-none text-sm bg-transparent pl-3"
                        style={{ color: '#1F2F57' }}
                    />
                </InputRow>
            </Field>

            {/* Dirección */}
            <Field label="Dirección fiscal" error={errors?.direccion}>
                <InputRow icon={MapPin} error={errors?.direccion}>
                    <input
                        name="direccion"
                        type="text"
                        value={formData.direccion}
                        onChange={onChange}
                        placeholder="Av. Grau 123, Talara, Piura"
                        className="flex-1 outline-none text-sm bg-transparent"
                        style={{ color: '#1F2F57' }}
                    />
                </InputRow>
            </Field>

            {/* Logo */}
            <div>
                <p className="text-sm font-semibold mb-2" style={{ color: '#1F2F57' }}>
                    Logo <span className="font-normal text-xs" style={{ color: 'rgba(31,47,87,0.4)' }}>(opcional)</span>
                </p>
                <div
                    className="flex items-center gap-4 px-5 py-4 rounded-xl"
                    style={{ border: '1.5px dashed rgba(31,47,87,0.2)', background: '#fff' }}
                >
                    <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 overflow-hidden"
                        style={{ background: 'rgba(31,47,87,0.07)' }}
                    >
                        {logoPreview
                            ? <img src={logoPreview} alt="logo" className="w-full h-full object-cover" />
                            : <ImageIcon size={18} style={{ color: 'rgba(31,47,87,0.4)' }} />
                        }
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold" style={{ color: '#1F2F57' }}>
                            {logoFile ? logoFile.name : 'Sube tu logo'}
                        </p>
                        <p className="text-xs mt-0.5" style={{ color: 'rgba(31,47,87,0.4)' }}>
                            PNG o JPG, cuadrado, hasta 2 MB. Saldrá en tus boletas.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={logoUploading}
                        className="shrink-0 text-sm font-semibold px-4 py-2 rounded-lg border transition-colors hover:bg-gray-50 disabled:opacity-50"
                        style={{ color: '#1F2F57', borderColor: 'rgba(31,47,87,0.2)' }}
                    >
                        {logoUploading ? 'Subiendo…' : 'Elegir archivo'}
                    </button>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/jpg"
                        className="hidden"
                        onChange={handleFileChange}
                    />
                </div>
            </div>
        </div>
    )
}
