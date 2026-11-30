import React, { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Warehouse, Store, Plus } from 'lucide-react'
import Link from 'next/link'
import AlmacenCard from './AlmacenCard'

// ─── Helper: extrae nombre de tienda sea string u objeto ────────────────────
function tiendaNombre(almacen) {
    if (!almacen?.tienda) return 'Sin tienda'
    if (typeof almacen.tienda === 'string') return almacen.tienda
    return almacen.tienda?.nombre ?? 'Sin tienda'
}

// ─── Tarjeta de selección de tienda ─────────────────────────────────────────
function TiendaCard({ nombre, count, selected, onClick }) {
    const initials = nombre.trim().slice(0, 2).toUpperCase()
    return (
        <button
            type="button"
            onClick={onClick}
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all text-left"
            style={{
                background:  selected ? '#1F2F57' : '#fff',
                border:      selected ? '2px solid #1F2F57' : '0.5px solid rgba(31,47,87,0.15)',
                boxShadow:   selected ? '0 4px 14px rgba(31,47,87,0.2)' : 'none',
                minWidth:    160,
            }}
        >
            <div
                className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 text-xs font-extrabold"
                style={{
                    background: selected ? 'rgba(255,255,255,0.15)' : 'rgba(31,47,87,0.07)',
                    color:      selected ? '#fff' : '#1F2F57',
                }}
            >
                {initials}
            </div>

            <div className="min-w-0 flex-1">
                <p className="text-sm font-bold truncate leading-tight" style={{ color: selected ? '#fff' : '#1F2F57' }}>
                    {nombre}
                </p>
                <p className="text-[11px] mt-0.5" style={{ color: selected ? 'rgba(255,255,255,0.6)' : 'rgba(31,47,87,0.45)' }}>
                    {count} almacén{count !== 1 ? 'es' : ''}
                </p>
            </div>

            <div
                className="w-5 h-5 rounded-full shrink-0 flex items-center justify-center transition-all"
                style={{
                    border:     `2px solid ${selected ? 'rgba(255,255,255,0.5)' : 'rgba(31,47,87,0.2)'}`,
                    background: 'transparent',
                }}
            >
                {selected && <div className="w-2 h-2 rounded-full bg-white" />}
            </div>
        </button>
    )
}

// ─── Skeleton ────────────────────────────────────────────────────────────────
function Skeleton() {
    return (
        <div className="px-8 py-6 flex flex-col gap-6 max-w-6xl mx-auto w-full">
            <div className="flex gap-3 flex-wrap">
                {[1, 2, 3].map(i => (
                    <div key={i} className="h-16 w-44 rounded-xl animate-pulse" style={{ background: 'rgba(31,47,87,0.07)' }} />
                ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map(i => (
                    <div key={i} className="h-24 rounded-xl animate-pulse" style={{ background: 'rgba(31,47,87,0.07)' }} />
                ))}
            </div>
        </div>
    )
}

// ─── Empty state ─────────────────────────────────────────────────────────────
function EmptyState() {
    return (
        <div className="px-8 py-6 max-w-6xl mx-auto w-full">
            <div
                className="bg-white rounded-2xl flex flex-col items-center py-20 gap-5"
                style={{ border: '0.5px solid rgba(31,47,87,0.12)' }}
            >
                <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{ background: 'rgba(31,47,87,0.06)' }}
                >
                    <Store size={28} style={{ color: 'rgba(31,47,87,0.3)' }} />
                </div>

                <div className="text-center px-8">
                    <p className="text-sm font-bold" style={{ color: '#1F2F57' }}>
                        No tienes tiendas con almacenes
                    </p>
                    <p className="text-xs mt-1.5 max-w-xs mx-auto leading-relaxed" style={{ color: 'rgba(31,47,87,0.5)' }}>
                        Para registrar productos en lote necesitas al menos una tienda.
                        Cada tienda se crea con un almacén por defecto.
                    </p>
                </div>

                <Link
                    href="/dashboard/inventario/tienda/create"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white transition-opacity hover:opacity-90"
                    style={{ background: '#1F2F57' }}
                >
                    <Plus size={13} />
                    Crear primera tienda
                </Link>
            </div>
        </div>
    )
}

// ─── MAIN ────────────────────────────────────────────────────────────────────
export default function StepperProduct1({
    almacenes,
    tiendaSeleccionada,
    setTiendaSeleccionada,
    almacenSeleccionado,
    setAlmacenSel,
    loading,
}) {
    const grupos = useMemo(() => {
        if (!almacenes) return {}
        return almacenes.reduce((acc, a) => {
            const key = tiendaNombre(a)
            if (!acc[key]) acc[key] = []
            acc[key].push(a)
            return acc
        }, {})
    }, [almacenes])

    const tiendas = Object.keys(grupos)
    const almacenesActuales = tiendaSeleccionada ? (grupos[tiendaSeleccionada] ?? []) : []

    if (loading) return <Skeleton />
    if (tiendas.length === 0) return <EmptyState />

    return (
        <div className="px-8 py-6 flex flex-col gap-7 max-w-6xl mx-auto w-full">

            <div>
                <h2 className="text-base font-semibold" style={{ color: '#1F2F57' }}>
                    ¿A qué almacén ingresarán los productos?
                </h2>
                <p className="text-xs mt-1" style={{ color: 'rgba(31,47,87,0.55)' }}>
                    Selecciona la tienda y luego el almacén de destino para este lote.
                </p>
            </div>

            {/* ── Tiendas ── */}
            <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest mb-3" style={{ color: 'rgba(31,47,87,0.4)' }}>
                    Tienda
                </p>
                <div className="flex flex-wrap gap-3">
                    {tiendas.map(nombre => (
                        <TiendaCard
                            key={nombre}
                            nombre={nombre}
                            count={grupos[nombre].length}
                            selected={tiendaSeleccionada === nombre}
                            onClick={() => {
                                setTiendaSeleccionada(nombre)
                                const primero = grupos[nombre][0]
                                if (primero) setAlmacenSel(primero)
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* ── Almacenes de la tienda seleccionada ── */}
            <AnimatePresence mode="wait">
                {tiendaSeleccionada && (
                    <motion.div
                        key={tiendaSeleccionada}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                    >
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: 'rgba(31,47,87,0.4)' }}>
                                Almacén — {tiendaSeleccionada}
                            </p>
                            <span className="text-[11px]" style={{ color: 'rgba(31,47,87,0.4)' }}>
                                {almacenesActuales.length} disponible{almacenesActuales.length !== 1 ? 's' : ''}
                            </span>
                        </div>

                        {almacenesActuales.length === 0 ? (
                            <div
                                className="bg-white rounded-xl flex items-center justify-center py-12 gap-3"
                                style={{ border: '0.5px solid rgba(31,47,87,0.1)' }}
                            >
                                <Warehouse size={18} style={{ color: 'rgba(31,47,87,0.25)' }} />
                                <p className="text-xs" style={{ color: 'rgba(31,47,87,0.4)' }}>
                                    Esta tienda no tiene almacenes registrados
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {almacenesActuales.map(alm => (
                                    <AlmacenCard
                                        key={alm.id}
                                        almacen={alm}
                                        selected={almacenSeleccionado?.id === alm.id}
                                        onSelect={() => setAlmacenSel(alm)}
                                    />
                                ))}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    )
}
