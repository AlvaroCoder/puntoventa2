'use client'
import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Pencil, ChevronRight, MapPin } from 'lucide-react'

const NAVY = '#1F2F57'
const TEAL = '#1EB3B2'
const BLUE = '#3960A9'
const BG   = '#E1E7F0'

const AVATAR_COLORS = [NAVY, TEAL, BLUE, '#2D6A4F', '#744C99']

function getInitials(nombre = '') {
  return nombre.split(' ').filter(Boolean).map(w => w[0]?.toUpperCase() ?? '').slice(0, 2).join('') || '?'
}
function getAvatarColor(nombre = '') {
  const code = (nombre.charCodeAt(0) ?? 0) + (nombre.charCodeAt(1) ?? 0)
  return AVATAR_COLORS[code % AVATAR_COLORS.length]
}
function formatDate(val) {
  if (!val) return null
  const d = new Date(val)
  if (isNaN(d.getTime())) return null
  return d.toLocaleDateString('es-PE', { day: 'numeric', month: 'short', year: 'numeric' })
}
function formatHora(val) {
  if (!val) return '—'
  const d = new Date(val)
  if (isNaN(d.getTime())) return val
  return d.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', hour12: false })
}
function fmtMoney(n) {
  return `S/ ${Number(n || 0).toLocaleString('es-PE', { minimumFractionDigits: 2 })}`
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function KpiCard({ label, value, valueColor }) {
  return (
    <div className="flex-1 min-w-0 bg-white rounded-2xl px-5 py-4 border"
         style={{ borderColor: 'rgba(31,47,87,0.09)' }}>
      <p className="text-xs mb-1" style={{ color: 'rgba(31,47,87,0.45)' }}>{label}</p>
      <p className="text-2xl font-black leading-tight" style={{ color: valueColor ?? NAVY }}>{value}</p>
    </div>
  )
}

function InfoField({ label, value }) {
  if (!value) return null
  return (
    <div className="flex gap-4">
      <span className="text-sm w-24 shrink-0 mt-0.5" style={{ color: 'rgba(31,47,87,0.45)' }}>{label}</span>
      <span className="text-sm font-medium flex-1 leading-snug" style={{ color: NAVY }}>{value}</span>
    </div>
  )
}

function CajaRow({ caja, last }) {
  const abierta = caja.estado === 'abierta'
  const sub = abierta
    ? `${caja.codigo} · ${caja.abierta_por} desde ${formatHora(caja.abierta_desde)}`
    : `${caja.codigo} · último cierre ${caja.ultimo_cierre ? 'ayer ' + formatHora(caja.ultimo_cierre) : '—'}`
  return (
    <div className={`flex items-center justify-between py-3 ${!last ? 'border-b' : ''}`}
         style={{ borderColor: 'rgba(31,47,87,0.07)' }}>
      <div className="min-w-0 flex-1 mr-3">
        <p className="text-sm font-semibold truncate" style={{ color: NAVY }}>{caja.nombre}</p>
        <p className="text-xs mt-0.5 truncate" style={{ color: 'rgba(31,47,87,0.45)' }}>{sub}</p>
      </div>
      <span
        className="text-xs font-semibold px-2.5 py-1 rounded-full shrink-0"
        style={abierta
          ? { background: 'rgba(22,163,74,0.12)', color: '#16a34a' }
          : { background: 'rgba(31,47,87,0.07)', color: 'rgba(31,47,87,0.5)' }}
      >
        {abierta ? '● Abierta' : 'Cerrada'}
      </span>
    </div>
  )
}

function AlmacenRow({ almacen, last }) {
  return (
    <div className={`flex items-center justify-between py-3 ${!last ? 'border-b' : ''}`}
         style={{ borderColor: 'rgba(31,47,87,0.07)' }}>
      <div className="min-w-0 flex-1 mr-3">
        <p className="text-sm font-semibold" style={{ color: NAVY }}>
          {almacen.nombre}
          {almacen.es_default && (
            <span className="ml-2 text-[10px] font-bold text-white px-1.5 py-0.5 rounded"
                  style={{ background: BLUE }}>Default</span>
          )}
        </p>
        {almacen.descripcion && (
          <p className="text-xs mt-0.5 truncate" style={{ color: 'rgba(31,47,87,0.45)' }}>
            {almacen.descripcion}
          </p>
        )}
      </div>
      {almacen.unidades != null && (
        <span className="text-sm font-bold shrink-0" style={{ color: NAVY }}>
          {almacen.unidades.toLocaleString()} pares
        </span>
      )}
    </div>
  )
}

function EmpleadoRow({ empleado, last }) {
  const initials = getInitials(empleado.nombre_completo)
  const avatarBg = getAvatarColor(empleado.nombre_completo)
  const rolLabel = typeof empleado.rol === 'object'
    ? (empleado.rol?.nombre ?? 'Empleado')
    : (empleado.rol ?? (empleado.es_dueno ? 'Dueño' : 'Empleado'))
  return (
    <div className={`flex items-center gap-3 py-3 ${!last ? 'border-b' : ''}`}
         style={{ borderColor: 'rgba(31,47,87,0.07)' }}>
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-white text-xs font-black"
        style={{ background: avatarBg }}
      >
        {initials}
      </div>
      <span className="text-sm font-semibold flex-1" style={{ color: NAVY }}>
        {empleado.nombre_completo}
      </span>
      <span
        className="text-xs font-semibold px-2.5 py-1 rounded-full"
        style={{ background: 'rgba(31,47,87,0.07)', color: 'rgba(31,47,87,0.6)' }}
      >
        {rolLabel}
      </span>
    </div>
  )
}

function SectionCard({ title, action, actionHref, children }) {
  return (
    <div className="bg-white rounded-2xl px-5 py-4 border" style={{ borderColor: 'rgba(31,47,87,0.09)' }}>
      <div className="flex items-center justify-between mb-1">
        <p className="text-base font-black" style={{ color: NAVY }}>{title}</p>
        {action && (
          <Link href={actionHref ?? '#'}
                className="text-xs font-semibold transition-opacity hover:opacity-70"
                style={{ color: BLUE }}>
            {action}
          </Link>
        )}
      </div>
      {children}
    </div>
  )
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────
function Skeleton({ className = '', style = {} }) {
  return <div className={`animate-pulse rounded-xl bg-[#D1D9E6] ${className}`} style={style} />
}

function LoadingSkeleton() {
  return (
    <div className="p-6 md:px-10 md:py-8 flex flex-col gap-6" style={{ background: BG, minHeight: '100vh' }}>
      <Skeleton className="h-6 w-48" />
      <Skeleton className="h-14 w-96" />
      <div className="flex gap-4">
        {[0,1,2,3].map(i => <Skeleton key={i} className="flex-1 h-20 rounded-2xl" />)}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Skeleton className="h-96 rounded-2xl" />
        <div className="flex flex-col gap-4">
          <Skeleton className="h-36 rounded-2xl" />
          <Skeleton className="h-36 rounded-2xl" />
          <Skeleton className="h-36 rounded-2xl" />
        </div>
      </div>
    </div>
  )
}

const TABS = [
  { key: 'resumen',   label: 'Resumen',   countKey: null },
  { key: 'cajas',     label: 'Cajas',     countKey: 'cajas' },
  { key: 'almacenes', label: 'Almacenes', countKey: 'almacenes' },
  { key: 'empleados', label: 'Empleados', countKey: 'empleados' },
  { key: 'ventas',    label: 'Ventas',    countKey: null },
]

export default function Page() {
  const { id }   = useParams()
  const router   = useRouter()
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab]         = useState('resumen')

  useEffect(() => {
    if (!id) return
    setLoading(true)
    fetch(`/api/tienda/${id}/resumen`)
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  if (loading) return <LoadingSkeleton />

  if (!data || data.error) {
    return (
      <div className="p-10 flex flex-col items-center gap-3" style={{ background: BG, minHeight: '100vh' }}>
        <p className="font-bold text-lg" style={{ color: NAVY }}>No se pudo cargar la tienda</p>
        <button onClick={() => router.back()} className="text-sm font-semibold" style={{ color: BLUE }}>
          ← Volver
        </button>
      </div>
    )
  }

  const { tienda = {}, kpis = {}, cajas = [], almacenes = [], empleados = [] } = data
  const indicadores = tienda.indicadores ?? {}
  const initials    = getInitials(tienda.nombre ?? '')
  const avatarBg    = getAvatarColor(tienda.nombre ?? '')
  const createdAt   = formatDate(tienda.created_at ?? tienda.createdAt ?? tienda.fecha_apertura)

  const tabCounts = {
    cajas:     cajas.length     || indicadores.cajas     || 0,
    almacenes: almacenes.length || indicadores.almacenes || 0,
    empleados: empleados.length || indicadores.empleados || 0,
  }

  return (
    <div className="min-h-screen flex flex-col gap-6 p-6 md:px-10 md:py-8" style={{ background: BG }}>

      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-white text-sm font-black"
            style={{ background: avatarBg }}
          >
            {initials}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-black" style={{ color: NAVY }}>{tienda.nombre}</h1>
              {tienda.activa !== false && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(22,163,74,0.12)', color: '#16a34a' }}>
                  ● Activa
                </span>
              )}
            </div>
            <p className="text-sm mt-0.5" style={{ color: 'rgba(31,47,87,0.45)' }}>
              {tienda.codigo ?? `TIE-${String(tienda.id ?? id).padStart(4, '0')}`}
              {createdAt ? ` · creada el ${createdAt}` : ''}
              {tienda.direccion ? ` · ${tienda.direccion}` : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => router.push(`/dashboard/tiendas/${id}/editar`)}
            className="flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-xl text-white transition-opacity hover:opacity-90"
            style={{ background: NAVY }}
          >
            <Pencil size={14} />
            Editar datos
          </button>
          <button className="w-9 h-9 rounded-xl border flex items-center justify-center transition-colors hover:bg-white"
                  style={{ borderColor: 'rgba(31,47,87,0.18)', color: NAVY }}>
            <span className="text-base font-extrabold tracking-widest leading-none">···</span>
          </button>
        </div>
      </div>

      {/* ── Tabs ───────────────────────────────────────────────────── */}
      <div className="flex items-center gap-0 border-b" style={{ borderColor: 'rgba(31,47,87,0.1)' }}>
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className="flex items-center gap-1.5 px-4 py-3 text-sm font-semibold transition-colors relative"
            style={{ color: tab === t.key ? NAVY : 'rgba(31,47,87,0.45)' }}
          >
            {t.label}
            {t.countKey && tabCounts[t.countKey] > 0 && (
              <span className="text-xs font-bold" style={{ color: tab === t.key ? NAVY : 'rgba(31,47,87,0.4)' }}>
                {tabCounts[t.countKey]}
              </span>
            )}
            {tab === t.key && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t-full" style={{ background: NAVY }} />
            )}
          </button>
        ))}
      </div>

      {/* ── Resumen tab ────────────────────────────────────────────── */}
      {tab === 'resumen' && (
        <>
          {/* KPI row */}
          <div className="flex flex-col sm:flex-row gap-3">
            <KpiCard label="Ventas de hoy"    value={fmtMoney(kpis.ventas_hoy)} />
            <KpiCard label="Ventas del mes"   value={fmtMoney(kpis.ventas_mes)} />
            <KpiCard label="Productos con stock" value={kpis.productos_con_stock ?? '—'} />
            <KpiCard
              label="Por reponer"
              value={kpis.por_reponer ?? '—'}
              valueColor={kpis.por_reponer > 0 ? '#ea580c' : NAVY}
            />
          </div>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">

            {/* Left: datos + mapa */}
            <div className="flex flex-col gap-4">
              <div className="bg-white rounded-2xl px-5 py-5 border" style={{ borderColor: 'rgba(31,47,87,0.09)' }}>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-base font-black" style={{ color: NAVY }}>Datos de la tienda</p>
                  <button
                    onClick={() => router.push(`/dashboard/tiendas/${id}/editar`)}
                    className="flex items-center gap-1 text-xs font-semibold transition-opacity hover:opacity-70"
                    style={{ color: BLUE }}
                  >
                    <Pencil size={12} />
                    Editar
                  </button>
                </div>
                <div className="flex flex-col gap-3">
                  <InfoField label="Encargado"  value={tienda.responsable} />
                  <InfoField label="Teléfono"   value={tienda.telefono} />
                  <InfoField label="Correo"     value={tienda.email ?? tienda.correo} />
                  <InfoField label="Dirección"  value={tienda.direccion} />
                  <InfoField label="Referencia" value={tienda.referencia} />
                  <InfoField label="Horario"    value={tienda.horario} />
                </div>

                {/* Mapa placeholder */}
                <div
                  className="mt-5 rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-opacity hover:opacity-80"
                  style={{ height: 120, background: 'repeating-linear-gradient(45deg, #E1E7F0, #E1E7F0 8px, #D1D9E6 8px, #D1D9E6 16px)' }}
                  onClick={() => tienda.direccion && window.open(`https://maps.google.com/?q=${encodeURIComponent(tienda.direccion)}`, '_blank')}
                >
                  <MapPin size={18} style={{ color: 'rgba(31,47,87,0.4)' }} />
                  <span className="text-xs font-medium" style={{ color: 'rgba(31,47,87,0.5)' }}>
                    Ver en el mapa
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">

              <SectionCard
                title="Cajas"
                action="+ Agregar caja"
                actionHref={`/dashboard/caja/crear?tiendaId=${id}`}
              >
                {cajas.length === 0 ? (
                  <p className="text-sm py-3" style={{ color: 'rgba(31,47,87,0.4)' }}>Sin cajas registradas</p>
                ) : (
                  cajas.map((c, i) => <CajaRow key={c.id} caja={c} last={i === cajas.length - 1} />)
                )}
              </SectionCard>

              <SectionCard
                title="Almacenes"
                action="+ Agregar almacén"
                actionHref={`/dashboard/inventario/tienda/create`}
              >
                {almacenes.length === 0 ? (
                  <p className="text-sm py-3" style={{ color: 'rgba(31,47,87,0.4)' }}>Sin almacenes registrados</p>
                ) : (
                  almacenes.map((a, i) => <AlmacenRow key={a.id} almacen={a} last={i === almacenes.length - 1} />)
                )}
              </SectionCard>

              <SectionCard
                title="Empleados"
                action="+ Invitar"
                actionHref={`/dashboard/trabajadores/invitar?tiendaId=${id}`}
              >
                {empleados.length === 0 ? (
                  <p className="text-sm py-3" style={{ color: 'rgba(31,47,87,0.4)' }}>Sin empleados asignados</p>
                ) : (
                  empleados.map((e, i) => <EmpleadoRow key={e.i} empleado={e} last={i === empleados.length - 1} />)
                )}
              </SectionCard>

            </div>
          </div>
        </>
      )}

      {/* ── Other tabs (stubs) ─────────────────────────────────────── */}
      {tab !== 'resumen' && (
        <div className="bg-white rounded-2xl border p-10 flex flex-col items-center gap-3 text-center"
             style={{ borderColor: 'rgba(31,47,87,0.09)' }}>
          <p className="font-bold text-base" style={{ color: NAVY }}>
            Vista de {TABS.find(t => t.key === tab)?.label} en desarrollo
          </p>
          <p className="text-sm" style={{ color: 'rgba(31,47,87,0.45)' }}>
            Los datos ya están disponibles en la pestaña Resumen.
          </p>
        </div>
      )}

    </div>
  )
}
