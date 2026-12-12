'use client'
import React, { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/Context/AuthContext'
import { useEmpresa } from '@/Context/EmpresaContext'
import ElegirNegocio from '@/components/Dashboard/ElegirNegocio'
import Link from 'next/link'
import {
  Plus, ChevronDown, TrendingUp, Lock, AlertTriangle, FileX,
  ArrowRight, Store, ShoppingCart, ChevronLeft, ChevronRight,
  Settings, CreditCard, MessageCircle
} from 'lucide-react'
import ShoppingCartIcon  from '@mui/icons-material/ShoppingCart'
import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import InventoryIcon     from '@mui/icons-material/Inventory'
import BadgeIcon         from '@mui/icons-material/Badge'

const NAVY = '#1F2F57'
const TEAL = '#1EB3B2'
const BLUE = '#3960A9'
const BG   = '#E1E7F0'

const DAYS   = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado']
const MONTHS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']

const NIVEL_LABEL = {
  999: 'Dueño',
  4:   'Administrador',
  3:   'Supervisor',
  2:   'Cajero',
  1:   'Vendedor',
  0:   'Invitado',
}

const MODULES = [
  {
    id: 'inventario',
    title: 'Inventario',
    subtitle: 'Productos y stock por talla',
    href: '/dashboard/inventario',
    Icon: InventoryIcon,
    iconBg: `rgba(57,96,169,0.13)`,
    iconColor: BLUE,
    links: [
      { label: 'Productos',      href: '/dashboard/inventario/productos' },
      { label: 'Ingresar stock', href: '/dashboard/inventario/productos/crear/lote' },
      { label: 'Reportes',       href: '/dashboard/inventario/reportes' },
    ],
  },
  {
    id: 'ventas',
    title: 'Punto de venta',
    subtitle: 'Cajas, ventas y clientes',
    href: '/dashboard/ventas',
    Icon: ShoppingCartIcon,
    iconBg: NAVY,
    iconColor: '#fff',
    links: [
      { label: 'Vender',   href: '/dashboard/ventas' },
      { label: 'Cajas',    href: '/dashboard/caja' },
      { label: 'Créditos', href: '/dashboard/creditos' },
    ],
  },
  {
    id: 'logistica',
    title: 'Logística',
    subtitle: 'Compras y mercadería que llega',
    href: '/dashboard/logistica',
    Icon: LocalShippingIcon,
    iconBg: TEAL,
    iconColor: '#fff',
    links: [
      { label: 'Órdenes de compra', href: '/dashboard/logistica' },
      { label: 'Recibir',           href: '/dashboard/logistica/recibir' },
    ],
  },
  {
    id: 'personal',
    title: 'Personal',
    subtitle: 'Empleados, roles y accesos',
    href: '/dashboard/trabajadores',
    Icon: BadgeIcon,
    iconBg: `rgba(57,96,169,0.13)`,
    iconColor: BLUE,
    links: [
      { label: 'Empleados',       href: '/dashboard/trabajadores' },
      { label: 'Roles',           href: '/dashboard/trabajadores/roles' },
      { label: 'Solicitudes',     href: '/dashboard/trabajadores/solicitudes', badge: 2 },
    ],
  },
]

function greeting(h) {
  if (h < 12) return 'Buenos días'
  if (h < 19) return 'Buenas tardes'
  return 'Buenas noches'
}

function formatDate(d) {
  const day  = DAYS[d.getDay()]
  const num  = d.getDate()
  const mon  = MONTHS[d.getMonth()]
  return `${day} ${num} de ${mon}`
}

function fmtMoney(n) {
  return `S/ ${Number(n || 0).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

function StatCard({ icon, iconBg, label, value, sub, subColor }) {
  return (
    <div className="flex items-start gap-4 bg-white rounded-2xl px-5 py-4 border flex-1 min-w-0"
         style={{ borderColor: 'rgba(31,47,87,0.08)' }}>
      <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
           style={{ background: iconBg }}>
        {icon}
      </div>
      <div className="flex flex-col min-w-0">
        <span className="text-xs font-medium mb-0.5" style={{ color: 'rgba(31,47,87,0.45)' }}>{label}</span>
        <span className="text-lg font-bold leading-tight truncate" style={{ color: NAVY }}>{value}</span>
        {sub && (
          <span className="text-xs font-semibold mt-0.5" style={{ color: subColor ?? TEAL }}>{sub}</span>
        )}
      </div>
    </div>
  )
}

function ModuleCard({ mod, router }) {
  return (
    <div
      className="bg-white rounded-2xl border flex flex-col cursor-pointer hover:shadow-md transition-shadow duration-200"
      style={{ borderColor: 'rgba(31,47,87,0.08)' }}
      onClick={() => router.push(mod.href)}
    >
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center"
               style={{ background: mod.iconBg }}>
            <mod.Icon sx={{ fontSize: 22, color: mod.iconColor }} />
          </div>
          <span className="text-sm font-semibold mt-1" style={{ color: 'rgba(31,47,87,0.3)' }}>
            <ArrowRight size={16} />
          </span>
        </div>

        <div>
          <p className="text-base font-bold" style={{ color: NAVY }}>{mod.title}</p>
          <p className="text-xs mt-0.5 leading-snug" style={{ color: 'rgba(31,47,87,0.5)' }}>
            {mod.subtitle}
          </p>
        </div>
      </div>

      <div className="border-t mx-5" style={{ borderColor: 'rgba(31,47,87,0.07)' }} />

      <div className="px-5 py-4 flex flex-wrap gap-2">
        {mod.links.map(link => (
          <Link
            key={link.label}
            href={link.href}
            onClick={e => e.stopPropagation()}
            className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border transition-colors hover:bg-blue-50"
            style={{ color: BLUE, borderColor: `rgba(57,96,169,0.2)` }}
          >
            {link.label}
            {link.badge ? (
              <span className="ml-1 w-4 h-4 rounded-full text-white text-[10px] flex items-center justify-center font-bold"
                    style={{ background: '#E53E3E' }}>
                {link.badge}
              </span>
            ) : null}
          </Link>
        ))}
      </div>
    </div>
  )
}

function NoTiendasBanner({ router }) {
  return (
    <div className="bg-white rounded-2xl border p-8 flex flex-col items-center gap-4 text-center"
         style={{ borderColor: 'rgba(31,47,87,0.08)' }}>
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
           style={{ background: `rgba(57,96,169,0.1)` }}>
        <Store size={28} style={{ color: BLUE }} />
      </div>
      <div>
        <p className="font-bold text-base" style={{ color: NAVY }}>Aún no tienes tiendas</p>
        <p className="text-sm mt-1" style={{ color: 'rgba(31,47,87,0.5)' }}>
          Crea tu primera tienda para ver las estadísticas del día aquí.
        </p>
      </div>
      <button
        onClick={() => router.push('/dashboard/inventario/tienda/create')}
        className="text-sm font-semibold px-4 py-2 rounded-xl text-white transition-opacity hover:opacity-90"
        style={{ background: NAVY }}
      >
        + Crear tienda
      </button>
    </div>
  )
}

function StatSkeleton() {
  return (
    <div className="flex items-start gap-4 bg-white rounded-2xl px-5 py-4 border flex-1 animate-pulse"
         style={{ borderColor: 'rgba(31,47,87,0.08)' }}>
      <div className="w-11 h-11 rounded-xl shrink-0" style={{ background: '#E1E7F0' }} />
      <div className="flex flex-col gap-2 flex-1">
        <div className="h-3 rounded w-20" style={{ background: '#E1E7F0' }} />
        <div className="h-5 rounded w-28" style={{ background: '#E1E7F0' }} />
        <div className="h-3 rounded w-16" style={{ background: '#E1E7F0' }} />
      </div>
    </div>
  )
}

export default function Page() {
  const router = useRouter()
  const { user } = useAuth()
  const { pantalla, empresas, loading: loadingEmpresa } = useEmpresa()

  const [now, setNow]                   = useState(new Date())
  const [tiendas, setTiendas]           = useState([])
  const [loadingTiendas, setLoading]    = useState(true)
  const [tiendaIdx, setTiendaIdx]       = useState(0)
  const [statsMap, setStatsMap]         = useState({})
  const [statsVisible, setStatsVisible] = useState(true)
  const [tiendaMenu, setTiendaMenu]     = useState(false)

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    fetch('/api/tienda')
      .then(r => r.json())
      .then(data => {
        const list = Array.isArray(data) ? data : (Array.isArray(data?.data) ? data.data : [])
        setTiendas(list)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (tiendas.length <= 1) return
    const id = setInterval(() => {
      setStatsVisible(false)
      setTimeout(() => {
        setTiendaIdx(p => (p + 1) % tiendas.length)
        setStatsVisible(true)
      }, 180)
    }, 5000)
    return () => clearInterval(id)
  }, [tiendas.length])

  useEffect(() => {
    const tienda = tiendas[tiendaIdx]
    if (!tienda || statsMap[tienda.id]) return
    const tid = tienda.id

    Promise.allSettled([
      fetch(`/api/analytics/ventas-diarias?tiendaId=${tid}&dias=2`).then(r => r.json()),
      fetch(`/api/producto/bajo-stock/${tid}`).then(r => r.json()),
    ]).then(([ventasRes, stockRes]) => {
      const dias = ventasRes.status === 'fulfilled' && Array.isArray(ventasRes.value?.data)
        ? ventasRes.value.data : []
      const hoy  = Number(dias[0]?.total_ventas ?? dias[0]?.total ?? 0)
      const ayer = Number(dias[1]?.total_ventas ?? dias[1]?.total ?? 0)
      const cambio = ayer > 0 ? Math.round(((hoy - ayer) / ayer) * 100) : null

      const stockData = stockRes.status === 'fulfilled' ? stockRes.value : null
      const bajoStock = Array.isArray(stockData?.data)
        ? stockData.data.length
        : (typeof stockData?.total === 'number' ? stockData.total : null)

      setStatsMap(prev => ({ ...prev, [tid]: { ventasHoy: hoy, cambio, bajoStock } }))
    })
  }, [tiendaIdx, tiendas])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'F2') { e.preventDefault(); router.push('/dashboard/ventas') }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [router])

  const changeTienda = useCallback((newIdx) => {
    setStatsVisible(false)
    setTimeout(() => { setTiendaIdx(newIdx); setStatsVisible(true) }, 180)
    setTiendaMenu(false)
  }, [])

  const tiendaActual = tiendas[tiendaIdx]
  const stats        = tiendaActual ? statsMap[tiendaActual.id] : undefined
  const nombre       = user?.nombre_completo?.split(' ')[0] || user?.email?.split('@')[0] || 'Usuario'
  const roleLabel    = NIVEL_LABEL[user?.nivel_permiso] ?? 'Usuario'

  const ventasSub = stats?.cambio != null
    ? (stats.cambio >= 0
        ? `▲ ${stats.cambio}% vs ayer`
        : `▼ ${Math.abs(stats.cambio)}% vs ayer`)
    : 'vs ayer'
  const ventasSubColor = (stats?.cambio ?? 0) >= 0 ? '#16a34a' : '#dc2626'

  if (loadingEmpresa) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: BG }}>
        <div className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
             style={{ borderColor: `${TEAL} transparent ${TEAL} ${TEAL}` }} />
      </div>
    )
  }

  if (pantalla === 'elegir_negocio' || (pantalla !== 'dashboard' && empresas.length === 0)) {
    return <ElegirNegocio />
  }

  return (
    <div className="min-h-screen p-6 md:px-10 md:py-8 flex flex-col gap-8" style={{ background: BG }}>

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-3xl font-black tracking-tight" style={{ color: NAVY }}>
              {greeting(now.getHours())}, {nombre}
            </h1>
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-full border"
              style={{ color: NAVY, borderColor: `rgba(31,47,87,0.25)` }}
            >
              {roleLabel}
            </span>
          </div>

          <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
            <span className="text-sm" style={{ color: 'rgba(31,47,87,0.5)' }}>
              {formatDate(now)}
            </span>
            {tiendaActual && (
              <>
                <span style={{ color: 'rgba(31,47,87,0.3)' }}>·</span>
                <div className="relative">
                  <button
                    onClick={() => setTiendaMenu(p => !p)}
                    className="flex items-center gap-0.5 text-sm font-semibold transition-opacity hover:opacity-80"
                    style={{ color: TEAL }}
                  >
                    {tiendaActual.nombre}
                    <ChevronDown size={14} />
                  </button>

                  {tiendaMenu && tiendas.length > 1 && (
                    <div
                      className="absolute left-0 top-7 z-20 bg-white rounded-xl shadow-lg border py-1.5 min-w-44"
                      style={{ borderColor: 'rgba(31,47,87,0.1)' }}
                    >
                      {tiendas.map((t, i) => (
                        <button
                          key={t.id}
                          onClick={() => changeTienda(i)}
                          className="w-full text-left px-4 py-2 text-sm font-medium hover:bg-blue-50 transition-colors"
                          style={{ color: i === tiendaIdx ? TEAL : NAVY, fontWeight: i === tiendaIdx ? 700 : 500 }}
                        >
                          {t.nombre}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
            {!loadingTiendas && tiendas.length === 0 && (
              <>
                <span style={{ color: 'rgba(31,47,87,0.3)' }}>·</span>
                <button
                  onClick={() => router.push('/dashboard/inventario/tienda/create')}
                  className="text-sm font-semibold transition-opacity hover:opacity-80"
                  style={{ color: TEAL }}
                >
                  + Crear tienda
                </button>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => router.push('/dashboard/inventario/productos/crear')}
            className="flex items-center gap-1.5 text-sm font-semibold px-4 py-2.5 rounded-xl border bg-white transition-colors hover:bg-blue-50"
            style={{ color: NAVY, borderColor: `rgba(31,47,87,0.2)` }}
          >
            <Plus size={15} />
            Nuevo producto
          </button>
          <button
            onClick={() => router.push('/dashboard/ventas')}
            className="flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl text-white transition-opacity hover:opacity-90"
            style={{ background: NAVY }}
          >
            <ShoppingCart size={15} />
            Ir a vender
            <kbd className="text-[10px] px-1.5 py-0.5 rounded font-mono text-white/60"
                 style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}>
              F2
            </kbd>
          </button>
        </div>
      </div>

      {/* ── Stats Carousel ──────────────────────────────────────── */}
      {!loadingTiendas && tiendas.length === 0 ? (
        <NoTiendasBanner router={router} />
      ) : (
        <section>
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-bold uppercase tracking-widest"
               style={{ color: 'rgba(31,47,87,0.4)' }}>
              Hoy en tu tienda
            </p>

            {tiendas.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => changeTienda((tiendaIdx - 1 + tiendas.length) % tiendas.length)}
                  className="w-6 h-6 rounded-full flex items-center justify-center transition-colors hover:bg-white"
                  style={{ color: 'rgba(31,47,87,0.4)' }}
                >
                  <ChevronLeft size={14} />
                </button>
                <div className="flex items-center gap-1">
                  {tiendas.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => changeTienda(i)}
                      className="rounded-full transition-all duration-300"
                      style={{
                        width: i === tiendaIdx ? 20 : 6,
                        height: 6,
                        background: i === tiendaIdx ? TEAL : 'rgba(31,47,87,0.2)',
                      }}
                    />
                  ))}
                </div>
                <button
                  onClick={() => changeTienda((tiendaIdx + 1) % tiendas.length)}
                  className="w-6 h-6 rounded-full flex items-center justify-center transition-colors hover:bg-white"
                  style={{ color: 'rgba(31,47,87,0.4)' }}
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            )}
          </div>

          {/* Stat cards */}
          {loadingTiendas ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[0,1,2,3].map(i => <StatSkeleton key={i} />)}
            </div>
          ) : (
            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-3"
              style={{ opacity: statsVisible ? 1 : 0, transition: 'opacity 0.18s ease' }}
            >
              {/* Ventas */}
              <StatCard
                iconBg="rgba(57,96,169,0.10)"
                icon={<TrendingUp size={20} style={{ color: BLUE }} />}
                label="Ventas de hoy"
                value={stats ? fmtMoney(stats.ventasHoy) : '—'}
                sub={stats ? ventasSub : undefined}
                subColor={stats ? ventasSubColor : undefined}
              />

              {/* Caja */}
              <StatCard
                iconBg="rgba(30,179,178,0.10)"
                icon={<Lock size={20} style={{ color: TEAL }} />}
                label={tiendaActual?.nombre ?? 'Caja'}
                value="Caja"
                sub="Ver estado →"
                subColor={TEAL}
              />

              {/* Stock bajo */}
              <StatCard
                iconBg="rgba(234,88,12,0.10)"
                icon={<AlertTriangle size={20} style={{ color: '#ea580c' }} />}
                label="Por reponer"
                value={stats?.bajoStock != null ? `${stats.bajoStock} con stock bajo` : '—'}
                sub={stats?.bajoStock ? undefined : undefined}
              />

              {/* SUNAT */}
              <StatCard
                iconBg="rgba(220,38,38,0.08)"
                icon={<FileX size={20} style={{ color: '#dc2626' }} />}
                label="SUNAT"
                value="Sin alertas"
              />
            </div>
          )}
        </section>
      )}

      {/* ── Módulos ─────────────────────────────────────────────── */}
      <section className="flex flex-col gap-4">
        <h2 className="text-base font-bold" style={{ color: NAVY }}>
          ¿Qué quieres hacer hoy?
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {MODULES.map(mod => (
            <ModuleCard key={mod.id} mod={mod} router={router} />
          ))}
        </div>
      </section>

      {/* ── Footer links ─────────────────────────────────────────── */}
      <div className="flex items-center gap-6 pb-2">
        <Link href="/dashboard/configuracion"
              className="flex items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: BLUE }}>
          <Settings size={13} />
          Configuración
        </Link>
        <Link href="/dashboard/plan"
              className="flex items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: BLUE }}>
          <CreditCard size={13} />
          Mi plan
        </Link>
        <a href="https://wa.me/51999999999"
           target="_blank"
           rel="noopener noreferrer"
           className="flex items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-70"
           style={{ color: BLUE }}>
          <MessageCircle size={13} />
          Ayuda por WhatsApp
        </a>
      </div>

    </div>
  )
}
