'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import {
    Search, X, ChevronRight, Wallet, AlertTriangle,
    CheckCircle2, Clock, RefreshCcw, Plus,
} from 'lucide-react'
import { toast } from 'react-toastify'

const NAVY  = '#1F2F57'
const BLUE  = '#3960A9'
const TEAL  = '#1EB3B2'
const AMBER = '#D97706'
const RED   = '#DC2626'
const GREEN = '#059669'

/* ─── helpers ─────────────────────────────────────────────────────────────── */

function fmt(n) {
    return `S/ ${Number(n || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`
}
function fmtDate(str) {
    if (!str) return '—'
    const d = new Date(Array.isArray(str) ? new Date(...str) : str)
    if (isNaN(d)) return '—'
    return d.toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' })
}
function initials(nombre = '') {
    return nombre.trim().split(/\s+/).slice(0, 2).map(w => w[0] ?? '').join('').toUpperCase()
}

const ESTADO_CONFIG = {
    ACTIVO:    { label: 'Activo',    color: BLUE,  bg: `${BLUE}14`,  Icon: Clock },
    VENCIDO:   { label: 'Vencido',   color: RED,   bg: '#FEE2E2',    Icon: AlertTriangle },
    CANCELADO: { label: 'Cancelado', color: GREEN, bg: '#D1FAE5',    Icon: CheckCircle2 },
}

const METODOS_PAGO = ['EFECTIVO', 'YAPE', 'TARJETA']

/* ─── service ─────────────────────────────────────────────────────────────── */

