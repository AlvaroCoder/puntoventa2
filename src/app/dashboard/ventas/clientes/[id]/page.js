'use client'
import { useEffect, useRef, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import {
    ChevronRight, Mail, Phone, MapPin, Wallet,
    AlertTriangle, CheckCircle2, Plus, X, ArrowLeft, FilePlus,
} from 'lucide-react'
import { toast } from 'react-toastify'
import { getClienteById } from '@/Connections/clientes'
import CustomSelect from '@/shared/components/Selectables/CustomSelect'

const NAVY  = '#1F2F57'
const BLUE  = '#3960A9'
const TEAL  = '#1EB3B2'
const RED   = '#DC2626'
const GREEN = '#059669'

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

const CATEGORIA_BADGE = {
    RESPONSABLE: { bg: '#D1FAE5', color: GREEN },
    REGULAR:     { bg: `${BLUE}14`, color: BLUE },
    VIP:         { bg: '#FEF3C7', color: '#B45309' },
    MOROSO:      { bg: '#FEE2E2', color: RED },
    DEUDOR:      { bg: '#FEE2E2', color: RED },
}

const METODOS_PAGO = ['EFECTIVO', 'YAPE', 'TARJETA']

export default function ClienteDetallePage() {
    const { id }   = useParams()
    const router   = useRouter()

    const [cliente, setCliente]   = useState(null)
    const [creditos, setCreditos] = useState([])
    const [loading, setLoading]   = useState(true)

    const [selectedCredito, setSelectedCredito]     = useState(null)
    const [loadingDetalle, setLoadingDetalle]       = useState(false)

    const [montoPago, setMontoPago] = useState('')
    const [metodoPago, setMetodoPago] = useState('EFECTIVO')
    const [observacion, setObservacion] = useState('')
    const [submitting, setSubmitting]   = useState(false)
    const montoRef = useRef(null)

    const [showModalDeuda, setShowModalDeuda]   = useState(false)
    const [deudaForm, setDeudaForm]             = useState({ monto: '', observaciones: '', fechaVencimiento: '', tiendaId: '' })
    const [submittingDeuda, setSubmittingDeuda] = useState(false)
    const [tiendas, setTiendas]                 = useState([])
    const setDeuda = (k, v) => setDeudaForm(p => ({ ...p, [k]: v }))

    useEffect(() => {
        fetch('/api/tienda')
            .then(r => r.ok ? r.json() : [])
            .then(data => {
                const list = Array.isArray(data) ? data : (data?.data ?? [])
                setTiendas(list)
                if (list.length === 1) setDeuda('tiendaId', String(list[0].id))
            })
            .catch(() => {})
    }, [])

    useEffect(() => {
        if (!id) return
        setLoading(true)

        Promise.allSettled([
            getClienteById(id),
            fetch(`/api/creditos/cliente/${id}`).then(r => r.ok ? r.json() : null),
        ]).then(([resC, resCr]) => {
            if (resC.status === 'fulfilled' && resC.value?.ok) {
                setCliente(resC.value.data ?? resC.value)
            }
            if (resCr.status === 'fulfilled' && resCr.value) {
                const raw  = resCr.value?.data ?? resCr.value
                const list = Array.isArray(raw) ? raw : (raw?.creditos ?? raw?.content ?? [])
                setCreditos(list)
            }
        }).finally(() => setLoading(false))
    }, [id])

    /* ── create new credit ── */
    const handleCrearDeuda = async () => {
        const monto = parseFloat(deudaForm.monto)
        if (!monto || monto <= 0) { toast.warning('Ingresa un monto válido'); return }
        setSubmittingDeuda(true)
        try {
            if (!deudaForm.tiendaId) { toast.warning('Selecciona la tienda'); setSubmittingDeuda(false); return }
            const payload = {
                clienteId:        Number(id),
                tiendaId:         Number(deudaForm.tiendaId),
                montoTotal:       monto,
                ...(deudaForm.observaciones    && { observaciones:    deudaForm.observaciones }),
                ...(deudaForm.fechaVencimiento && { fechaVencimiento: deudaForm.fechaVencimiento }),
            }
            const r = await fetch('/api/creditos', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })
            const data = await r.json().catch(() => ({}))
            if (!r.ok || data?.error) throw new Error(data?.message || 'Error al registrar la deuda')
            toast.success('Deuda registrada correctamente')
            setShowModalDeuda(false)
            setDeudaForm(p => ({ monto: '', observaciones: '', fechaVencimiento: '', tiendaId: p.tiendaId }))
            const r2 = await fetch(`/api/creditos/cliente/${id}`)
            if (r2.ok) {
                const d   = await r2.json()
                const raw = d?.data ?? d
                setCreditos(Array.isArray(raw) ? raw : (raw?.creditos ?? raw?.content ?? []))
            }
        } catch (e) {
            toast.error(e.message)
        } finally { setSubmittingDeuda(false) }
    }

    /* ── open credit detail ── */
    const openCredito = async (credito) => {
        setSelectedCredito(credito)
        setMontoPago('')
        setObservacion('')
        setMetodoPago('EFECTIVO')
        setLoadingDetalle(true)
        try {
            const r = await fetch(`/api/creditos/${credito.id}`)
            if (r.ok) {
                const data = await r.json()
                setSelectedCredito(data?.data ?? data)
            }
        } catch {}
        finally {
            setLoadingDetalle(false)
            setTimeout(() => montoRef.current?.focus(), 100)
        }
    }

    /* ── register payment ── */
    const handlePago = async () => {
        const monto = parseFloat(montoPago)
        if (!monto || monto <= 0) { toast.warning('Ingresa un monto válido'); return }
        const saldo = selectedCredito?.saldoPendiente ?? selectedCredito?.saldo_pendiente ?? 0
        if (monto > saldo + 0.01) { toast.warning(`El monto supera el saldo (${fmt(saldo)})`); return }
        setSubmitting(true)
        try {
            const r = await fetch(`/api/creditos/${selectedCredito.id}/pagos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ monto, metodoPago, observacion }),
            })
            const data = await r.json().catch(() => ({}))
            if (!r.ok || data?.error) throw new Error(data?.message || 'Error al registrar pago')
            toast.success('Pago registrado correctamente')
            setMontoPago('')
            setObservacion('')
            // refresh detalle
            const r2 = await fetch(`/api/creditos/${selectedCredito.id}`)
            if (r2.ok) { const d = await r2.json(); setSelectedCredito(d?.data ?? d) }
            // refresh list
            const r3 = await fetch(`/api/creditos/cliente/${id}`)
            if (r3.ok) {
                const d   = await r3.json()
                const raw = d?.data ?? d
                setCreditos(Array.isArray(raw) ? raw : (raw?.creditos ?? raw?.content ?? []))
            }
        } catch (e) {
            toast.error(e.message)
        } finally { setSubmitting(false) }
    }

    /* ── mark as cancelled ── */
    const handleCancelarCredito = async (creditoId) => {
        try {
            const r = await fetch(`/api/creditos/${creditoId}/estado`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ estado: 'CANCELADO' }),
            })
            const data = await r.json().catch(() => ({}))
            if (!r.ok || data?.error) throw new Error(data?.message || 'Error al actualizar el estado')
            toast.success('Crédito marcado como cancelado')
            setSelectedCredito(null)
            const r2 = await fetch(`/api/creditos/cliente/${id}`)
            if (r2.ok) {
                const d   = await r2.json()
                const raw = d?.data ?? d
                setCreditos(Array.isArray(raw) ? raw : (raw?.creditos ?? raw?.content ?? []))
            }
        } catch (e) {
            toast.error(e.message)
        }
    }

    /* ── summary ── */
    const activos    = creditos.filter(c => (c.estado ?? '').toUpperCase() !== 'CANCELADO')
    const totalDeuda = activos.reduce((s, c) => s + Number(c.saldoPendiente ?? c.saldo_pendiente ?? 0), 0)
    const hayVencido = activos.some(c => (c.estado ?? '').toUpperCase() === 'VENCIDO')

    const nombre   = cliente?.nombre_completo ?? '—'
    const catCfg   = CATEGORIA_BADGE[cliente?.categoria] ?? { bg: `${NAVY}08`, color: `${NAVY}73` }

    const panoPagos  = selectedCredito?.pagos ?? selectedCredito?.historialPagos ?? []
    const saldo      = selectedCredito?.saldoPendiente ?? selectedCredito?.saldo_pendiente ?? 0
    const montoTotal = selectedCredito?.montoTotal ?? selectedCredito?.monto_total ?? 0
    const pagado     = montoTotal - saldo

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen" style={{ background: '#E1E7F0' }}>
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-t-transparent" style={{ borderColor: `${BLUE} transparent transparent transparent` }} />
            </div>
        )
    }

    return (
        <div className="min-h-screen" style={{ background: '#E1E7F0' }}>

            {/* Top bar */}
            <div className="bg-white px-6 py-4" style={{ borderBottom: `1px solid ${NAVY}10` }}>
                <div className="flex items-center justify-between gap-4 max-w-5xl mx-auto">
                    <nav className="flex items-center gap-1.5 text-xs" style={{ color: `${NAVY}50` }}>
                        <button onClick={() => router.push('/dashboard/ventas/clientes')}
                            className="flex items-center gap-1.5 hover:underline transition-colors hover:text-[#1F2F57]">
                            <ArrowLeft size={12} /> Clientes
                        </button>
                        <ChevronRight size={11} />
                        <span className="font-semibold" style={{ color: NAVY }}>{nombre}</span>
                    </nav>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-5">

                {/* ─── Columna izquierda: info cliente ─── */}
                <div className="flex flex-col gap-4">

                    {/* Avatar card */}
                    <div className="bg-white rounded-xl p-5 flex flex-col items-center text-center"
                        style={{ border: `1px solid ${NAVY}10` }}>
                        <div className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl mb-3"
                            style={{ background: hayVencido ? RED : BLUE }}>
                            {initials(nombre)}
                        </div>
                        <h1 className="font-bold text-[16px] leading-tight" style={{ color: NAVY }}>{nombre}</h1>
                        <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                                style={{ background: `${NAVY}0A`, color: `${NAVY}73` }}>
                                {cliente?.tipo_documento}
                            </span>
                            <span className="text-xs font-mono" style={{ color: `${NAVY}60` }}>
                                {cliente?.numero_documento}
                            </span>
                        </div>
                        {cliente?.categoria && (
                            <span className="mt-2 text-xs font-semibold px-3 py-1 rounded-full"
                                style={{ background: catCfg.bg, color: catCfg.color }}>
                                {cliente.categoria}
                            </span>
                        )}
                    </div>

                    {/* Contacto */}
                    <div className="bg-white rounded-xl p-5" style={{ border: `1px solid ${NAVY}10` }}>
                        <p className="text-[11px] font-semibold uppercase tracking-wider mb-4"
                            style={{ color: `${NAVY}60` }}>Contacto</p>
                        <div className="flex flex-col gap-3">
                            {[
                                { icon: Mail,  label: 'Email',     value: cliente?.email },
                                { icon: Phone, label: 'Teléfono',  value: cliente?.telefono },
                                { icon: MapPin, label: 'Dirección', value: cliente?.direccion },
                            ].map(({ icon: Icon, label, value }) => value ? (
                                <div key={label} className="flex items-start gap-3">
                                    <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                                        style={{ background: `${NAVY}07` }}>
                                        <Icon size={13} style={{ color: `${NAVY}50` }} />
                                    </div>
                                    <div>
                                        <p className="text-[10px]" style={{ color: `${NAVY}50` }}>{label}</p>
                                        <p className="text-[13px] font-medium" style={{ color: NAVY }}>{value}</p>
                                    </div>
                                </div>
                            ) : null)}
                            {!cliente?.email && !cliente?.telefono && !cliente?.direccion && (
                                <p className="text-[12px]" style={{ color: `${NAVY}40` }}>Sin datos de contacto</p>
                            )}
                        </div>
                    </div>

                    {/* Resumen créditos */}
                    <div className="bg-white rounded-xl p-5" style={{ border: `1px solid ${NAVY}10` }}>
                        <p className="text-[11px] font-semibold uppercase tracking-wider mb-3"
                            style={{ color: `${NAVY}60` }}>Resumen créditos</p>
                        {activos.length === 0 ? (
                            <div className="flex items-center gap-2">
                                <CheckCircle2 size={14} style={{ color: GREEN }} />
                                <p className="text-[12px]" style={{ color: `${NAVY}60` }}>Sin deuda pendiente</p>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <p className="text-[12px]" style={{ color: `${NAVY}60` }}>Total pendiente</p>
                                    <p className="text-[13px] font-bold" style={{ color: hayVencido ? RED : NAVY }}>{fmt(totalDeuda)}</p>
                                </div>
                                <div className="flex justify-between">
                                    <p className="text-[12px]" style={{ color: `${NAVY}60` }}>Créditos activos</p>
                                    <p className="text-[13px] font-bold" style={{ color: NAVY }}>{activos.length}</p>
                                </div>
                                {hayVencido && (
                                    <div className="flex items-center gap-1.5 mt-2 rounded-lg px-3 py-2"
                                        style={{ background: '#FEE2E2' }}>
                                        <AlertTriangle size={12} style={{ color: RED }} />
                                        <p className="text-[11px] font-semibold" style={{ color: RED }}>Tiene deuda vencida</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* ─── Columna derecha: lista de créditos ─── */}
                <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-[15px] font-bold" style={{ color: NAVY }}>
                            Historial de créditos
                        </h2>
                        <button
                            onClick={() => setShowModalDeuda(true)}
                            className="flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] font-semibold text-white transition-opacity hover:opacity-90"
                            style={{ background: NAVY }}>
                            <FilePlus size={13} />
                            Agregar deuda
                        </button>
                    </div>

                    {creditos.length === 0 ? (
                        <div className="bg-white rounded-xl py-14 text-center"
                            style={{ border: `1px solid ${NAVY}10` }}>
                            <Wallet size={28} style={{ color: `${NAVY}20`, margin: '0 auto 8px' }} />
                            <p className="text-[13px]" style={{ color: `${NAVY}50` }}>Sin créditos registrados</p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-2.5">
                            {creditos.map(credito => {
                                const saldoC  = Number(credito.saldoPendiente ?? credito.saldo_pendiente ?? 0)
                                const estado  = (credito.estado ?? 'ACTIVO').toUpperCase()
                                const esCancelado = estado === 'CANCELADO'
                                const esVencido   = estado === 'VENCIDO'
                                return (
                                    <button key={credito.id}
                                        onClick={() => openCredito(credito)}
                                        className="bg-white rounded-xl px-5 py-4 text-left transition-shadow hover:shadow-md w-full"
                                        style={{
                                            border: `1px solid ${NAVY}10`,
                                            borderLeft: esVencido ? `3px solid ${RED}` : esCancelado ? `3px solid ${GREEN}` : `3px solid ${BLUE}`,
                                            opacity: esCancelado ? 0.65 : 1,
                                        }}>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-[13px] font-semibold" style={{ color: NAVY }}>
                                                    Venta #{credito.ventaId ?? credito.id}
                                                </p>
                                                <p className="text-[11px] mt-0.5" style={{ color: `${NAVY}60` }}>
                                                    {fmtDate(credito.fechaCreacion ?? credito.createdAt)} · Total: {fmt(credito.montoTotal ?? credito.monto_total)}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-[16px] font-extrabold"
                                                    style={{ color: esCancelado ? GREEN : esVencido ? RED : NAVY }}>
                                                    {fmt(saldoC)}
                                                </p>
                                                <p className="text-[10px] font-semibold"
                                                    style={{ color: esCancelado ? GREEN : `${NAVY}60` }}>
                                                    {esCancelado ? 'PAGADO' : 'pendiente'}
                                                </p>
                                            </div>
                                        </div>
                                    </button>
                                )
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* ── Modal: agregar deuda manualmente ── */}
            {showModalDeuda && (
                <>
                    <div className="fixed inset-0 z-40 bg-black/40"
                        onClick={() => setShowModalDeuda(false)} />
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md"
                            style={{ border: `1px solid ${NAVY}12` }}>

                            {/* header */}
                            <div className="flex items-center justify-between px-6 py-4"
                                style={{ borderBottom: `1px solid ${NAVY}10` }}>
                                <div>
                                    <p className="text-[14px] font-bold" style={{ color: NAVY }}>
                                        Registrar deuda manualmente
                                    </p>
                                    <p className="text-[11px] mt-0.5" style={{ color: `${NAVY}60` }}>
                                        {nombre}
                                    </p>
                                </div>
                                <button onClick={() => setShowModalDeuda(false)}
                                    className="rounded-lg p-1.5 hover:bg-gray-100">
                                    <X size={17} style={{ color: `${NAVY}60` }} />
                                </button>
                            </div>

                            {/* body */}
                            <div className="px-6 py-5 flex flex-col gap-4">

                                {/* monto */}
                                <div>
                                    <label className="mb-1.5 block text-[11px] font-semibold"
                                        style={{ color: `${NAVY}73` }}>
                                        Monto de la deuda <span style={{ color: '#C0392B' }}>*</span>
                                    </label>
                                    <div className="flex overflow-hidden rounded-lg border"
                                        style={{ borderColor: `${NAVY}30` }}>
                                        <span className="flex items-center bg-white px-3 text-[13px] font-bold"
                                            style={{ color: NAVY, borderRight: `1px solid ${NAVY}20` }}>
                                            S/
                                        </span>
                                        <input
                                            type="number" min="0.01" step="0.01"
                                            value={deudaForm.monto}
                                            onChange={e => setDeuda('monto', e.target.value)}
                                            placeholder="0.00"
                                            autoFocus
                                            className="flex-1 bg-white px-3 py-2.5 text-[15px] font-bold outline-none"
                                            style={{ color: NAVY }}
                                        />
                                    </div>
                                </div>

                                {/* tienda */}
                                <div>
                                    <label className="mb-1.5 block text-[11px] font-semibold"
                                        style={{ color: `${NAVY}73` }}>
                                        Tienda <span style={{ color: '#C0392B' }}>*</span>
                                    </label>
                                    <CustomSelect
                                        value={deudaForm.tiendaId}
                                        onChange={v => setDeuda('tiendaId', v)}
                                        options={tiendas}
                                        labelKey="nombre"
                                        valueKey="id"
                                        placeholder="Selecciona la tienda"
                                    />
                                </div>

                                {/* observaciones */}
                                <div>
                                    <label className="mb-1.5 block text-[11px] font-semibold"
                                        style={{ color: `${NAVY}73` }}>
                                        Observaciones <span className="font-normal" style={{ color: `${NAVY}50` }}>(opcional)</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={deudaForm.observaciones}
                                        onChange={e => setDeuda('observaciones', e.target.value)}
                                        placeholder="Ej: Zapatilla blanca - deuda anterior"
                                        className="w-full rounded-lg border px-3 py-2.5 text-[13px] outline-none"
                                        style={{ borderColor: `${NAVY}25`, color: NAVY }}
                                    />
                                </div>

                                {/* fecha vencimiento */}
                                <div>
                                    <label className="mb-1.5 block text-[11px] font-semibold"
                                        style={{ color: `${NAVY}73` }}>
                                        Fecha de vencimiento <span className="font-normal" style={{ color: `${NAVY}50` }}>(opcional)</span>
                                    </label>
                                    <input
                                        type="date"
                                        value={deudaForm.fechaVencimiento}
                                        onChange={e => setDeuda('fechaVencimiento', e.target.value)}
                                        className="w-full rounded-lg border px-3 py-2.5 text-[13px] outline-none"
                                        style={{ borderColor: `${NAVY}25`, color: NAVY }}
                                    />
                                </div>

                                <div className="rounded-xl px-4 py-3"
                                    style={{ background: `${BLUE}08`, border: `1px solid ${BLUE}18` }}>
                                    <p className="text-[11px]" style={{ color: `${BLUE}` }}>
                                        Esta deuda quedará registrada como crédito activo del cliente.
                                        Puedes añadir pagos sobre ella desde el historial.
                                    </p>
                                </div>
                            </div>

                            {/* footer */}
                            <div className="flex gap-3 px-6 pb-5">
                                <button
                                    onClick={() => setShowModalDeuda(false)}
                                    className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold transition-colors hover:bg-gray-50"
                                    style={{ border: `1px solid ${NAVY}18`, color: `${NAVY}73` }}>
                                    Cancelar
                                </button>
                                <button
                                    onClick={handleCrearDeuda}
                                    disabled={submittingDeuda || !deudaForm.monto || !deudaForm.tiendaId}
                                    className="flex-1 py-2.5 rounded-xl text-[13px] font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-40"
                                    style={{ background: NAVY }}>
                                    {submittingDeuda ? 'Registrando...' : 'Registrar deuda'}
                                </button>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* ── Panel detalle crédito ── */}
            {selectedCredito && (
                <>
                    <div className="fixed inset-0 z-40 bg-black/30" onClick={() => setSelectedCredito(null)} />
                    <div className="fixed inset-y-0 right-0 z-50 flex flex-col bg-white shadow-2xl"
                        style={{ width: 'min(400px, 100vw)', borderLeft: `1px solid ${NAVY}12` }}>

                        <div className="flex items-center justify-between px-5 py-4"
                            style={{ borderBottom: `1px solid ${NAVY}10` }}>
                            <div>
                                <p className="text-[13px] font-bold" style={{ color: NAVY }}>
                                    Venta #{selectedCredito.ventaId ?? selectedCredito.id}
                                </p>
                                <p className="text-[11px]" style={{ color: `${NAVY}60` }}>
                                    {fmtDate(selectedCredito.fechaCreacion ?? selectedCredito.createdAt)}
                                </p>
                            </div>
                            <button onClick={() => setSelectedCredito(null)}
                                className="rounded-lg p-1.5 hover:bg-gray-100">
                                <X size={17} style={{ color: `${NAVY}60` }} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">

                            {/* balance */}
                            <div className="rounded-xl p-4 grid grid-cols-3 gap-2 text-center"
                                style={{ background: `${NAVY}05`, border: `1px solid ${NAVY}0F` }}>
                                {[
                                    { label: 'Total',   value: fmt(montoTotal), color: NAVY },
                                    { label: 'Pagado',  value: fmt(pagado),     color: GREEN },
                                    { label: 'Saldo',   value: fmt(saldo),      color: saldo > 0 ? (hayVencido ? RED : BLUE) : GREEN },
                                ].map((item, i) => (
                                    <div key={i}>
                                        <p className="text-[10px] font-semibold uppercase tracking-wide" style={{ color: `${NAVY}60` }}>{item.label}</p>
                                        <p className="mt-0.5 text-[14px] font-extrabold" style={{ color: item.color }}>{item.value}</p>
                                    </div>
                                ))}
                            </div>

                            {/* historial */}
                            <div>
                                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide"
                                    style={{ color: `${NAVY}60` }}>Historial de pagos</p>
                                {loadingDetalle ? (
                                    <div className="space-y-2">
                                        {[1,2].map(i => <div key={i} className="h-10 animate-pulse rounded-lg" style={{ background: `${NAVY}08` }} />)}
                                    </div>
                                ) : !panoPagos.length ? (
                                    <div className="rounded-lg py-5 text-center" style={{ background: `${NAVY}04` }}>
                                        <p className="text-[12px]" style={{ color: `${NAVY}50` }}>Sin pagos registrados aún</p>
                                    </div>
                                ) : panoPagos.map((pago, i) => (
                                    <div key={pago.id ?? i} className="flex items-center justify-between py-2.5"
                                        style={{ borderBottom: `1px solid ${NAVY}08` }}>
                                        <div className="flex items-center gap-2.5">
                                            <div className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold"
                                                style={{ background: `${TEAL}18`, color: TEAL }}>{i + 1}</div>
                                            <div>
                                                <p className="text-[13px] font-medium" style={{ color: NAVY }}>
                                                    {fmt(pago.monto ?? pago.montoPagado)}
                                                </p>
                                                <p className="text-[11px]" style={{ color: `${NAVY}60` }}>
                                                    {pago.metodoPago ?? pago.metodo_pago ?? '—'}
                                                </p>
                                            </div>
                                        </div>
                                        <p className="text-[11px]" style={{ color: `${NAVY}60` }}>
                                            {fmtDate(pago.fecha ?? pago.createdAt ?? pago.fechaPago)}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* form pago */}
                            {saldo > 0.009 && (
                                <div className="rounded-xl border p-4" style={{ borderColor: `${NAVY}14`, background: '#FAFBFC' }}>
                                    <p className="mb-3 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wide"
                                        style={{ color: NAVY }}>
                                        <Plus size={13} /> Registrar pago
                                    </p>

                                    <div className="mb-3">
                                        <label className="mb-1.5 block text-[11px] font-semibold" style={{ color: `${NAVY}73` }}>
                                            Monto
                                        </label>
                                        <div className="flex overflow-hidden rounded-lg border" style={{ borderColor: `${NAVY}30` }}>
                                            <span className="flex items-center bg-white px-3 text-[13px] font-bold"
                                                style={{ color: NAVY, borderRight: `1px solid ${NAVY}20` }}>S/</span>
                                            <input ref={montoRef} type="number" min="0.01" max={saldo} step="0.01"
                                                value={montoPago} onChange={e => setMontoPago(e.target.value)}
                                                placeholder={saldo.toFixed(2)}
                                                className="flex-1 bg-white px-3 py-2.5 text-[14px] font-bold outline-none"
                                                style={{ color: NAVY }} />
                                            <button onClick={() => setMontoPago(String(saldo.toFixed(2)))}
                                                className="bg-white px-3 text-[11px] font-bold hover:bg-gray-50"
                                                style={{ color: TEAL, borderLeft: `1px solid ${NAVY}20` }}>Todo</button>
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <label className="mb-1.5 block text-[11px] font-semibold" style={{ color: `${NAVY}73` }}>
                                            Método
                                        </label>
                                        <div className="flex gap-2">
                                            {METODOS_PAGO.map(m => (
                                                <button key={m} onClick={() => setMetodoPago(m)}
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

                                    <div className="mb-4">
                                        <label className="mb-1.5 block text-[11px] font-semibold" style={{ color: `${NAVY}73` }}>
                                            Nota (opcional)
                                        </label>
                                        <input type="text" value={observacion}
                                            onChange={e => setObservacion(e.target.value)}
                                            placeholder="Ej: Abono parcial..."
                                            className="w-full rounded-lg border px-3 py-2 text-[13px] outline-none"
                                            style={{ borderColor: `${NAVY}25`, color: NAVY }} />
                                    </div>

                                    <button onClick={handlePago} disabled={submitting || !montoPago}
                                        className="w-full rounded-lg py-3 text-[13px] font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-40"
                                        style={{ background: NAVY }}>
                                        {submitting ? 'Registrando...' : 'Confirmar pago'}
                                    </button>
                                </div>
                            )}

                            {saldo <= 0.009 && (
                                <div className="flex items-center justify-center gap-2 rounded-xl py-4"
                                    style={{ background: '#D1FAE5' }}>
                                    <CheckCircle2 size={16} style={{ color: GREEN }} />
                                    <p className="text-[13px] font-semibold" style={{ color: GREEN }}>Pagado completamente</p>
                                </div>
                            )}

                            {/* marcar cancelado */}
                            {(selectedCredito?.estado ?? '').toUpperCase() !== 'CANCELADO' && (
                                <button
                                    onClick={() => handleCancelarCredito(selectedCredito.id)}
                                    className="w-full rounded-lg py-2.5 text-[12px] font-semibold transition-colors hover:bg-gray-100"
                                    style={{ border: `1px solid ${NAVY}18`, color: `${NAVY}60` }}>
                                    Marcar como cancelado
                                </button>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}
