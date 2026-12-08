'use client'

import { useState, useEffect, useCallback } from 'react'
import {
    Calendar, Download, FileSpreadsheet, Store,
    TrendingUp, ShoppingBag, CreditCard,
    ChevronLeft, ChevronRight, RefreshCcw, ReceiptText,
} from 'lucide-react'
import { toast } from 'react-toastify'
import { ventasService } from '@/modules/ventas/service/ventas.service'
import { inventarioService } from '@/modules/inventary/service/inventario.service'

const NAVY = '#1F2F57'
const BLUE = '#3960A9'
const TEAL = '#1EB3B2'

function today() {
    return new Date().toISOString().split('T')[0]
}
function firstDayOfMonth() {
    const d = new Date()
    return new Date(d.getFullYear(), d.getMonth(), 1).toISOString().split('T')[0]
}
function formatMoney(n) {
    return `S/ ${Number(n || 0).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}
function formatDate(str) {
    if (!str) return '—'
    const d = new Date(str)
    if (isNaN(d)) return str
    return d.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' })
}
function formatDateShort(str) {
    if (!str) return '—'
    const d = new Date(str)
    if (isNaN(d)) return str
    return d.toLocaleDateString('es-PE', { day: '2-digit', month: 'short' })
}

const METODO_LABEL = { EFECTIVO: 'Efectivo', TARJETA: 'Tarjeta', CREDITO: 'Crédito', MIXTO: 'Mixto' }
const ESTADO_LABEL = { COMPLETADA: 'Completada', ANULADA: 'Anulada', PENDIENTE: 'Pendiente' }

function StatCard({ icon, label, value, color, sub }) {
    return (
        <div className="print-break rounded-xl border bg-white p-4 shadow-sm" style={{ borderColor: `${NAVY}17` }}>
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-[9px]"
                style={{ background: `${color}18`, color }}>
                {icon}
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: `${NAVY}73` }}>{label}</p>
            <p className="mt-1 text-[20px] font-extrabold leading-tight" style={{ color: NAVY }}>{value}</p>
            {sub && <p className="mt-0.5 text-[11px]" style={{ color: `${NAVY}60` }}>{sub}</p>}
        </div>
    )
}

function SkeletonRow() {
    return (
        <tr style={{ borderBottom: `1px solid ${NAVY}0A` }}>
            {[80, 50, 140, 70, 80, 90].map((w, i) => (
                <td key={i} className="px-4 py-3">
                    <div className="h-4 animate-pulse rounded" style={{ background: `${NAVY}0F`, width: w }} />
                </td>
            ))}
        </tr>
    )
}

export default function ReportesPage() {
    const [tiendas, setTiendas] = useState([])
    const [form, setForm] = useState({ fechaInicio: firstDayOfMonth(), fechaFin: today(), tiendaId: '' })
    const [applied, setApplied] = useState({ fechaInicio: firstDayOfMonth(), fechaFin: today(), tiendaId: '' })
    const [ventas, setVentas] = useState([])
    const [pagination, setPagination] = useState({ page: 0, size: 20, totalElements: 0, totalPages: 0 })
    const [page, setPage] = useState(0)
    const [resumen, setResumen] = useState(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        inventarioService.getTiendas().then(setTiendas).catch(() => {})
    }, [])

    const loadData = useCallback(async () => {
        setLoading(true)
        try {
            const [ventasRes, resumenRes] = await Promise.allSettled([
                ventasService.getReporte({ ...applied, page, size: 20 }),
                ventasService.getResumenVentas(applied),
            ])

            if (ventasRes.status === 'fulfilled') {
                const raw = ventasRes.value
                const data = raw?.data ?? raw
                if (Array.isArray(data)) {
                    setVentas(data)
                    setPagination({ page: 0, size: 20, totalElements: data.length, totalPages: 1 })
                } else {
                    setVentas(data?.content ?? [])
                    setPagination({
                        page:          data?.page         ?? data?.pageable?.pageNumber ?? 0,
                        size:          data?.size         ?? 20,
                        totalElements: data?.totalElements ?? 0,
                        totalPages:    data?.totalPages    ?? 1,
                    })
                }
            } else {
                setVentas([])
            }

            if (resumenRes.status === 'fulfilled' && resumenRes.value) {
                const r = resumenRes.value
                setResumen(r?.data ?? r)
            }
        } catch {
            toast.error('Error al cargar reportes')
        } finally {
            setLoading(false)
        }
    }, [applied, page])

    useEffect(() => { loadData() }, [loadData])

    const applyFilters = () => {
        if (!form.fechaInicio || !form.fechaFin) {
            toast.warning('Selecciona un rango de fechas')
            return
        }
        setPage(0)
        setApplied({ ...form })
    }

    const exportCSV = () => {
        if (!ventas.length) { toast.info('No hay datos para exportar'); return }
        const headers = ['Fecha', 'ID', 'Cliente', 'Total (S/)', 'Tipo pago', 'Descuento (S/)', 'Estado']
        const rows = ventas.map(v => [
            formatDate(v.fecha ?? v.createdAt ?? v.fechaVenta ?? ''),
            v.id ?? '—',
            v.clienteNombre ?? v.cliente?.nombre ?? '—',
            Number(v.total ?? v.montoTotal ?? 0).toFixed(2),
            METODO_LABEL[v.tipoPago] ?? v.tipoPago ?? '—',
            Number(v.descuento ?? 0).toFixed(2),
            ESTADO_LABEL[v.estado] ?? v.estado ?? '—',
        ])
        const csv = [headers, ...rows]
            .map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(','))
            .join('\n')
        const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `ventas_${applied.fechaInicio}_${applied.fechaFin}.csv`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
        toast.success('CSV descargado')
    }

    const exportPDF = () => window.print()

    const tiendaActual = tiendas.find(t => String(t.id) === String(applied.tiendaId))

    // Compute totals from ventas list as fallback when resumen endpoint unavailable
    const totalIngresos  = resumen?.totalIngresos  ?? resumen?.ingresoTotal   ?? ventas.reduce((s, v) => s + Number(v.total ?? v.montoTotal ?? 0), 0)
    const totalVentas    = resumen?.totalVentas     ?? resumen?.cantidadVentas ?? pagination.totalElements
    const ticketPromedio = resumen?.ticketPromedio  ?? resumen?.promedioVenta  ?? (totalVentas ? totalIngresos / totalVentas : 0)

    return (
        <>
            <style>{`
                @media print {
                    .no-print { display: none !important; }
                    body { background: white !important; }
                    .print-break { page-break-inside: avoid; }
                    @page { margin: 1.5cm; }
                }
            `}</style>

            <div className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 xl:px-8">

                {/* ── Page header ── */}
                <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <div className="mb-1 flex items-center gap-2 text-[11px] font-semibold" style={{ color: BLUE }}>
                            <TrendingUp size={13} />
                            ANÁLISIS DE NEGOCIO
                        </div>
                        <h1 className="text-[22px] font-extrabold tracking-tight" style={{ color: NAVY }}>
                            Reportes de Ventas
                        </h1>
                        <p className="mt-0.5 text-[12px]" style={{ color: `${NAVY}73` }}>
                            {tiendaActual?.nombre ?? 'Todas las tiendas'} ·{' '}
                            {formatDate(applied.fechaInicio)} – {formatDate(applied.fechaFin)}
                        </p>
                    </div>
                    <div className="no-print flex items-center gap-2">
                        <button
                            onClick={exportCSV}
                            className="flex items-center gap-2 rounded-lg border px-4 py-2 text-[12px] font-semibold transition-opacity hover:opacity-80"
                            style={{ borderColor: `${TEAL}40`, background: `${TEAL}0F`, color: TEAL }}
                        >
                            <FileSpreadsheet size={15} />
                            Exportar CSV
                        </button>
                        <button
                            onClick={exportPDF}
                            className="flex items-center gap-2 rounded-lg border px-4 py-2 text-[12px] font-semibold transition-opacity hover:opacity-80"
                            style={{ borderColor: `${NAVY}30`, background: `${NAVY}0A`, color: NAVY }}
                        >
                            <Download size={15} />
                            Exportar PDF
                        </button>
                    </div>
                </div>

                {/* ── Filter bar ── */}
                <div className="no-print mb-6 rounded-xl border bg-white px-5 py-4 shadow-sm" style={{ borderColor: `${NAVY}17` }}>
                    <div className="flex flex-wrap items-end gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: `${NAVY}73` }}>
                                Desde
                            </label>
                            <input
                                type="date"
                                value={form.fechaInicio}
                                onChange={e => setForm(f => ({ ...f, fechaInicio: e.target.value }))}
                                className="h-10 rounded-lg border px-3 text-[13px] outline-none focus:ring-2"
                                style={{ borderColor: `${NAVY}33`, color: NAVY }}
                            />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: `${NAVY}73` }}>
                                Hasta
                            </label>
                            <input
                                type="date"
                                value={form.fechaFin}
                                onChange={e => setForm(f => ({ ...f, fechaFin: e.target.value }))}
                                className="h-10 rounded-lg border px-3 text-[13px] outline-none focus:ring-2"
                                style={{ borderColor: `${NAVY}33`, color: NAVY }}
                            />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: `${NAVY}73` }}>
                                Tienda
                            </label>
                            <select
                                value={form.tiendaId}
                                onChange={e => setForm(f => ({ ...f, tiendaId: e.target.value }))}
                                className="h-10 min-w-[180px] rounded-lg border px-3 text-[13px] outline-none"
                                style={{ borderColor: `${NAVY}33`, color: NAVY, background: '#fff' }}
                            >
                                <option value="">Todas las tiendas</option>
                                {tiendas.map(t => (
                                    <option key={t.id} value={t.id}>{t.nombre}</option>
                                ))}
                            </select>
                        </div>
                        <button
                            onClick={applyFilters}
                            disabled={loading}
                            className="flex h-10 items-center gap-2 rounded-lg px-5 text-[13px] font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                            style={{ background: NAVY }}
                        >
                            {loading
                                ? <RefreshCcw size={14} className="animate-spin" />
                                : <Calendar size={14} />}
                            Aplicar
                        </button>
                        <button
                            onClick={loadData}
                            disabled={loading}
                            className="no-print flex h-10 items-center gap-2 rounded-lg border px-4 text-[12px] font-semibold transition-opacity hover:opacity-80 disabled:opacity-40"
                            style={{ borderColor: `${NAVY}20`, color: `${NAVY}99` }}
                        >
                            <RefreshCcw size={13} />
                        </button>
                    </div>
                </div>

                {/* ── Summary cards ── */}
                <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                    <StatCard
                        icon={<TrendingUp size={18} />}
                        label="Ingresos totales"
                        value={formatMoney(totalIngresos)}
                        color={TEAL}
                    />
                    <StatCard
                        icon={<ShoppingBag size={18} />}
                        label="Total ventas"
                        value={totalVentas ?? '—'}
                        sub="transacciones"
                        color={BLUE}
                    />
                    <StatCard
                        icon={<CreditCard size={18} />}
                        label="Ticket promedio"
                        value={formatMoney(ticketPromedio)}
                        color={NAVY}
                    />
                    <StatCard
                        icon={<Store size={18} />}
                        label="Tienda"
                        value={tiendaActual?.nombre ?? 'Todas'}
                        sub={tiendaActual ? undefined : `${tiendas.length} tiendas`}
                        color="#6B7280"
                    />
                </div>

                {/* ── Ventas table ── */}
                <div className="print-break overflow-hidden rounded-xl border bg-white shadow-sm" style={{ borderColor: `${NAVY}17` }}>
                    <div className="flex items-center justify-between border-b px-5 py-3.5"
                        style={{ borderColor: `${NAVY}12`, background: '#F8FAFC' }}>
                        <div className="flex items-center gap-2.5">
                            <ReceiptText size={16} style={{ color: BLUE }} />
                            <h2 className="text-[14px] font-bold" style={{ color: NAVY }}>Detalle de ventas</h2>
                        </div>
                        <span className="text-[12px]" style={{ color: `${NAVY}73` }}>
                            {pagination.totalElements > 0 ? `${pagination.totalElements} resultados` : ''}
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[640px]">
                            <thead>
                                <tr style={{ background: '#F8FAFC', borderBottom: `1px solid ${NAVY}12` }}>
                                    {['Fecha', 'ID', 'Cliente', 'Total', 'Tipo pago', 'Estado'].map(h => (
                                        <th key={h} className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide"
                                            style={{ color: `${NAVY}73` }}>
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {loading
                                    ? Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)
                                    : !ventas.length
                                        ? (
                                            <tr>
                                                <td colSpan={6} className="px-4 py-14 text-center">
                                                    <div className="flex flex-col items-center gap-2">
                                                        <ReceiptText size={28} style={{ color: `${NAVY}30` }} />
                                                        <p className="text-[13px]" style={{ color: `${NAVY}60` }}>
                                                            No hay ventas para el período seleccionado
                                                        </p>
                                                    </div>
                                                </td>
                                            </tr>
                                        )
                                        : ventas.map((v, i) => {
                                            const fecha   = v.fecha ?? v.createdAt ?? v.fechaVenta ?? ''
                                            const cliente = v.clienteNombre ?? v.cliente?.nombre ?? '—'
                                            const total   = Number(v.total ?? v.montoTotal ?? 0)
                                            const metodo  = METODO_LABEL[v.tipoPago] ?? v.tipoPago ?? '—'
                                            const estado  = v.estado ?? 'COMPLETADA'
                                            const anulada = estado === 'ANULADA'
                                            return (
                                                <tr key={v.id ?? i}
                                                    className="transition-colors hover:bg-slate-50"
                                                    style={{ borderBottom: `1px solid ${NAVY}0A` }}>
                                                    <td className="px-4 py-3 text-[13px]" style={{ color: `${NAVY}99` }}>
                                                        {formatDateShort(fecha)}
                                                    </td>
                                                    <td className="px-4 py-3 font-mono text-[12px] font-semibold" style={{ color: BLUE }}>
                                                        #{v.id ?? '—'}
                                                    </td>
                                                    <td className="px-4 py-3 text-[13px] font-medium" style={{ color: NAVY }}>
                                                        {cliente}
                                                    </td>
                                                    <td className="px-4 py-3 text-[13px] font-bold" style={{ color: NAVY }}>
                                                        {formatMoney(total)}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <span className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
                                                            style={{ background: `${TEAL}18`, color: TEAL }}>
                                                            {metodo}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <span className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
                                                            style={anulada
                                                                ? { background: '#FEE2E2', color: '#DC2626' }
                                                                : { background: '#D1FAE5', color: '#065F46' }}>
                                                            {ESTADO_LABEL[estado] ?? estado}
                                                        </span>
                                                    </td>
                                                </tr>
                                            )
                                        })}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {pagination.totalPages > 1 && (
                        <div className="no-print flex items-center justify-between border-t px-5 py-3"
                            style={{ borderColor: `${NAVY}12` }}>
                            <span className="text-[12px]" style={{ color: `${NAVY}73` }}>
                                Página {page + 1} de {pagination.totalPages}
                            </span>
                            <div className="flex items-center gap-2">
                                <button
                                    disabled={page === 0 || loading}
                                    onClick={() => setPage(p => p - 1)}
                                    className="flex h-8 w-8 items-center justify-center rounded-lg border disabled:opacity-30 hover:bg-slate-50"
                                    style={{ borderColor: `${NAVY}30`, color: NAVY }}
                                >
                                    <ChevronLeft size={15} />
                                </button>
                                <button
                                    disabled={page >= pagination.totalPages - 1 || loading}
                                    onClick={() => setPage(p => p + 1)}
                                    className="flex h-8 w-8 items-center justify-center rounded-lg border disabled:opacity-30 hover:bg-slate-50"
                                    style={{ borderColor: `${NAVY}30`, color: NAVY }}
                                >
                                    <ChevronRight size={15} />
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Print footer */}
                <div className="mt-4 hidden text-center text-[11px] print:block" style={{ color: `${NAVY}60` }}>
                    PipoApp — Reporte generado el {formatDate(new Date().toISOString())}
                </div>
            </div>
        </>
    )
}