const creditosService = {
    async getAll() {
        const r = await fetch('/api/creditos')
        if (!r.ok) throw new Error('Error al cargar créditos')
        const data = await r.json()
        return Array.isArray(data) ? data : (data?.content ?? data?.data ?? [])
    },
    async getById(id) {
        const r = await fetch(`/api/creditos/${id}`)
        if (!r.ok) throw new Error('Error al cargar crédito')
        const data = await r.json()
        return data?.data ?? data
    },
    async registrarPago(id, { monto, metodoPago, observacion = '' }) {
        const r = await fetch(`/api/creditos/${id}/pagos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ monto: parseFloat(monto), metodoPago, observacion }),
        })
        const data = await r.json().catch(() => ({}))
        if (!r.ok || data?.error) throw new Error(data?.message || 'Error al registrar el pago')
        return data?.data ?? data
    },
}

/* ─── sub-components ──────────────────────────────────────────────────────── */

function EstadoBadge({ estado }) {
    const cfg = ESTADO_CONFIG[estado] ?? ESTADO_CONFIG.ACTIVO
    const { label, color, bg, Icon } = cfg
    return (
        <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold"
            style={{ background: bg, color }}>
            <Icon size={10} />
            {label}
        </span>
    )
}

function SkeletonCard() {
    return (
        <div className="rounded-xl border bg-white p-4 animate-pulse" style={{ borderColor: `${NAVY}14` }}>
            <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full" style={{ background: `${NAVY}0F` }} />
                <div className="flex-1 space-y-2">
                    <div className="h-3 rounded w-32" style={{ background: `${NAVY}0F` }} />
                    <div className="h-2.5 rounded w-20" style={{ background: `${NAVY}0A` }} />
                </div>
                <div className="h-5 w-16 rounded" style={{ background: `${NAVY}0A` }} />
            </div>
        </div>
    )
}

function PagoRow({ pago, i }) {
    const metodo = pago.metodoPago ?? pago.metodo_pago ?? '—'
    const monto  = pago.monto ?? pago.montoPagado ?? 0
    const fecha  = pago.fecha ?? pago.createdAt ?? pago.fechaPago ?? ''
    return (
        <div className="flex items-center justify-between py-2.5"
            style={{ borderBottom: `1px solid ${NAVY}08` }}>
            <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold"
                    style={{ background: `${TEAL}18`, color: TEAL }}>
                    {i + 1}
                </div>
                <div>
                    <p className="text-[13px] font-medium" style={{ color: NAVY }}>{fmt(monto)}</p>
                    <p className="text-[11px]" style={{ color: `${NAVY}60` }}>{metodo}</p>
                </div>
            </div>
            <div className="text-right">
                <p className="text-[12px]" style={{ color: `${NAVY}73` }}>{fmtDate(fecha)}</p>
                <div className="mt-0.5 flex items-center justify-end gap-1">
                    <CheckCircle2 size={10} style={{ color: GREEN }} />
                    <span className="text-[10px] font-medium" style={{ color: GREEN }}>Registrado</span>
                </div>
            </div>
        </div>
    )
}

/* ─── main component ──────────────────────────────────────────────────────── */

export default function PageCreditos() {
    const [creditos, setCreditos]       = useState([])
    const [loading, setLoading]         = useState(true)
    const [query, setQuery]             = useState('')
    const [selected, setSelected]       = useState(null)   // { ...credito, pagos: [] }
    const [loadingDetalle, setLoadingDetalle] = useState(false)
    const [panelOpen, setPanelOpen]     = useState(false)

    // form pago
    const [montoPago, setMontoPago]     = useState('')
    const [metodoPago, setMetodoPago]   = useState('EFECTIVO')
    const [observacion, setObservacion] = useState('')
    const [submitting, setSubmitting]   = useState(false)
    const montoRef = useRef(null)

    /* load list */
    const loadCreditos = useCallback(async () => {
        setLoading(true)
        try {
            const data = await creditosService.getAll()
            setCreditos(data)
        } catch (e) {
            toast.error(e.message)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => { loadCreditos() }, [loadCreditos])

    /* open detail */
    const openDetalle = async (credito) => {
        setPanelOpen(true)
        setSelected(credito)
        setMontoPago('')
        setObservacion('')
        setMetodoPago('EFECTIVO')
        setLoadingDetalle(true)
        try {
            const detalle = await creditosService.getById(credito.id)
            setSelected(detalle)
        } catch {
            /* use list data as fallback */
        } finally {
            setLoadingDetalle(false)
            setTimeout(() => montoRef.current?.focus(), 100)
        }
    }

    const closePanel = () => {
        setPanelOpen(false)
        setTimeout(() => setSelected(null), 300)
    }

    /* register payment */
    const handlePago = async () => {
        const monto = parseFloat(montoPago)
        if (!monto || monto <= 0) {
            toast.warning('Ingresa un monto válido')
            montoRef.current?.focus()
            return
        }
        const saldo = selected?.saldoPendiente ?? selected?.saldo_pendiente ?? 0
        if (monto > saldo + 0.01) {
            toast.warning(`El monto no puede superar el saldo pendiente (${fmt(saldo)})`)
            return
        }
        setSubmitting(true)
        try {
            await creditosService.registrarPago(selected.id, { monto, metodoPago, observacion })
            toast.success('Pago registrado correctamente')
            setMontoPago('')
            setObservacion('')
            // refresh detalle
            const detalle = await creditosService.getById(selected.id)
            setSelected(detalle)
            // refresh list
            loadCreditos()
        } catch (e) {
            toast.error(e.message)
        } finally {
            setSubmitting(false)
        }
    }

    /* filter */
    const filtered = creditos.filter(c => {
        if (!query.trim()) return true
        const q = query.toLowerCase()
        const nombre = (c.clienteNombre ?? c.cliente?.nombre ?? '').toLowerCase()
        return nombre.includes(q) || String(c.id).includes(q) || String(c.ventaId ?? '').includes(q)
    })

    /* summary */
    const totalDeuda   = creditos.reduce((s, c) => s + Number(c.saldoPendiente ?? c.saldo_pendiente ?? 0), 0)
    const totalVencido = creditos.filter(c => (c.estado ?? '').toUpperCase() === 'VENCIDO').length
    const totalActivos = creditos.filter(c => (c.estado ?? '').toUpperCase() !== 'CANCELADO').length

    /* ── render ── */
    const panoPagos  = selected?.pagos ?? selected?.historialPagos ?? []
    const saldo      = selected?.saldoPendiente ?? selected?.saldo_pendiente ?? 0
    const montoTotal = selected?.montoTotal ?? selected?.monto_total ?? 0
    const pagado     = montoTotal - saldo

    return (
        <div className="relative min-h-screen" style={{ background: '#F0F3F8' }}>
            <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-6">

                {/* ── Header ── */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="mb-1 flex items-center gap-2 text-[11px] font-semibold"
                            style={{ color: BLUE }}>
                            <Wallet size={13} /> VENTAS A CRÉDITO
                        </div>
                        <h1 className="text-[22px] font-extrabold tracking-tight" style={{ color: NAVY }}>
                            Créditos
                        </h1>
                        <p className="mt-0.5 text-[12px]" style={{ color: `${NAVY}73` }}>
                            Gestiona las deudas y registra pagos de tus clientes
                        </p>
                    </div>
                    <button onClick={loadCreditos} disabled={loading}
                        className="flex items-center gap-2 rounded-lg border px-3 py-2 text-[12px] font-semibold transition-opacity hover:opacity-80 disabled:opacity-40"
                        style={{ borderColor: `${NAVY}20`, color: `${NAVY}99` }}>
                        <RefreshCcw size={13} className={loading ? 'animate-spin' : ''} />
                        Actualizar
                    </button>
                </div>

                {/* ── Summary cards ── */}
                <div className="mb-6 grid grid-cols-3 gap-4">
                    {[
                        { label: 'Total en deuda', value: fmt(totalDeuda), color: NAVY },
                        { label: 'Créditos activos', value: totalActivos, color: BLUE },
                        { label: 'Vencidos', value: totalVencido, color: totalVencido > 0 ? RED : GREEN },
                    ].map((c, i) => (
                        <div key={i} className="rounded-xl border bg-white px-4 py-3.5 shadow-sm"
                            style={{ borderColor: `${NAVY}14` }}>
                            <p className="text-[11px] font-semibold uppercase tracking-wide"
                                style={{ color: `${NAVY}73` }}>{c.label}</p>
                            <p className="mt-1 text-[20px] font-extrabold" style={{ color: c.color }}>
                                {c.value}
                            </p>
                        </div>
                    ))}
                </div>

                {/* ── Search ── */}
                <div className="mb-4 flex items-center gap-3 rounded-xl border bg-white px-4 py-2.5 shadow-sm"
                    style={{ borderColor: `${NAVY}14` }}>
                    <Search size={16} style={{ color: `${NAVY}50`, flexShrink: 0 }} />
                    <input
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        placeholder="Buscar por nombre de cliente o N.º de venta..."
                        className="flex-1 bg-transparent text-[13px] outline-none"
                        style={{ color: NAVY }}
                    />
                    {query && (
                        <button onClick={() => setQuery('')}>
                            <X size={15} style={{ color: `${NAVY}50` }} />
                        </button>
                    )}
                </div>

                {/* ── List ── */}
                <div className="flex flex-col gap-2.5">
                    {loading
                        ? Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)
                        : !filtered.length
                            ? (
                                <div className="rounded-xl border bg-white py-14 text-center shadow-sm"
                                    style={{ borderColor: `${NAVY}14` }}>
                                    <Wallet size={30} style={{ color: `${NAVY}25`, margin: '0 auto 8px' }} />
                                    <p className="text-[13px]" style={{ color: `${NAVY}60` }}>
                                        {query ? 'Sin resultados para esa búsqueda' : 'No hay créditos registrados'}
                                    </p>
                                </div>
                            )
                            : filtered.map(credito => {
                                const nombre  = credito.clienteNombre ?? credito.cliente?.nombre ?? 'Cliente'
                                const saldoC  = Number(credito.saldoPendiente ?? credito.saldo_pendiente ?? 0)
                                const estado  = (credito.estado ?? 'ACTIVO').toUpperCase()
                                const esCancelado = estado === 'CANCELADO'
                                return (
                                    <button key={credito.id}
                                        onClick={() => openDetalle(credito)}
                                        className="flex w-full items-center gap-4 rounded-xl border bg-white px-4 py-3.5 text-left shadow-sm transition-shadow hover:shadow-md"
                                        style={{
                                            borderColor: `${NAVY}14`,
                                            borderLeft: estado === 'VENCIDO' ? `3px solid ${RED}` : `3px solid transparent`,
                                            opacity: esCancelado ? 0.6 : 1,
                                        }}>
                                        {/* avatar */}
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-white"
                                            style={{ background: estado === 'VENCIDO' ? RED : BLUE }}>
                                            {initials(nombre)}
                                        </div>
                                        {/* info */}
                                        <div className="flex-1 min-w-0">
                                            <p className="truncate text-[14px] font-semibold" style={{ color: NAVY }}>
                                                {nombre}
                                            </p>
                                            <p className="text-[11px]" style={{ color: `${NAVY}60` }}>
                                                Venta #{credito.ventaId ?? credito.id} ·{' '}
                                                {fmtDate(credito.fechaCreacion ?? credito.createdAt)}
                                            </p>
                                        </div>
                                        {/* saldo */}
                                        <div className="text-right shrink-0">
                                            <p className="text-[15px] font-bold" style={{ color: esCancelado ? GREEN : NAVY }}>
                                                {fmt(saldoC)}
                                            </p>
                                            <p className="text-[11px]" style={{ color: `${NAVY}60` }}>pendiente</p>
                                        </div>
                                        {/* badge */}
                                        <div className="shrink-0">
                                            <EstadoBadge estado={estado} />
                                        </div>
                                        <ChevronRight size={16} style={{ color: `${NAVY}40`, flexShrink: 0 }} />
                                    </button>
                                )
                            })}
                </div>
            </div>

            {/* ── Overlay ── */}
            {panelOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/30"
                    onClick={closePanel}
                    style={{ backdropFilter: 'blur(1px)' }}
                />
            )}

            {/* ── Detail panel (drawer) ── */}
            <div
                className="fixed inset-y-0 right-0 z-50 flex flex-col bg-white shadow-2xl transition-transform duration-300"
                style={{
                    width: 'min(420px, 100vw)',
                    transform: panelOpen ? 'translateX(0)' : 'translateX(100%)',
                    borderLeft: `1px solid ${NAVY}14`,
                }}
            >
                {selected && (
                    <>
                        {/* panel header */}
                        <div className="flex items-center justify-between border-b px-5 py-4"
                            style={{ borderColor: `${NAVY}12` }}>
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full text-[13px] font-bold text-white"
                                    style={{ background: (selected.estado ?? '').toUpperCase() === 'VENCIDO' ? RED : BLUE }}>
                                    {initials(selected.clienteNombre ?? selected.cliente?.nombre ?? '')}
                                </div>
                                <div>
                                    <p className="text-[14px] font-bold" style={{ color: NAVY }}>
                                        {selected.clienteNombre ?? selected.cliente?.nombre ?? 'Cliente'}
                                    </p>
                                    <p className="text-[11px]" style={{ color: `${NAVY}60` }}>
                                        Venta #{selected.ventaId ?? selected.id}
                                    </p>
                                </div>
                            </div>
                            <button onClick={closePanel}
                                className="rounded-lg p-1.5 transition-colors hover:bg-gray-100">
                                <X size={18} style={{ color: `${NAVY}73` }} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">

                            {/* balance summary */}
                            <div className="rounded-xl p-4" style={{ background: `${NAVY}06`, border: `1px solid ${NAVY}10` }}>
                                <div className="grid grid-cols-3 gap-2 text-center">
                                    {[
                                        { label: 'Total deuda', value: fmt(montoTotal), color: NAVY },
                                        { label: 'Pagado', value: fmt(pagado), color: GREEN },
                                        { label: 'Saldo', value: fmt(saldo), color: saldo > 0 ? (selected.estado === 'VENCIDO' ? RED : BLUE) : GREEN },
                                    ].map((item, i) => (
                                        <div key={i}>
                                            <p className="text-[10px] font-semibold uppercase tracking-wide"
                                                style={{ color: `${NAVY}60` }}>{item.label}</p>
                                            <p className="mt-0.5 text-[15px] font-extrabold" style={{ color: item.color }}>
                                                {item.value}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-3 flex justify-center">
                                    <EstadoBadge estado={(selected.estado ?? 'ACTIVO').toUpperCase()} />
                                </div>
                            </div>

                            {/* payment history */}
                            <div>
                                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide"
                                    style={{ color: `${NAVY}73` }}>
                                    Historial de pagos
                                </p>
                                {loadingDetalle
                                    ? <div className="space-y-2">
                                        {[1, 2].map(i => (
                                            <div key={i} className="h-10 animate-pulse rounded-lg"
                                                style={{ background: `${NAVY}08` }} />
                                        ))}
                                    </div>
                                    : !panoPagos.length
                                        ? (
                                            <div className="rounded-lg py-5 text-center"
                                                style={{ background: `${NAVY}04` }}>
                                                <p className="text-[12px]" style={{ color: `${NAVY}50` }}>
                                                    Sin pagos registrados aún
                                                </p>
                                            </div>
                                        )
                                        : panoPagos.map((pago, i) => (
                                            <PagoRow key={pago.id ?? i} pago={pago} i={i} />
                                        ))}
                            </div>

                            {/* register payment form */}
                            {saldo > 0.009 && (
                                <div className="rounded-xl border p-4" style={{ borderColor: `${NAVY}14`, background: '#FAFBFC' }}>
                                    <p className="mb-3 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wide"
                                        style={{ color: NAVY }}>
                                        <Plus size={13} /> Registrar pago
                                    </p>

                                    {/* monto */}
                                    <div className="mb-3">
                                        <label className="mb-1.5 block text-[11px] font-semibold"
                                            style={{ color: `${NAVY}73` }}>
                                            Monto a pagar
                                        </label>
                                        <div className="flex overflow-hidden rounded-lg border"
                                            style={{ borderColor: `${NAVY}30` }}>
                                            <span className="flex items-center bg-white px-3 text-[13px] font-bold"
                                                style={{ color: NAVY, borderRight: `1px solid ${NAVY}20` }}>
                                                S/
                                            </span>
                                            <input
                                                ref={montoRef}
                                                type="number"
                                                min="0.01"
                                                max={saldo}
                                                step="0.01"
                                                value={montoPago}
                                                onChange={e => setMontoPago(e.target.value)}
                                                placeholder={saldo.toFixed(2)}
                                                className="flex-1 bg-white px-3 py-2.5 text-[14px] font-bold outline-none"
                                                style={{ color: NAVY }}
                                            />
                                            <button
                                                onClick={() => setMontoPago(String(saldo.toFixed(2)))}
                                                className="bg-white px-3 text-[11px] font-bold transition-colors hover:bg-gray-50"
                                                style={{ color: TEAL, borderLeft: `1px solid ${NAVY}20` }}>
                                                Todo
                                            </button>
                                        </div>
                                    </div>

                                    {/* metodo */}
                                    <div className="mb-4">
                                        <label className="mb-1.5 block text-[11px] font-semibold"
                                            style={{ color: `${NAVY}73` }}>
                                            Método de pago
                                        </label>
                                        <div className="flex gap-2">
                                            {METODOS_PAGO.map(m => (
                                                <button key={m}
                                                    onClick={() => setMetodoPago(m)}
                                                    className="flex-1 rounded-lg py-2 text-[12px] font-semibold transition-all"
                                                    style={{
                                                        border: metodoPago === m ? `1.5px solid ${NAVY}` : `1px solid ${NAVY}20`,
                                                        background: metodoPago === m ? `${NAVY}08` : '#fff',
                                                        color: metodoPago === m ? NAVY : `${NAVY}60`,
                                                    }}>
                                                    {m === 'EFECTIVO' ? 'Efectivo' : m === 'YAPE' ? 'Yape' : 'Tarjeta'}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* observacion */}
                                    <div className="mb-4">
                                        <label className="mb-1.5 block text-[11px] font-semibold"
                                            style={{ color: `${NAVY}73` }}>
                                            Nota (opcional)
                                        </label>
                                        <input
                                            type="text"
                                            value={observacion}
                                            onChange={e => setObservacion(e.target.value)}
                                            placeholder="Ej: Abono parcial, pago en tienda..."
                                            className="w-full rounded-lg border px-3 py-2 text-[13px] outline-none"
                                            style={{ borderColor: `${NAVY}25`, color: NAVY }}
                                        />
                                    </div>

                                    <button
                                        onClick={handlePago}
                                        disabled={submitting || !montoPago}
                                        className="w-full rounded-lg py-3 text-[13px] font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-40"
                                        style={{ background: NAVY }}>
                                        {submitting ? 'Registrando...' : 'Confirmar pago'}
                                    </button>
                                </div>
                            )}

                            {saldo <= 0.009 && (
                                <div className="flex items-center justify-center gap-2 rounded-xl py-4"
                                    style={{ background: '#D1FAE5' }}>
                                    <CheckCircle2 size={18} style={{ color: GREEN }} />
                                    <p className="text-[13px] font-semibold" style={{ color: GREEN }}>
                                        Deuda completamente pagada
                                    </p>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}
