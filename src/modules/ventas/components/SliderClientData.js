'use client'
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
    X, Pencil, Mail, Phone, MapPin, User,
    Wallet, AlertTriangle, ChevronRight, Clock, CheckCircle2,
} from 'lucide-react'

const NAVY = '#1F2F57'
const BLUE = '#3960A9'
const TEAL = '#1EB3B2'
const RED  = '#DC2626'
const GREEN = '#059669'

const CATEGORIA_BADGE = {
    RESPONSABLE: { bg: '#D1FAE5', color: GREEN },
    REGULAR:     { bg: `${BLUE}14`, color: BLUE },
    VIP:         { bg: '#FEF3C7', color: '#B45309' },
    MOROSO:      { bg: '#FEE2E2', color: RED },
    DEUDOR:      { bg: '#FEE2E2', color: RED },
}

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

function InfoRow({ icon: Icon, label, value }) {
    if (!value) return null
    return (
        <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: `${NAVY}08` }}>
                <Icon size={14} style={{ color: `${NAVY}50` }} />
            </div>
            <div className="min-w-0">
                <p className="text-xs mb-0.5" style={{ color: `${NAVY}50` }}>{label}</p>
                <p className="text-sm font-medium truncate" style={{ color: NAVY }}>{value}</p>
            </div>
        </div>
    )
}

