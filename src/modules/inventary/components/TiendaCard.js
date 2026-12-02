'use client'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useRef, useState, useEffect } from 'react'
import { Plus, MinusCircle, Trash2 } from 'lucide-react'

const NAVY = '#1F2F57'
const TEAL = '#1EB3B2'
const BLUE = '#3960A9'

const AVATAR_COLORS = [NAVY, TEAL, BLUE, '#2D6A4F', '#744C99']

function getInitials(nombre = '') {
  return nombre.split(' ').filter(Boolean).map(w => w[0]?.toUpperCase() ?? '').slice(0, 2).join('') || 'T'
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

function InfoRow({ label, value }) {
  if (!value) return null
  return (
    <div className="flex items-start gap-3">
      <span className="text-xs w-[72px] shrink-0 mt-0.5" style={{ color: 'rgba(31,47,87,0.45)' }}>
        {label}
      </span>
      <span className="text-xs font-semibold leading-snug flex-1 min-w-0" style={{ color: NAVY }}>
        {value}
      </span>
    </div>
  )
}

function StatChip({ count, label, openCount }) {
  return (
    <div className="flex-1 rounded-xl px-3 py-2.5" style={{ background: 'rgba(31,47,87,0.04)' }}>
      <p className="text-xl font-black leading-none mb-1" style={{ color: NAVY }}>
        {count ?? '—'}
      </p>
      <p className="text-[11px] leading-tight" style={{ color: 'rgba(31,47,87,0.5)' }}>
        {label}
        {openCount != null && openCount > 0 && (
          <span style={{ color: TEAL }}> · {openCount} abierta</span>
        )}
      </p>
    </div>
  )
}

function MenuItem({ icon, label, sub, danger, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-start gap-3 px-4 py-2.5 text-left transition-colors hover:bg-gray-50"
    >
      <span className="mt-0.5 shrink-0" style={{ color: danger ? '#dc2626' : 'rgba(31,47,87,0.45)' }}>
        {icon}
      </span>
      <span className="flex flex-col min-w-0">
        <span className="text-sm font-semibold" style={{ color: danger ? '#dc2626' : NAVY }}>
          {label}
        </span>
        {sub && (
          <span className="text-xs mt-0.5 leading-snug" style={{ color: 'rgba(31,47,87,0.4)' }}>
            {sub}
          </span>
        )}
      </span>
    </button>
  )
}

export default function TiendaCard({ tienda, onEdit, onDelete, onToggleEstado }) {
  const router    = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef   = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [menuOpen])

  const initials  = getInitials(tienda.nombre)
  const avatarBg  = getAvatarColor(tienda.nombre)
  const createdAt = formatDate(tienda.created_at ?? tienda.createdAt ?? tienda.fecha_apertura)
  console.log("Tienda : ", tienda);
  const nAlmacenes     =  tienda?.indicadores.almacenes
  const nCajas         = tienda?.indicadores.cajas
  const nCajasAbiertas = tienda.cajas_abiertas  ?? tienda.cajas?.filter(c => c.abierta)?.length ?? null
  const nEmpleados     =  tienda.indicadores?.empleados

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.16 }}
      className="bg-white rounded-2xl flex flex-col overflow-visible"
      style={{ border: '1px solid rgba(31,47,87,0.1)', boxShadow: '0 1px 6px rgba(31,47,87,0.06)' }}
    >
      <div className="flex items-start gap-3.5 px-5 pt-5 pb-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center mr-2 justify-center shrink-0 text-white text-sm font-black"
          style={{ background: avatarBg }}
        >
          {initials}
        </div>
        <div className="min-w-0 ">
          <h3 className="text-base font-black truncate" style={{ color: NAVY }}>
            {tienda.nombre}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'rgba(31,47,87,0.4)' }}>
            {tienda.codigo ?? `TIE-${String(tienda.id).padStart(4, '0')}`}
            {createdAt ? ` · creada ${createdAt}` : ''}
          </p>
        </div>
      </div>

      <div className="mx-5" style={{ borderTop: '1px solid rgba(31,47,87,0.07)' }} />

      {/* ── Info rows ──────────────────────────────────────────── */}
      <div className="px-5 py-4 flex flex-col gap-2.5 flex-1">
        <InfoRow label="Encargado" value={tienda.responsable} />
        <InfoRow label="Dirección"  value={tienda.direccion} />
        <InfoRow label="Teléfono"   value={tienda.telefono} />
      </div>

      {/* ── Stat chips ─────────────────────────────────────────── */}
      <div className="px-5 pb-4 flex gap-2">
        <StatChip
          count={nAlmacenes}
          label={nAlmacenes === 1 ? 'Almacén' : 'Almacenes'}
        />
        <StatChip
          count={nCajas}
          label={nCajas === 1 ? 'Caja' : 'Cajas'}
          openCount={nCajasAbiertas}
        />
        <StatChip
          count={nEmpleados}
          label={nEmpleados === 1 ? 'Empleado' : 'Empleados'}
        />
      </div>

      {/* ── Footer buttons ─────────────────────────────────────── */}
      <div
        className="px-5 py-3.5 flex items-center gap-2"
        style={{ borderTop: '1px solid rgba(31,47,87,0.07)' }}
      >
        <button
          onClick={() => router.push(`/dashboard/tiendas/${tienda.id}`)}
          className="flex-1 text-sm font-semibold py-2 rounded-xl border text-center transition-colors hover:bg-blue-50"
          style={{ color: NAVY, borderColor: 'rgba(31,47,87,0.18)' }}
        >
          Ver detalle
        </button>
        <button
          onClick={() => onEdit(tienda)}
          className="flex-1 text-sm font-semibold py-2 rounded-xl border text-center transition-colors hover:bg-blue-50"
          style={{ color: NAVY, borderColor: 'rgba(31,47,87,0.18)' }}
        >
          Editar datos
        </button>

        {/* ··· dropdown */}
        <div ref={menuRef} className="relative shrink-0">
          <button
            onClick={() => setMenuOpen(p => !p)}
            className="w-10 h-9 rounded-xl border flex items-center justify-center transition-colors hover:bg-blue-50"
            style={{
              color: NAVY,
              borderColor: menuOpen ? BLUE : 'rgba(31,47,87,0.18)',
              background: menuOpen ? 'rgba(57,96,169,0.06)' : 'transparent',
            }}
          >
            <span className="text-base font-extrabold tracking-widest leading-none select-none">···</span>
          </button>

          {menuOpen && (
            <div
              className="absolute right-0 bottom-12 z-30 bg-white rounded-2xl shadow-xl border py-2 w-60"
              style={{ borderColor: 'rgba(31,47,87,0.1)' }}
            >
              <MenuItem
                icon={<Plus size={15} />}
                label="Agregar almacén"
                onClick={() => {
                  router.push(`/dashboard/inventario/tienda/create`)
                  setMenuOpen(false)
                }}
              />
              <MenuItem
                icon={<Plus size={15} />}
                label="Agregar caja"
                onClick={() => {
                  router.push(`/dashboard/caja/crear?tiendaId=${tienda.id}`)
                  setMenuOpen(false)
                }}
              />
              <div className="my-1.5 mx-3" style={{ borderTop: '1px solid rgba(31,47,87,0.07)' }} />
              <MenuItem
                icon={<MinusCircle size={15} />}
                label="Pausar tienda"
                sub="No se podrá vender ahí; nada se borra"
                onClick={() => { onToggleEstado(tienda); setMenuOpen(false) }}
              />
              <MenuItem
                icon={<Trash2 size={15} />}
                label="Eliminar tienda"
                sub="Solo si no tiene ventas"
                danger
                onClick={() => { onDelete(tienda.id); setMenuOpen(false) }}
              />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
