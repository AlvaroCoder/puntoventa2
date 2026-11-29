'use client'
import React, { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { toast } from 'react-toastify'
import { ChevronRight, RefreshCw, Warehouse } from 'lucide-react'
import SwitcherLoader from '@/shared/components/SwitcherLoader'

const TIPO_ALMACEN = ['VITRINA', 'PRINCIPAL', 'DEPOSITO', 'TRANSITO', 'VIRTUAL']
const TIPO_LABEL = {
    VITRINA:   { label: 'Vitrina',    desc: 'Espacio de exhibición al cliente'      },
    PRINCIPAL: { label: 'Principal',  desc: 'Almacén central de la tienda'          },
    DEPOSITO:  { label: 'Depósito',   desc: 'Zona de almacenamiento secundario'     },
    TRANSITO:  { label: 'Tránsito',   desc: 'Mercancía en movimiento entre tiendas' },
    VIRTUAL:   { label: 'Virtual',    desc: 'Almacén lógico sin ubicación física'   },
}

const BASE_INPUT = { border: '1px solid rgba(31,47,87,0.18)', color: '#1F2F57', background: '#fff' }
const onFocus = e => { e.target.style.borderColor = '#3960A9'; e.target.style.boxShadow = '0 0 0 3px rgba(57,96,169,0.1)' }
const onBlur  = e => { e.target.style.borderColor = 'rgba(31,47,87,0.18)'; e.target.style.boxShadow = 'none' }

function generarCodigo(nombre) {
    const prefix = (nombre ?? '').trim().slice(0, 3).toUpperCase().replace(/\s/g, '') || 'ALM'
    const num    = String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')
    return `${prefix}-${num}`
}

function LabelRow({ label, hint, children }) {
    return (
        <div className="grid items-start gap-6" style={{ gridTemplateColumns: '160px 1fr' }}>
            <div className="pt-2.5">
                <p className="text-sm font-semibold" style={{ color: '#1F2F57' }}>{label}</p>
                {hint && <p className="text-[11px] mt-0.5" style={{ color: 'rgba(31,47,87,0.4)' }}>{hint}</p>}
            </div>
            <div className="min-w-0">{children}</div>
        </div>
    )
}

export default function Page() {
    const router      = useRouter()
    const { id }      = useParams()
    const [form, setForm] = useState({ nombre: '', codigo: '', tipo: 'PRINCIPAL', descripcion: '' })
    const [tiendaNombre, setTiendaNombre] = useState('')
    const [loadingData, setLoadingData]   = useState(true)
    const [saving,      setSaving]        = useState(false)
    const [errors,      setErrors]        = useState({})

    // Cargar datos del almacén
    useEffect(() => {
        if (!id) return
        async function fetchAlmacen() {
            try {
                const res  = await fetch(`/api/almacenes/${id}`)
                const json = await res.json()
                const a    = json?.data ?? json
                if (!a || !a.nombre) {
                    toast.error('Almacén no encontrado')
                    router.push('/dashboard/inventario/almacenes')
                    return
                }
                setForm({
                    nombre:      a.nombre      ?? '',
                    codigo:      a.codigo      ?? '',
                    tipo:        a.tipo        ?? 'PRINCIPAL',
                    descripcion: a.descripcion ?? '',
                })
                setTiendaNombre(a.tienda?.nombre ?? '')
            } catch {
                toast.error('Error al cargar el almacén')
                router.push('/dashboard/inventario/almacenes')
            } finally {
                setLoadingData(false)
            }
        }
        fetchAlmacen()
    }, [id, router])

    const set = (k, v) => {
        setForm(p => ({ ...p, [k]: v }))
        if (errors[k]) setErrors(p => { const n = { ...p }; delete n[k]; return n })
    }

    const handleSave = async () => {
        const newErrors = {}
        if (!form.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio'
        if (Object.keys(newErrors).length) { setErrors(newErrors); return }

        setSaving(true)
        try {
            const res = await fetch(`/api/almacenes/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nombre:      form.nombre.trim(),
                    codigo:      form.codigo.trim(),
                    tipo:        form.tipo,
                    ...(form.descripcion.trim() && { descripcion: form.descripcion.trim() }),
                }),
            })
            const json = await res.json()
            if (!res.ok) {
                toast.error(json?.message || 'Error al guardar')
                return
            }
            toast.success('Almacén actualizado')
            router.push('/dashboard/inventario/almacenes')
        } catch {
            toast.error('Error inesperado al guardar')
        } finally {
            setSaving(false)
        }
    }

    if (loadingData) {
        return (
            <div className="min-h-screen bg-[#E1E7F0] flex items-center justify-center">
                <div className="flex items-center gap-3" style={{ color: 'rgba(31,47,87,0.5)' }}>
                    <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                    </svg>
                    <span className="text-sm">Cargando almacén...</span>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#E1E7F0]">

            {/* Top bar */}
            <div className="bg-white px-8 py-4" style={{ borderBottom: '0.5px solid rgba(31,47,87,0.1)' }}>
                <div className="flex items-center justify-between gap-4">
                    <nav className="flex items-center gap-1.5 text-xs" style={{ color: 'rgba(31,47,87,0.45)' }}>
                        <button onClick={() => router.push('/dashboard/inventario')} className="hover:underline hover:text-[#1F2F57]">
                            Inventario
                        </button>
                        <ChevronRight size={12} />
                        <button onClick={() => router.push('/dashboard/inventario/almacenes')} className="hover:underline hover:text-[#1F2F57]">
                            Almacenes
                        </button>
                        <ChevronRight size={12} />
                        <span className="font-semibold" style={{ color: '#1F2F57' }}>Editar almacén</span>
                    </nav>

                    <SwitcherLoader loading={saving}>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => router.push('/dashboard/inventario/almacenes')}
                                className="px-4 py-2 rounded-lg text-xs font-medium transition-colors hover:bg-gray-50"
                                style={{ border: '0.5px solid rgba(31,47,87,0.2)', color: '#1F2F57' }}
                            >
                                Cancelar
                            </button>
                            <button
                                type="button"
                                onClick={handleSave}
                                className="px-5 py-2 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90"
                                style={{ background: '#1F2F57' }}
                            >
                                Guardar cambios
                            </button>
                        </div>
                    </SwitcherLoader>
                </div>
            </div>

            {/* Content */}
            <div className="px-8 py-6 max-w-3xl mx-auto w-full flex flex-col gap-4">

                {/* Tienda (read-only) */}
                {tiendaNombre && (
                    <div className="bg-white rounded-xl" style={{ border: '0.5px solid rgba(31,47,87,0.12)' }}>
                        <div className="px-8 py-5">
                            <LabelRow label="Tienda" hint="Tienda a la que pertenece este almacén">
                                <div
                                    className="h-9 px-3 rounded-lg flex items-center text-sm"
                                    style={{ border: '1px solid rgba(31,47,87,0.12)', background: 'rgba(31,47,87,0.03)', color: '#1F2F57' }}
                                >
                                    {tiendaNombre}
                                </div>
                            </LabelRow>
                        </div>
                    </div>
                )}

                {/* Almacén form */}
                <div className="bg-white rounded-xl" style={{ border: '0.5px solid rgba(31,47,87,0.12)' }}>
                    <div
                        className="flex items-center gap-2 px-8 py-4"
                        style={{ borderBottom: '0.5px solid rgba(31,47,87,0.07)' }}
                    >
                        <Warehouse size={14} style={{ color: 'rgba(31,47,87,0.4)' }} />
                        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'rgba(31,47,87,0.4)' }}>
                            Datos del almacén
                        </p>
                    </div>

                    <div className="px-8 py-6 flex flex-col gap-5">

                        {/* Nombre + Código */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: 'rgba(31,47,87,0.45)' }}>
                                    Nombre <span style={{ color: '#C0392B' }}>*</span>
                                </label>
                                <input
                                    value={form.nombre}
                                    onChange={e => set('nombre', e.target.value)}
                                    placeholder="Ej: Vitrina principal"
                                    className="h-9 px-3 rounded-lg text-sm outline-none transition-all"
                                    style={{ ...BASE_INPUT, ...(errors.nombre ? { borderColor: '#C0392B' } : {}) }}
                                    onFocus={onFocus}
                                    onBlur={onBlur}
                                />
                                {errors.nombre && <p className="text-xs" style={{ color: '#C0392B' }}>{errors.nombre}</p>}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: 'rgba(31,47,87,0.45)' }}>
                                    Código
                                </label>
                                <div className="flex gap-1.5">
                                    <input
                                        value={form.codigo}
                                        onChange={e => set('codigo', e.target.value.toUpperCase())}
                                        placeholder="Ej: VIT-001"
                                        className="flex-1 h-9 px-3 rounded-lg text-sm outline-none transition-all min-w-0"
                                        style={BASE_INPUT}
                                        onFocus={onFocus}
                                        onBlur={onBlur}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => set('codigo', generarCodigo(form.nombre))}
                                        title="Regenerar código"
                                        className="h-9 w-9 rounded-lg flex items-center justify-center transition-colors hover:bg-[#E1E7F0] shrink-0"
                                        style={{ border: '1px solid rgba(31,47,87,0.18)' }}
                                    >
                                        <RefreshCw size={12} style={{ color: 'rgba(31,47,87,0.45)' }} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Tipo + Descripción */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: 'rgba(31,47,87,0.45)' }}>
                                    Tipo
                                </label>
                                <select
                                    value={form.tipo}
                                    onChange={e => set('tipo', e.target.value)}
                                    className="h-9 px-3 rounded-lg text-sm outline-none appearance-none transition-all"
                                    style={BASE_INPUT}
                                    onFocus={onFocus}
                                    onBlur={onBlur}
                                >
                                    {TIPO_ALMACEN.map(t => (
                                        <option key={t} value={t}>{TIPO_LABEL[t]?.label ?? t}</option>
                                    ))}
                                </select>
                                {form.tipo && (
                                    <p className="text-[11px]" style={{ color: 'rgba(31,47,87,0.4)' }}>
                                        {TIPO_LABEL[form.tipo]?.desc}
                                    </p>
                                )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: 'rgba(31,47,87,0.45)' }}>
                                    Descripción
                                </label>
                                <input
                                    value={form.descripcion}
                                    onChange={e => set('descripcion', e.target.value)}
                                    placeholder="Breve descripción (opcional)"
                                    className="h-9 px-3 rounded-lg text-sm outline-none transition-all"
                                    style={BASE_INPUT}
                                    onFocus={onFocus}
                                    onBlur={onBlur}
                                />
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    )
}