export default function SliderClientData({ open, onClose, clientData, onEdit }) {
    const router = useRouter()
    const [creditos, setCreditos]   = useState([])
    const [loadingC, setLoadingC]   = useState(false)

    useEffect(() => {
        if (!clientData?.id) return
        setCreditos([])
        setLoadingC(true)
        fetch(`/api/creditos/cliente/${clientData.id}`)
            .then(r => r.ok ? r.json() : null)
            .then(data => {
                const raw  = data?.data ?? data
                const list = Array.isArray(raw) ? raw : (raw?.creditos ?? raw?.content ?? [])
                setCreditos(list)
            })
            .catch(() => {})
            .finally(() => setLoadingC(false))
    }, [clientData?.id])

    if (!clientData) return null

    const nombre    = clientData.nombre_completo ?? '—'
    const catCfg    = CATEGORIA_BADGE[clientData.categoria] ?? { bg: `${NAVY}08`, color: `${NAVY}73` }

    // credit summary
    const activos   = creditos.filter(c => (c.estado ?? '').toUpperCase() !== 'CANCELADO')
    const totalDeuda = activos.reduce((s, c) => s + Number(c.saldoPendiente ?? c.saldo_pendiente ?? 0), 0)
    const hayVencido = activos.some(c => (c.estado ?? '').toUpperCase() === 'VENCIDO')

    const lastPago = creditos
        .flatMap(c => c.pagos ?? [])
        .sort((a, b) => new Date(b.fecha ?? b.createdAt ?? 0) - new Date(a.fecha ?? a.createdAt ?? 0))[0]

    const handleVerDetalle = () => {
        onClose()
        router.push(`/dashboard/ventas/clientes/${clientData.id}`)
    }
    const handleRegistrarPago = () => {
        onClose()
        router.push(`/dashboard/creditos`)
    }

    return (
        <>
            <div
                onClick={onClose}
                className="fixed inset-0 z-40 transition-opacity duration-300"
                style={{
                    background: 'rgba(0,0,0,0.35)',
                    opacity: open ? 1 : 0,
                    pointerEvents: open ? 'auto' : 'none',
                }}
            />

            <div
                className="fixed inset-y-0 right-0 z-50 flex flex-col bg-white shadow-2xl transition-transform duration-300"
                style={{
                    width: 'min(460px, 100vw)',
                    transform: open ? 'translateX(0)' : 'translateX(100%)',
                    borderLeft: `1px solid ${NAVY}12`,
                }}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4"
                    style={{ borderBottom: `1px solid ${NAVY}10` }}>
                    <p className="text-[13px] font-semibold uppercase tracking-wider"
                        style={{ color: `${NAVY}60` }}>
                        Ficha del cliente
                    </p>
                    <button onClick={onClose}
                        className="h-8 w-8 flex items-center justify-center rounded-lg transition-colors hover:bg-gray-100">
                        <X size={17} style={{ color: `${NAVY}60` }} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto">

                    {/* Avatar + name */}
                    <div className="px-6 py-6 flex flex-col items-center text-center"
                        style={{ borderBottom: `1px solid ${NAVY}08` }}>
                        <div className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl mb-3"
                            style={{ background: hayVencido ? RED : BLUE }}>
                            {initials(nombre)}
                        </div>
                        <h3 className="font-bold text-lg leading-tight" style={{ color: NAVY }}>{nombre}</h3>
                        <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                                style={{ background: `${NAVY}0A`, color: `${NAVY}73` }}>
                                {clientData.tipo_documento}
                            </span>
                            <span className="text-xs font-mono" style={{ color: `${NAVY}60` }}>
                                {clientData.numero_documento}
                            </span>
                        </div>
                        {clientData.categoria && (
                            <span className="mt-2 text-xs font-semibold px-3 py-1 rounded-full"
                                style={{ background: catCfg.bg, color: catCfg.color }}>
                                {clientData.categoria}
                            </span>
                        )}
                    </div>

                    {/* Crédito summary */}
                    <div className="px-6 py-5" style={{ borderBottom: `1px solid ${NAVY}08` }}>
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-[11px] font-semibold uppercase tracking-wider"
                                style={{ color: `${NAVY}60` }}>
                                Créditos
                            </p>
                            {hayVencido && (
                                <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full"
                                    style={{ background: '#FEE2E2', color: RED }}>
                                    <AlertTriangle size={9} /> Deuda vencida
                                </span>
                            )}
                        </div>

                        {loadingC ? (
                            <div className="space-y-2">
                                {[1, 2].map(i => (
                                    <div key={i} className="h-8 animate-pulse rounded-lg"
                                        style={{ background: `${NAVY}07` }} />
                                ))}
                            </div>
                        ) : activos.length === 0 ? (
                            <div className="flex items-center gap-2 rounded-xl px-4 py-3"
                                style={{ background: `${NAVY}04` }}>
                                <CheckCircle2 size={14} style={{ color: GREEN }} />
                                <p className="text-[12px]" style={{ color: `${NAVY}60` }}>
                                    Sin deuda pendiente
                                </p>
                            </div>
                        ) : (
                            <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${NAVY}12` }}>
                                {/* total deuda */}
                                <div className="px-4 py-3 flex items-center justify-between"
                                    style={{ background: hayVencido ? '#FEF2F2' : `${BLUE}08` }}>
                                    <div>
                                        <p className="text-[10px] font-semibold uppercase tracking-wide"
                                            style={{ color: `${NAVY}60` }}>
                                            Saldo total pendiente
                                        </p>
                                        <p className="text-[20px] font-extrabold mt-0.5"
                                            style={{ color: hayVencido ? RED : NAVY }}>
                                            {fmt(totalDeuda)}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-semibold uppercase tracking-wide"
                                            style={{ color: `${NAVY}60` }}>
                                            Créditos activos
                                        </p>
                                        <p className="text-[18px] font-extrabold" style={{ color: NAVY }}>
                                            {activos.length}
                                        </p>
                                    </div>
                                </div>
                                {/* ultimo pago */}
                                <div className="px-4 py-2.5 flex items-center gap-2"
                                    style={{ borderTop: `1px solid ${NAVY}08` }}>
                                    <Clock size={12} style={{ color: `${NAVY}45` }} />
                                    <p className="text-[12px]" style={{ color: `${NAVY}60` }}>
                                        {lastPago
                                            ? <>Último pago: <span className="font-semibold" style={{ color: NAVY }}>{fmtDate(lastPago.fecha ?? lastPago.createdAt)}</span> · {fmt(lastPago.monto ?? lastPago.montoPagado)}</>
                                            : 'Sin pagos registrados'}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Contacto */}
                    <div className="px-6 py-5">
                        <p className="text-[11px] font-semibold uppercase tracking-wider mb-4"
                            style={{ color: `${NAVY}60` }}>
                            Información de contacto
                        </p>
                        <div className="flex flex-col gap-3.5">
                            <InfoRow icon={Mail}  label="Correo electrónico" value={clientData.email} />
                            <InfoRow icon={Phone} label="Teléfono"           value={clientData.telefono} />
                            <InfoRow icon={MapPin} label="Dirección"         value={clientData.direccion} />
                            {!clientData.email && !clientData.telefono && !clientData.direccion && (
                                <p className="text-[12px]" style={{ color: `${NAVY}40` }}>
                                    Sin datos de contacto registrados
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer buttons */}
                <div className="px-6 py-4 flex flex-col gap-2"
                    style={{ borderTop: `1px solid ${NAVY}10` }}>
                    {/* Registrar pago — solo si tiene deuda */}
                    {totalDeuda > 0 && (
                        <button onClick={handleRegistrarPago}
                            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-[13px] font-bold text-white transition-opacity hover:opacity-90"
                            style={{ background: NAVY }}>
                            <Wallet size={15} />
                            Registrar pago de crédito
                        </button>
                    )}

                    <div className="flex gap-2">
                        {/* Editar */}
                        <button
                            onClick={() => { onClose(); onEdit(clientData) }}
                            className="flex items-center justify-center gap-2 flex-1 py-2.5 rounded-xl text-[12px] font-semibold transition-colors hover:bg-gray-50"
                            style={{ border: `1px solid ${NAVY}18`, color: `${NAVY}99` }}>
                            <Pencil size={13} />
                            Editar
                        </button>

                        {/* Ver detalle */}
                        <button onClick={handleVerDetalle}
                            className="flex items-center justify-center gap-2 flex-1 py-2.5 rounded-xl text-[12px] font-bold transition-opacity hover:opacity-90"
                            style={{ background: `${BLUE}12`, color: BLUE }}>
                            Ver detalle
                            <ChevronRight size={13} />
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}
