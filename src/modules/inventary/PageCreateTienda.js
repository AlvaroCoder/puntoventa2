'use client'
import React, { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { ChevronRight, RefreshCcw, MapPin, Loader2, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import Field from '@/shared/components/Field'
import InputFillable from '@/shared/components/InputFillable'
import SwitcherLoader from '@/shared/components/SwitcherLoader'
import ButtonLinkSimple from '@/shared/components/ButtonLinkSimple'
import SearchableSelect from '@/shared/components/Selectables/SearchableSelect'
import { BASE_INPUT_STYLE } from '@/shared/constants/Inventary'

function DireccionInput({ value, onChange }) {
    const [query,       setQuery]       = useState(value ?? '')
    const [sugerencias, setSugerencias] = useState([])
    const [abierto,     setAbierto]     = useState(false)
    const [buscando,    setBuscando]    = useState(false)
    const [ubicando,    setUbicando]    = useState(false)
    const ref   = useRef(null)
    const timer = useRef(null)

    useEffect(() => { setQuery(value ?? '') }, [value])

    useEffect(() => {
        clearTimeout(timer.current)
        if (query.length < 3) { setSugerencias([]); setAbierto(false); return }
        timer.current = setTimeout(async () => {
            setBuscando(true)
            try {
                const res  = await fetch(
                    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=pe&limit=5&addressdetails=1`,
                    { headers: { 'Accept-Language': 'es' } }
                )
                const data = await res.json()
                setSugerencias(Array.isArray(data) ? data : [])
                setAbierto(Array.isArray(data) && data.length > 0)
            } catch { /* network silent fail */ }
            finally { setBuscando(false) }
        }, 420)
        return () => clearTimeout(timer.current)
    }, [query])

    useEffect(() => {
        const handler = e => { if (ref.current && !ref.current.contains(e.target)) setAbierto(false) }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [])

    const seleccionar = (item) => {
        setQuery(item.display_name)
        onChange(item.display_name)
        setAbierto(false)
        setSugerencias([])
    }

    const handleUbicar = () => {
        if (!navigator.geolocation) { toast.warning('Tu navegador no soporta geolocalización'); return }
        setUbicando(true)
        navigator.geolocation.getCurrentPosition(
            async ({ coords }) => {
                try {
                    const res  = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}`,
                        { headers: { 'Accept-Language': 'es' } }
                    )
                    const data = await res.json()
                    const dir  = data.display_name ?? ''
                    setQuery(dir)
                    onChange(dir)
                } catch { toast.error('No se pudo obtener la dirección') }
                finally { setUbicando(false) }
            },
            () => { toast.warning('Permiso de ubicación denegado'); setUbicando(false) }
        )
    }

    const onInputChange = e => { setQuery(e.target.value); onChange(e.target.value) }

    return (
        <div ref={ref} className="relative w-full">
            <div className="flex gap-2 w-full">
                <input
                    value={query}
                    onChange={onInputChange}
                    placeholder="Ej: Av. Javier Prado 123, Lima"
                    className="flex-1 h-10 px-3.5 rounded-xl text-sm outline-none transition-all"
                    style={BASE_INPUT_STYLE}
                    onFocus={() => sugerencias.length > 0 && setAbierto(true)}
                    autoComplete="off"
                />
                <button
                    type="button"
                    onClick={handleUbicar}
                    disabled={ubicando}
                    title="Usar mi ubicación actual"
                    className="h-10 w-10 rounded-xl flex items-center justify-center transition-colors hover:bg-[#E1E7F0] shrink-0 disabled:opacity-50"
                    style={{ border: '1px solid rgba(31,47,87,0.18)' }}
                >
                    {ubicando
                        ? <Loader2 size={14} className="animate-spin" style={{ color: 'rgba(31,47,87,0.45)' }} />
                        : <MapPin size={14} style={{ color: '#198E7B' }} />
                    }
                </button>
            </div>

            {buscando && query.length >= 3 && (
                <p className="text-[11px] mt-1" style={{ color: 'rgba(31,47,87,0.4)' }}>Buscando...</p>
            )}

            {abierto && sugerencias.length > 0 && (
                <div
                    className="absolute z-50 w-full mt-1 bg-white rounded-xl shadow-xl overflow-hidden"
                    style={{ border: '0.5px solid rgba(31,47,87,0.12)', maxHeight: 220 }}
                >
                    <div className="overflow-y-auto" style={{ maxHeight: 220 }}>
                        {sugerencias.map((s, i) => (
                            <button
                                key={i}
                                type="button"
                                onClick={() => seleccionar(s)}
                                className="w-full text-left px-4 py-2.5 text-xs transition-colors hover:bg-[#E1E7F0]"
                                style={{ color: '#1F2F57', borderBottom: i < sugerencias.length - 1 ? '0.5px solid rgba(31,47,87,0.07)' : 'none' }}
                            >
                                {s.display_name}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

// ─── Responsable ─────────────────────────────────────────────────────────────
function ResponsableField({ value, onChange, trabajadores }) {
    if (trabajadores === null) {
        // loading
        return (
            <div className="h-10 rounded-xl flex items-center px-3.5 gap-2" style={BASE_INPUT_STYLE}>
                <Loader2 size={13} className="animate-spin" style={{ color: 'rgba(31,47,87,0.4)' }} />
                <span className="text-sm" style={{ color: 'rgba(31,47,87,0.38)' }}>Cargando equipo...</span>
            </div>
        )
    }
    if (trabajadores.length === 0) {
        return (
            <div
                className="flex items-start gap-3 px-4 py-3 rounded-xl"
                style={{ background: 'rgba(255,130,30,0.07)', border: '1px solid rgba(255,130,30,0.25)' }}
            >
                <AlertCircle size={14} className="mt-0.5 shrink-0" style={{ color: '#FF821E' }} />
                <div>
                    <p className="text-xs" style={{ color: '#1F2F57' }}>No tienes trabajadores registrados.</p>
                    <Link
                        href="/dashboard/trabajadores"
                        className="text-xs font-semibold transition-opacity hover:opacity-70"
                        style={{ color: '#3960A9' }}
                    >
                        Ir a crear trabajador →
                    </Link>
                </div>
            </div>
        )
    }
    return (
        <SearchableSelect
            value={value}
            onChange={onChange}
            options={trabajadores}
            labelKey="nombre_completo"
            valueKey="id"
            placeholder="Selecciona el responsable"
        />
    )
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function PageCreateTienda({
    loading,
    form,
    set,
    trabajadores,
    handleCodigoChange,
    handleRegenerar,
    handleSubmit,
}) {
    const router        = useRouter()
    const [nombreFocused, setNombreFocused] = useState(false)

    const onFocus = e => { e.target.style.borderColor = '#3960A9'; e.target.style.boxShadow = '0 0 0 3px rgba(57,96,169,0.1)' }
    const onBlur  = e => { e.target.style.borderColor = 'rgba(31,47,87,0.18)'; e.target.style.boxShadow = 'none' }

    return (
        <div className="min-h-screen bg-[#E1E7F0]">

            {/* Top bar */}
            <div className="bg-white px-8 py-4" style={{ borderBottom: '0.5px solid rgba(31,47,87,0.1)' }}>
                <div className="flex items-center justify-between gap-4">
                    <nav className="flex items-center gap-1.5 text-xs" style={{ color: 'rgba(31,47,87,0.45)' }}>
                        <ButtonLinkSimple href="/dashboard/inventario">Inventario</ButtonLinkSimple>
                        <ChevronRight size={12} />
                        <ButtonLinkSimple href="/dashboard/inventario/tienda">Tiendas</ButtonLinkSimple>
                        <ChevronRight size={12} />
                        <span className="font-semibold" style={{ color: '#1F2F57' }}>
                            {form.nombre || 'Nueva tienda'}
                        </span>
                    </nav>

                    <SwitcherLoader loading={loading}>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => router.push('/dashboard/inventario/tienda')}
                                className="px-4 py-2 rounded-lg text-xs font-medium transition-colors hover:bg-gray-50"
                                style={{ border: '0.5px solid rgba(31,47,87,0.2)', color: '#1F2F57' }}
                            >
                                Cancelar
                            </button>
                            <button
                                type="button"
                                onClick={handleSubmit}
                                className="px-5 py-2 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90"
                                style={{ background: '#1F2F57' }}
                            >
                                Guardar
                            </button>
                        </div>
                    </SwitcherLoader>
                </div>
            </div>

            {/* Content */}
            <div className="px-8 py-6 max-w-3xl mx-auto w-full flex flex-col gap-4">
                <div className="bg-white rounded-xl" style={{ border: '0.5px solid rgba(31,47,87,0.12)' }}>
                    <div className="px-8 py-7 flex flex-col gap-7">

                        {/* Nombre grande */}
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'rgba(31,47,87,0.4)' }}>
                                Tienda
                            </p>
                            <InputFillable
                                value={form.nombre}
                                keyValue="nombre"
                                set={set}
                                onFocus={() => setNombreFocused(true)}
                                onBlur={() => setNombreFocused(false)}
                                placeholder="Nombre de la tienda"
                                nombreFocused={nombreFocused}
                            />
                        </div>

                        <div className="flex flex-col gap-5">

                            {/* Código */}
                            <Field label="Código" required hint="Identificador único — se genera automáticamente">
                                <div className="flex items-center gap-2">
                                    <input
                                        value={form.codigo}
                                        onChange={e => handleCodigoChange(e.target.value)}
                                        placeholder="Ej: TDA-0001"
                                        className="flex-1 h-10 px-3.5 rounded-xl text-sm outline-none transition-all"
                                        style={BASE_INPUT_STYLE}
                                        onFocus={onFocus}
                                        onBlur={onBlur}
                                    />
                                    <button
                                        type="button"
                                        onClick={handleRegenerar}
                                        title="Regenerar código"
                                        className="h-10 w-10 rounded-xl flex items-center justify-center transition-colors hover:bg-[#E1E7F0] shrink-0"
                                        style={{ border: '1px solid rgba(31,47,87,0.18)' }}
                                    >
                                        <RefreshCcw size={13} style={{ color: 'rgba(31,47,87,0.45)' }} />
                                    </button>
                                </div>
                            </Field>

                            {/* Responsable */}
                            <Field label="Responsable" hint="Trabajador encargado de la tienda">
                                <ResponsableField
                                    value={form.responsable_id}
                                    onChange={v => set('responsable_id', v)}
                                    trabajadores={trabajadores}
                                />
                            </Field>

                            {/* Teléfono */}
                            <Field label="Teléfono" hint="Número de contacto">
                                <input
                                    value={form.telefono}
                                    onChange={e => set('telefono', e.target.value)}
                                    placeholder="Ej: 987 654 321"
                                    className="w-full h-10 px-3.5 rounded-xl text-sm outline-none transition-all"
                                    style={BASE_INPUT_STYLE}
                                    onFocus={onFocus}
                                    onBlur={onBlur}
                                />
                            </Field>

                            {/* Dirección con autocompletado */}
                            <Field label="Dirección" hint="Escribe o presiona el pin para ubicarte">
                                <DireccionInput
                                    value={form.direccion}
                                    onChange={v => set('direccion', v)}
                                />
                            </Field>

                            {/* Fecha apertura */}
                            <Field label="Fecha apertura" hint="Fecha en que inició operaciones">
                                <input
                                    type="date"
                                    value={form.fecha_apertura}
                                    onChange={e => set('fecha_apertura', e.target.value)}
                                    className="w-full h-10 px-3.5 rounded-xl text-sm outline-none transition-all"
                                    style={BASE_INPUT_STYLE}
                                    onFocus={onFocus}
                                    onBlur={onBlur}
                                />
                            </Field>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
