'use client'
import React, { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import {
  Play, ArrowRight, Check, ChevronDown,
  ScanBarcode, Layers, FileText, Smartphone, CreditCard, BarChart2,
  Store, Printer, ClipboardList, Receipt, Calculator,
} from 'lucide-react'

const WA_LINK = 'https://chat.whatsapp.com/HggFXzBP8YXIEYBjf73vGk'

function WhatsAppIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

/* Sparkline helper — defined outside to avoid re-creation on render */
function Sparkline({ points = [12, 18, 15, 24, 22, 30, 28, 36, 34, 46] }) {
  const W = 130, H = 70
  const max = Math.max(...points), min = Math.min(...points)
  const xy = points.map((v, i) => [
    (i / (points.length - 1)) * W,
    H - 6 - ((v - min) / (max - min || 1)) * (H - 14),
  ])
  const d = xy.reduce((acc, [x, y], i, a) => {
    if (i === 0) return `M${x},${y}`
    const [x0, y0] = a[i - 2] ?? a[i - 1]
    const [x1, y1] = a[i - 1]
    const [x3, y3] = a[i + 1] ?? [x, y]
    const c1 = [x1 + (x - x0) / 6, y1 + (y - y0) / 6]
    const c2 = [x  - (x3 - x1) / 6, y - (y3 - y1) / 6]
    return `${acc} C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${x},${y}`
  }, '')
  return (
    <svg style={{ position: 'absolute', right: 16, top: 22, width: 100, height: 54, pointerEvents: 'none' }}
      viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="pvGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b6fd8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#3b6fd8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L${W},${H} L0,${H} Z`} fill="url(#pvGrad)" />
      <path d={d} fill="none" stroke="#2f5fc9" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

const MODULES = [
  { key: 'inventario',  title: 'Inventario',     sub: 'Productos y stock por talla',    img: '/assets/Iconos/icon-inventario.png',   chips: ['Productos', 'Ingresar stock', 'Reportes'], badge: null },
  { key: 'venta',       title: 'Punto de venta', sub: 'Cajas, ventas y clientes',       img: '/assets/Iconos/icon-punto-venta.png',  chips: ['Vender', 'Cajas', 'Créditos'],             badge: null },
  { key: 'logistica',   title: 'Logística',       sub: 'Compras y mercadería que llega', img: '/assets/Iconos/icon-logistica.png',    chips: ['Órdenes de compra', 'Recibir'],            badge: null },
  { key: 'personal',    title: 'Personal',        sub: 'Empleados, roles y accesos',     img: '/assets/Iconos/icon-personal.png',     chips: ['Empleados', 'Roles', 'Solicitudes'],       badge: 'Solicitudes' },
]

function AppPreview() {
  /* ── estilos reutilizables ── */
  const card = { background: '#fff', borderRadius: 16, boxShadow: '0 4px 20px rgba(28,54,110,0.08)', border: '1px solid rgba(227,233,243,0.7)' }
  const kpiIcon = (bg, color) => ({ flexShrink: 0, width: 42, height: 42, display: 'grid', placeItems: 'center', borderRadius: 11, background: bg, color })

  return (
    <div className="rounded-t-2xl overflow-hidden" style={{ boxShadow: '0 -8px 60px rgba(30,179,178,0.14)', border: '1px solid rgba(255,255,255,0.12)', borderBottom: 'none' }}>
      <div style={{ zoom: 0.65 }}>
      <div style={{ background: 'linear-gradient(180deg,#e9eff8 0%,#eef2f9 60%,#f1f4fa 100%)', fontFamily: '"Inter","Segoe UI",system-ui,sans-serif', color: '#12224a', WebkitFontSmoothing: 'antialiased' }}>

        {/* ── TopBar ── */}
        <header style={{ height: 60, padding: '0 24px', display: 'flex', flexDirection: 'row', justifyContent : 'space-between', alignItems: 'center', gap: 20, background: '#14295a', color: '#fff' }}>
          {/* Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <svg width={32} height={32} viewBox="0 0 40 40" aria-hidden="true">
              <circle cx="20" cy="20" r="17" fill="none" stroke="#fff" strokeWidth="3.4" strokeDasharray="88 20" strokeLinecap="round" transform="rotate(130 20 20)" />
              <path d="M15 31V13h7a6 6 0 0 1 0 12h-4" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: '-0.01em' }}>
              Punto de Venta <strong style={{ color: '#2ed3d3', fontWeight: 700 }}>360</strong>
            </span>
          </div>

          {/* Search */}
          <div style={{ height: 40, width : 800, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px', borderRadius: 11, background: '#fff', color: '#6b7590', fontSize: 13, boxShadow: '0 2px 10px rgba(0,0,0,0.12)' }}>
            <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <span className='flex-1' >Buscar funcionalidad...</span>
            <div style={{ display: 'flex', gap: 5 }}>
              {['⌘', 'K'].map(k => (
                <kbd key={k} style={{ minWidth: 20, height: 20, display: 'grid', placeItems: 'center', fontSize: 10, color: '#8a93a8', border: '1px solid #dfe4ee', borderRadius: 4, background: '#f7f9fc', fontFamily: 'inherit' }}>{k}</kbd>
              ))}
            </div>
          </div>

          {/* Right */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ position: 'relative', width: 36, height: 36, display: 'grid', placeItems: 'center' }}>
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
              <span style={{ position: 'absolute', top: 6, right: 6, width: 9, height: 9, borderRadius: '50%', background: '#ff8a1f', border: '2px solid #14295a' }} />
            </div>
            <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#1b3570', border: '1px solid rgba(255,255,255,0.15)', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 700 }}>AFP</div>
          </div>
        </header>

        {/* ── Main ── */}
        <div style={{ padding: '28px 32px 36px' }}>

          {/* Page header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap', marginBottom: 32 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', color: '#12224a' }}>Buenas noches, Empresario</h1>
                <span style={{ padding: '4px 12px', fontSize: 12, fontWeight: 600, border: '1.5px solid #c9d2e3', borderRadius: 999, background: 'rgba(255,255,255,0.65)' }}>Usuario</span>
              </div>
              <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: '#5f6b85' }}>
                Miércoles 9 de diciembre
                <span style={{ color: '#9aa4b8' }}>·</span>
                <span style={{ fontWeight: 600, color: '#0fa3a3', display: 'flex', alignItems: 'center', gap: 3 }}>
                  Tienda Principal
                  <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}><path d="m6 9 6 6 6-6"/></svg>
                </span>
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button style={{ height: 42, padding: '0 16px', display: 'inline-flex', alignItems: 'center', gap: 7, borderRadius: 11, fontSize: 13, fontWeight: 700, background: '#fff', border: '1px solid #e3e9f3', boxShadow: '0 2px 8px rgba(28,54,110,0.08)', color: '#12224a', cursor: 'default' }}>
                <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}><path d="M12 5v14M5 12h14"/></svg>
                Nuevo producto
              </button>
              <button style={{ height: 44, padding: '0 16px', display: 'inline-flex', alignItems: 'center', gap: 8, borderRadius: 11, fontSize: 13, fontWeight: 700, background: '#14295a', color: '#fff', boxShadow: '0 6px 18px rgba(20,41,90,0.28)', cursor: 'default' }}>
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h2.6l2.4 11.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L21.5 7H6"/></svg>
                Ir a vender
                <span style={{ padding: '2px 6px', fontSize: 10, fontWeight: 600, borderRadius: 5, background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.22)' }}>F2</span>
              </button>
            </div>
          </div>

          {/* HOY EN TU TIENDA */}
          <p style={{ margin: '0 0 14px', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: '#5d6986', textTransform: 'uppercase' }}>Hoy en tu tienda</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 14, marginBottom: 32 }}>

            {/* Ventas */}
            <div style={{ ...card, position: 'relative', minHeight: 100, padding: '16px 18px', display: 'flex', alignItems: 'flex-start', gap: 14, overflow: 'hidden' }}>
              <div style={kpiIcon('#eaf0fc', '#2f5fc9')}>
                <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>
              </div>
              <div>
                <span style={{ fontSize: 11, color: '#5f6b85' }}>Ventas de hoy</span>
                <strong style={{ display: 'block', fontSize: 19, fontWeight: 800, letterSpacing: '-0.01em', color: '#12224a', lineHeight: 1.1, marginTop: 2 }}>S/ 12,840.00</strong>
                <span style={{ fontSize: 11, color: '#12a150', fontWeight: 700 }}>▲ +8.4% vs ayer</span>
              </div>
              <Sparkline />
            </div>

            {/* Caja */}
            <div style={{ ...card, position: 'relative', minHeight: 100, padding: '16px 18px', display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <div style={kpiIcon('#e5f7f6', '#12a5a2')}>
                <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
              </div>
              <div>
                <span style={{ fontSize: 11, color: '#5f6b85' }}>Tienda PIPO</span>
                <strong style={{ display: 'block', fontSize: 17, fontWeight: 800, color: '#12224a', marginTop: 2 }}>Caja</strong>
                <strong style={{ display: 'block', fontSize: 15, fontWeight: 800, color: '#12a150' }}>S/ 3,250.00</strong>
              </div>
              <span style={{ position: 'absolute', right: 16, bottom: 14, display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 700, color: '#0fa3a3' }}>
                Ver estado
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </span>
            </div>

            {/* Por reponer */}
            <div style={{ ...card, minHeight: 100, padding: '16px 18px', display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <div style={kpiIcon('#fff1e6', '#f06a0f')}>
                <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg>
              </div>
              <div>
                <span style={{ fontSize: 11, color: '#5f6b85' }}>Por reponer</span>
                <strong style={{ display: 'block', fontSize: 17, fontWeight: 800, color: '#12224a', marginTop: 2 }}>15 productos</strong>
                <span style={{ fontSize: 11, color: '#5f6b85' }}>Stock bajo ({'<'} mínimo)</span>
              </div>
            </div>

            {/* SUNAT */}
            <div style={{ ...card, minHeight: 100, padding: '16px 18px', display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <div style={kpiIcon('#fdecee', '#e0313f')}>
                <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M9.5 12.5l5 5M14.5 12.5l-5 5"/></svg>
              </div>
              <div>
                <span style={{ fontSize: 11, color: '#5f6b85' }}>SUNAT</span>
                <strong style={{ display: 'block', fontSize: 17, fontWeight: 800, color: '#e0313f', marginTop: 2 }}>2 alertas</strong>
                <span style={{ fontSize: 11, color: '#5f6b85' }}>Tickets fuera de plazo</span>
              </div>
            </div>
          </div>

          {/* Módulos */}
          <h2 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 700, color: '#12224a' }}>¿Qué quieres hacer hoy?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 14, marginBottom: 28 }}>
            {MODULES.map(m => (
              <div key={m.key} style={{ ...card, overflow: 'hidden' }}>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', minHeight: 120, padding: '32px 18px 16px', borderBottom: '1px solid #edf1f7' }}>
                  <div>
                    <h3 style={{ margin: '0 0 5px', fontSize: 14, fontWeight: 700, color: '#12224a' }}>{m.title}</h3>
                    <p style={{ margin: 0, fontSize: 11, color: '#5f6b85' }}>{m.sub}</p>
                  </div>
                  <img src={m.img} alt="" style={{ width: 90, height: 76, objectFit: 'contain', marginBottom: -6, mixBlendMode: 'multiply' }} />
                  <span style={{ position: 'absolute', top: 16, right: 16, color: '#5d6986' }}>
                    <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                  </span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '14px 18px' }}>
                  {m.chips.map(c => (
                    <span key={c} style={{ position: 'relative', height: 29, padding: '0 11px', display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 700, color: '#1c3a8a', border: '1px solid #dbe2ee', borderRadius: 999, background: '#fff' }}>
                      {c}
                      {m.badge === c && (
                        <span style={{ minWidth: 17, height: 17, padding: '0 4px', display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 700, color: '#fff', background: '#e0222f', borderRadius: 999 }}>2</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Footer links */}
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            {[
              { path: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></>, label: 'Configuración' },
              { path: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></>, label: 'Mi plan' },
              { path: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>, label: 'Ayuda por WhatsApp' },
            ].map(x => (
              <span key={x.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#1f4fb8', fontWeight: 600 }}>
                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">{x.path}</svg>
                {x.label}
              </span>
            ))}
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}

function FaqItem({ q, a, open, onToggle }) {
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: '1px solid rgba(31,47,87,0.09)' }}>
      <button onClick={onToggle} className="w-full flex items-center justify-between px-5 py-4 text-left gap-4 bg-white hover:bg-gray-50 transition-colors">
        <span className="text-sm font-semibold" style={{ color: '#1F2F57' }}>{q}</span>
        <ChevronDown size={15} className={`transition-transform shrink-0 ${open ? 'rotate-180' : ''}`} style={{ color: '#1EB3B2' }} />
      </button>
      {open && (
        <div className="px-5 pb-4 bg-white">
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(31,47,87,0.6)' }}>{a}</p>
        </div>
      )}
    </div>
  )
}


const PAIN_POINTS = [
  {
    icon: <ClipboardList size={22} />,
    title: '«¿Tenemos la 40 en negro?»',
    prob: 'Nadie lo sabe hasta ir al almacén, y el cliente se va.',
    sol: 'Lo ves en el celular en 2 segundos.',
  },
  {
    icon: <Receipt size={22} />,
    title: 'Boletas a mano',
    prob: 'Y el miedo de que SUNAT te multe por un error.',
    sol: 'Cada venta emite su boleta sola.',
  },
  {
    icon: <Calculator size={22} />,
    title: 'La caja no cuadra',
    prob: 'Al cierre faltan S/ 50 y nadie sabe por qué.',
    sol: 'El cierre te dice la diferencia exacta.',
  },
]

const FEATURES_MAIN = [
  { icon: <ScanBarcode size={22} />, title: 'Vende escaneando', desc: 'Apunta al código o QR y se agrega solo, con su talla y precio.' },
  { icon: <Layers size={22} />, title: 'Stock por talla y color', desc: 'Sabe qué talla te falta y recibe un aviso antes de que se agote.' },
  { icon: <FileText size={22} />, title: 'Boletas a SUNAT', desc: 'Automáticas en cada venta. Si SUNAT rechaza una, te decimos por qué.' },
]

const VIDEO_TL = [
  { t: '0:00', l: 'Escanear y cobrar' },
  { t: '0:35', l: 'La boleta llega a SUNAT' },
  { t: '1:08', l: 'Ver el stock por talla' },
  { t: '1:38', l: 'Vender desde el celular' },
  { t: '2:05', l: 'Cerrar la caja' },
]

const STEPS = [
  { n: '1', title: 'Crea tu cuenta',        desc: 'Tu correo, tus datos y el RUC de tu negocio.',          cta: '3 minutos',                  dotBg: '#1F2F57' },
  { n: '2', title: 'Sube tus productos',    desc: 'Escanéalos con el celular o importa tu Excel.',          cta: 'Te ayudamos por WhatsApp',   dotBg: '#3960A9' },
  { n: '3', title: 'Vende y emite boletas', desc: 'Invita a tus vendedores con un enlace.',                 cta: 'Desde el primer día',        dotBg: '#1EB3B2' },
]

const PLANS = [
  { name: 'Básico', pm: 49, pa: 39, desc: 'Una tienda que recién empieza', features: ['1 tienda y 1 caja', '2 usuarios', 'Boletas y facturas SUNAT', 'Stock por talla y color'], highlight: false },
  { name: 'Negocio', pm: 89, pa: 72, desc: 'Varias tiendas y vendedores en el piso', features: ['Hasta 3 tiendas', '8 usuarios', 'App del celular para vendedores', 'Créditos a clientes y reportes'], highlight: true },
  { name: 'Pro', pm: 149, pa: 119, desc: 'Cadenas con almacén central', features: ['Tiendas ilimitadas', 'Usuarios ilimitados', 'Órdenes de compra y traslados', 'Soporte prioritario por WhatsApp'], highlight: false },
]

const FAQS = [
  { q: '¿Necesito tarjeta para la prueba gratis?', a: 'No. Usas todo el Plan Negocio durante 30 días sin pagar nada. Al final eliges si quieres seguir.' },
  { q: '¿Qué pasa cuando terminan los 30 días?', a: 'Tu cuenta pasa a solo lectura. Tus datos se conservan y puedes activar un plan cuando quieras.' },
  { q: '¿Puedo subir mis productos desde Excel?', a: 'Sí. Tienes una plantilla lista para llenar y subir de una sola vez todos tus productos con tallas y precios.' },
  { q: '¿Las boletas de la prueba son reales?', a: 'Sí. Desde el primer día emites comprobantes reales válidos ante SUNAT, con tu RUC.' },
  { q: '¿Me ayudan a empezar?', a: 'Sí. Tienes soporte por WhatsApp para configurar tu caja, subir productos y hacer las primeras ventas.' },
]

export default function LandingPage() {
  const router = useRouter()
  const [openFaq, setOpenFaq] = useState(null)
  const [billing, setBilling] = useState('m')
  const [activeFeature, setActiveFeature] = useState(0)
  const [featVisible, setFeatVisible] = useState(false)
  const featRef = useRef(null)
  const goSignup = () => router.push('/signup')

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % FEATURES_MAIN.length)
    }, 2000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const el = featRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setFeatVisible(true) },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen font-sans bg-white">

      <section  className="bg-white px-4 pt-1">
        <div style={{ background: 'linear-gradient(170deg, #101828 0%, #1A2744 100%)' }} className="flex-1  mx-auto px-6 pt-28 pb-0 flex flex-col items-center text-center rounded-xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-6"
            style={{ background: 'rgba(30,179,178,0.12)', color: '#1EB3B2', border: '1px solid rgba(30,179,178,0.25)' }}>
            Hecho para la tienda
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-[58px] font-extrabold leading-[1.1] tracking-tight text-white mb-5 max-w-3xl">
            Deja el cuaderno.<br />
            Tu tienda ya puede ser{' '}
            <span style={{ color: '#1EB3B2' }}>digital.</span>
          </h1>
          <p className="text-base md:text-lg mb-8 max-w-xl" style={{ color: 'rgba(255,255,255,0.55)' }}>
            Vende escaneando, controla tu stock, vende rápido y fácil, y emite boletas a SUNAT desde donde quieras.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <button onClick={goSignup} className="px-6 py-3 rounded-xl text-sm font-bold text-white transition-opacity hover:opacity-90" style={{ background: '#1EB3B2' }}>
              Prueba gratis 30 días
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-opacity hover:opacity-80"
              style={{ color: 'rgba(255,255,255,0.75)', border: '1.5px solid rgba(255,255,255,0.18)' }}>
              <Play size={13} fill="currentColor" /> Ver video · 2 min
            </button>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mb-14">
            {['Sin tarjeta', 'Sin instalar nada', 'Ayuda por WhatsApp'].map(t => (
              <span key={t} className="flex items-center gap-1.5 text-xs font-medium" style={{ color: 'rgba(255,255,255,0.45)' }}>
                <Check size={13} style={{ color: '#1EB3B2' }} /> {t}
              </span>
            ))}
          </div>
          {/* App preview */}
          <div className="w-full max-w-5xl">
            <AppPreview />
          </div>
        </div>
      </section>

      {/* ═══ WORKS WITH ═══ */}
      <section className="py-14 px-6 bg-white" style={{ borderBottom: '1px solid rgba(31,47,87,0.07)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-xl font-bold mb-8" style={{ color: '#1F2F57' }}>
            Funciona con lo que tu tienda{' '}
            <span style={{ color: '#1EB3B2' }}>ya usa</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { icon: <FileText size={15} />, label: 'SUNAT · Nubefact' },
              { icon: <Smartphone size={15} />, label: 'Yape y Plin' },
              { icon: <ScanBarcode size={15} />, label: 'Lectores de código' },
              { icon: <Printer size={15} />, label: 'Impresoras 80 mm' },
              { icon: <CreditCard size={15} />, label: 'Tarjetas y POS' },
            ].map(item => (
              <span key={item.label}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
                style={{ background: '#fff', color: 'rgba(31,47,87,0.65)', border: '1.5px solid rgba(31,47,87,0.12)' }}>
                <span style={{ color: 'rgba(31,47,87,0.4)' }}>{item.icon}</span>
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PAIN POINTS ═══ */}
      <section className="py-20 px-6 md:px-16 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-6"
              style={{ background: 'rgba(30,179,178,0.08)', color: '#1EB3B2', border: '1px solid rgba(30,179,178,0.2)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-current" /> El problema
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mt-4" style={{ color: '#1F2F57' }}>
              ¿Todavía llevas tu tienda{' '}
              <span style={{ color: '#1EB3B2' }}>en cuaderno?</span>
            </h2>
            <p className="text-base mt-4" style={{ color: 'rgba(31,47,87,0.5)' }}>
              Si te pasa alguna de estas, estás perdiendo tiempo y plata cada día.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PAIN_POINTS.map((p, i) => (
              <div key={i} className="rounded-2xl p-7 flex flex-col gap-5" style={{ background: '#F7F9FC', border: '1px solid rgba(31,47,87,0.06)' }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'rgba(31,47,87,0.07)', color: 'rgba(31,47,87,0.5)' }}>
                  {p.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold mb-2" style={{ color: '#1F2F57' }}>{p.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(31,47,87,0.55)' }}>{p.prob}</p>
                </div>
                <div className="flex items-start gap-2 pt-4" style={{ borderTop: '1px solid rgba(31,47,87,0.07)' }}>
                  <Check size={14} className="shrink-0 mt-0.5" style={{ color: '#1EB3B2' }} />
                  <span className="text-sm font-semibold" style={{ color: '#1F2F57' }}>{p.sol}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section id="funciones" className="py-20 px-6 md:px-16 bg-white" ref={featRef}>
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-6"
            style={{ background: 'rgba(30,179,178,0.08)', color: '#1EB3B2', border: '1px solid rgba(30,179,178,0.2)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-current" /> Funciones
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4" style={{ color: '#1F2F57' }}>
            Todo lo que tu tienda necesita,{' '}
            <span style={{ color: '#1EB3B2' }}>en un solo lugar</span>
          </h2>
          <p className="text-base mb-14" style={{ color: 'rgba(31,47,87,0.5)' }}>
            Hecho para vender rápido, no para complicarte.
          </p>

          {/* Cards con auto-rotate */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
            {FEATURES_MAIN.map((f, i) => {
              const isActive = i === activeFeature
              return (
                <div key={i} style={{
                  opacity: featVisible ? 1 : 0,
                  transform: featVisible ? 'translateY(0)' : 'translateY(28px)',
                  transition: `opacity 0.55s ease ${i * 0.12}s, transform 0.55s ease ${i * 0.12}s`,
                }}>
                  <div
                    onClick={() => setActiveFeature(i)}
                    className="rounded-2xl p-7 h-full flex flex-col text-left cursor-pointer"
                    style={{
                      background: isActive ? 'linear-gradient(145deg, #1A2B55 0%, #25407A 100%)' : '#fff',
                      border: isActive ? 'none' : '1.5px solid rgba(31,47,87,0.1)',
                      boxShadow: isActive ? '0 24px 64px rgba(26,43,85,0.28)' : '0 2px 12px rgba(31,47,87,0.04)',
                      transform: isActive ? 'scale(1.05)' : 'scale(1)',
                      transition: 'background 0.4s ease, border 0.4s ease, box-shadow 0.4s ease, transform 0.4s ease',
                    }}>
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                      style={{
                        background: isActive ? 'rgba(30,179,178,0.18)' : 'rgba(31,47,87,0.07)',
                        color: isActive ? '#1EB3B2' : 'rgba(31,47,87,0.45)',
                        transition: 'background 0.4s ease, color 0.4s ease',
                      }}>
                      {f.icon}
                    </div>
                    <h3 className="text-lg font-bold mb-3"
                      style={{ color: isActive ? '#fff' : '#1F2F57', transition: 'color 0.3s ease' }}>
                      {f.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-6 flex-1"
                      style={{ color: isActive ? 'rgba(255,255,255,0.62)' : 'rgba(31,47,87,0.55)', transition: 'color 0.3s ease' }}>
                      {f.desc}
                    </p>
                    <button className="flex items-center gap-1.5 text-sm font-semibold hover:gap-2.5 transition-all"
                      style={{ color: '#1EB3B2' }}>
                      Ver cómo <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══ SCREENSHOTS ═══ */}
      <section className="py-20 px-6 md:px-16" style={{ background: '#F4F7FB' }}>
        <div className="max-w-6xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-6"
            style={{ background: 'rgba(30,179,178,0.08)', color: '#1EB3B2', border: '1px solid rgba(30,179,178,0.2)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-current" /> Así se ve por dentro
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-12" style={{ color: '#1F2F57' }}>
            Mira cómo PuntoVenta360{' '}
            <span style={{ color: '#1EB3B2' }}>ordena</span>
            <br />tus ventas, tu stock y tu equipo
          </h2>

          {/* Top: gran tarjeta izquierda + 2 apiladas derecha */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-4">

            {/* Cajas en vivo */}
            <div className="lg:col-span-3 bg-white rounded-2xl p-6" style={{ border: '1px solid rgba(31,47,87,0.08)' }}>
              <h3 className="text-xl font-bold mb-1" style={{ color: '#1F2F57' }}>Todas tus cajas, en vivo</h3>
              <p className="text-sm mb-5" style={{ color: 'rgba(31,47,87,0.5)' }}>Quién abrió, cuánto vendió y cuál falta cerrar, en todas tus tiendas.</p>
              <div className="grid grid-cols-3 gap-3 mb-5">
                {[
                  { label: 'Ventas de hoy', value: 'S/ 659.30' },
                  { label: 'Cajas abiertas', value: '2 de 3' },
                  { label: 'Efectivo', value: 'S/ 740.00' },
                ].map(s => (
                  <div key={s.label} className="rounded-xl px-3 py-2.5" style={{ background: '#F7F9FC', border: '1px solid rgba(31,47,87,0.07)' }}>
                    <span className="block text-[10px] mb-0.5" style={{ color: 'rgba(31,47,87,0.45)' }}>{s.label}</span>
                    <span className="font-bold text-sm" style={{ color: '#1F2F57' }}>{s.value}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                {[
                  { initials: 'RC', name: 'Caja Stack Impo', sub: 'Rosa Castillo · desde 09:12', open: true },
                  { initials: 'PM', name: 'Caja Alvaro', sub: 'Pedro Medina · desde 10:30', open: true },
                  { initials: '—', name: 'Caja Stack 2', sub: 'Cerró ayer 20:05', open: false },
                ].map(c => (
                  <div key={c.name} className="flex items-center gap-3 px-4 py-3 rounded-xl"
                    style={{ background: '#F7F9FC', border: '1px solid rgba(31,47,87,0.07)' }}>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 font-bold text-sm text-white"
                      style={{ background: c.open ? '#3960A9' : 'rgba(31,47,87,0.18)', fontSize: c.open ? undefined : 18 }}>
                      {c.initials}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold" style={{ color: '#1F2F57' }}>{c.name}</p>
                      <p className="text-xs" style={{ color: 'rgba(31,47,87,0.45)' }}>{c.sub}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={c.open
                        ? { background: 'rgba(30,179,178,0.1)', color: '#1EB3B2' }
                        : { background: 'rgba(31,47,87,0.07)', color: 'rgba(31,47,87,0.45)' }}>
                      {c.open ? 'Abierta' : 'Cerrada'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Columna derecha apilada */}
            <div className="lg:col-span-2 flex flex-col gap-4">

              {/* Stock por talla */}
              <div className="bg-white rounded-2xl p-5 flex-1" style={{ border: '1px solid rgba(31,47,87,0.08)' }}>
                <h3 className="text-base font-bold mb-3" style={{ color: '#1F2F57' }}>Stock por talla y color</h3>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold" style={{ color: 'rgba(31,47,87,0.6)' }}>Zapatilla Urbana · Negro</span>
                  <span className="text-xs" style={{ color: 'rgba(31,47,87,0.4)' }}>34 pares</span>
                </div>
                <div className="grid grid-cols-6 gap-1.5 mb-3">
                  {[
                    { talla: '37', stock: 6, warn: false, out: false },
                    { talla: '38', stock: 8, warn: false, out: false },
                    { talla: '39', stock: 7, warn: false, out: false },
                    { talla: '40', stock: 2, warn: true,  out: false },
                    { talla: '41', stock: 11, warn: false, out: false },
                    { talla: '42', stock: 0, warn: false, out: true  },
                  ].map(t => (
                    <div key={t.talla} className="rounded-lg py-2 flex flex-col items-center"
                      style={{
                        background: t.warn ? 'rgba(234,179,8,0.1)' : t.out ? 'rgba(239,68,68,0.1)' : '#F7F9FC',
                        border: `1px solid ${t.warn ? 'rgba(234,179,8,0.3)' : t.out ? 'rgba(239,68,68,0.25)' : 'rgba(31,47,87,0.07)'}`,
                      }}>
                      <span className="text-sm font-black" style={{ color: t.warn ? '#D97706' : t.out ? '#DC2626' : '#1F2F57' }}>{t.talla}</span>
                      <span className="text-[9px]" style={{ color: t.warn ? '#D97706' : t.out ? '#DC2626' : 'rgba(31,47,87,0.4)' }}>{t.stock}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs font-medium" style={{ color: '#D97706' }}>⚠ Talla 40 por agotarse · se vende 5 por semana</p>
              </div>

              {/* Vende desde el celular */}
              <div className="bg-white rounded-2xl p-5 flex gap-4" style={{ border: '1px solid rgba(31,47,87,0.08)' }}>
                <div className="flex-1">
                  <h3 className="text-base font-bold mb-2" style={{ color: '#1F2F57' }}>Vende desde el celular</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(31,47,87,0.55)' }}>
                    Tus vendedores arman el pedido en el piso y lo envían a caja.
                  </p>
                </div>
                <div className="shrink-0 w-28 rounded-2xl overflow-hidden self-stretch"
                  style={{ background: '#1F2F57', border: '2px solid #1A2744', boxShadow: '0 8px 24px rgba(31,47,87,0.22)' }}>
                  <div className="px-3 py-2" style={{ background: '#1C2B4A', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                    <span className="text-[9px] font-bold text-white">Pedido #024</span>
                  </div>
                  <div className="mx-3 my-2 rounded-lg h-7" style={{ background: '#1EB3B2' }} />
                  <div className="px-3 pb-3 flex flex-col gap-1.5">
                    {[
                      { n: 'Zapatilla Urbana', s: 'Negro · 40', p: '159.90' },
                      { n: 'Medias x3', s: 'x2', p: '39.80' },
                    ].map(item => (
                      <div key={item.n} className="flex items-start justify-between"
                        style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 5 }}>
                        <div>
                          <p style={{ fontSize: 7, fontWeight: 600, color: '#fff' }}>{item.n}</p>
                          <p style={{ fontSize: 6, color: 'rgba(255,255,255,0.4)' }}>{item.s}</p>
                        </div>
                        <span style={{ fontSize: 7, fontWeight: 700, color: '#fff' }}>{item.p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom: 3 tarjetas iguales */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: <CreditCard size={20} />, title: 'Crédito bajo control', desc: 'Límite de crédito por cliente y bloqueo automático por deudas vencidas.' },
              { icon: <BarChart2 size={20} />, title: 'Reportes simples', desc: '¿Qué se vende más? ¿Qué reponer? ¿Cuánto vale tu inventario?' },
              { icon: <Store size={20} />, title: 'Una o varias tiendas', desc: 'Cada tienda con sus cajas y almacenes. Tú lo ves todo junto.' },
            ].map((c, i) => (
              <div key={i} className="bg-white rounded-2xl p-6" style={{ border: '1px solid rgba(31,47,87,0.08)' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: 'rgba(31,47,87,0.07)', color: 'rgba(31,47,87,0.5)' }}>
                  {c.icon}
                </div>
                <h3 className="text-base font-bold mb-2" style={{ color: '#1F2F57' }}>{c.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(31,47,87,0.55)' }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ VIDEO ═══ */}
      <section id="video" className="py-20 px-6 md:px-16" style={{ background: '#1A2744' }}>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-14 items-center">
          <div className="flex-1 w-full max-w-lg">
            <div className="rounded-2xl overflow-hidden aspect-video flex items-center justify-center cursor-pointer relative" style={{ background: '#0E1729' }}>
              <button className="w-16 h-16 rounded-full flex items-center justify-center hover:opacity-90 transition-opacity" style={{ background: '#1EB3B2' }}>
                <Play size={22} fill="white" color="white" style={{ marginLeft: 3 }} />
              </button>
              <div className="absolute bottom-3 left-3 right-3 flex justify-between">
                <span className="text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>Una venta en PuntoVenta360</span>
                <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>2:19</span>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#1EB3B2' }}>Video · 2 minutos</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-8 text-white">
              Una venta completa,<br />de principio a fin
            </h2>
            <div className="flex flex-col gap-3 mb-8">
              {VIDEO_TL.map(({ t, l }) => (
                <div key={t} className="flex items-center gap-4">
                  <span className="text-xs font-mono font-bold w-10 shrink-0" style={{ color: '#1EB3B2' }}>{t}</span>
                  <span className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>{l}</span>
                </div>
              ))}
            </div>
            <button onClick={goSignup} className="px-6 py-3 rounded-xl text-sm font-bold text-white hover:opacity-90 transition-opacity" style={{ background: '#1EB3B2' }}>
              Me convenció, probar gratis
            </button>
          </div>
        </div>
      </section>

      {/* ═══ STEPS ═══ */}
      <section className="py-20 px-6 md:px-16 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-5">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
              style={{ background: '#F0FAFA', border: '1px solid rgba(30,179,178,0.2)', color: '#1F2F57' }}>
              <span className="w-2 h-2 rounded-full shrink-0" style={{ background: '#1EB3B2' }} />
              Cómo empezar
            </span>
          </div>
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-14" style={{ color: '#1F2F57' }}>
            En 3 pasos ya estás <span style={{ color: '#1EB3B2' }}>vendiendo</span>
          </h2>
          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-2xl p-8 flex flex-col"
                style={{ border: '1px solid rgba(31,47,87,0.1)', background: '#fff' }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-lg mb-6 shrink-0"
                  style={{ background: s.dotBg }}>
                  {s.n}
                </div>
                <h3 className="text-lg font-bold mb-3" style={{ color: '#1F2F57' }}>{s.title}</h3>
                <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: 'rgba(31,47,87,0.55)' }}>{s.desc}</p>
                <span className="text-sm font-semibold" style={{ color: '#1EB3B2' }}>{s.cta}</span>
              </div>
            ))}
          </div>
          {/* Testimonial placeholder */}
          <div className="hidden rounded-2xl p-8" style={{ background: '#F4F7FB', border: '1px solid rgba(31,47,87,0.07)' }}>
            <span className="text-xs font-bold uppercase tracking-widest block mb-4" style={{ color: 'rgba(31,47,87,0.35)' }}>Espacio reservado · Testimonial</span>
            <p className="text-lg font-semibold italic mb-4" style={{ color: '#1F2F57' }}>
              «Punto de Venta me ayudo a saber lo que estoy vendiendo, en donde lo estoy vendiendo y a quién lo estoy vendiendo, desde mi celular»
            </p>
            <p className="text-sm" style={{ color: 'rgba(31,47,87,0.4)' }}>Nombre · Tienda · Ciudad</p>
          </div>
        </div>
      </section>

      {/* ═══ PRICING ═══ */}
      <section id="precios" className="py-20 px-6 md:px-16" style={{ background: 'linear-gradient(170deg, #EEF2F9 0%, #fff 100%)' }}>
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#1EB3B2' }}>Precios</span>
          <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-2" style={{ color: '#1F2F57' }}>
            30 días gratis. Después, desde{' '}
            <span style={{ color: '#1EB3B2' }}>S/ 49 al mes.</span>
          </h2>
          <p className="text-sm mb-8" style={{ color: 'rgba(31,47,87,0.5)' }}>Sin tarjeta para empezar. Sin compromisos. IGV incluido.</p>
          <div className="inline-flex items-center rounded-full mb-10 p-1" style={{ background: 'rgba(31,47,87,0.07)' }}>
            {[{ k: 'm', l: 'Mensual' }, { k: 'a', l: 'Anual' }, { k: 'a2', l: '2 meses gratis' }].map(o => (
              <button key={o.k} onClick={() => setBilling(o.k)}
                className="px-4 py-1.5 rounded-full text-xs font-bold transition-all"
                style={billing === o.k ? { background: '#1F2F57', color: '#fff' } : { color: 'rgba(31,47,87,0.5)' }}>
                {o.l}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PLANS.map((plan, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 text-left relative" style={{
                border: plan.highlight ? '2px solid #1EB3B2' : '1px solid rgba(31,47,87,0.09)',
                boxShadow: plan.highlight ? '0 10px 40px rgba(30,179,178,0.12)' : 'none',
              }}>
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="text-white text-[10px] font-bold px-3 py-0.5 rounded-full uppercase" style={{ background: '#1EB3B2' }}>Más elegido</span>
                  </div>
                )}
                <h3 className="text-base font-bold mb-1" style={{ color: '#1F2F57' }}>{plan.name}</h3>
                <p className="text-xs mb-4" style={{ color: 'rgba(31,47,87,0.45)' }}>{plan.desc}</p>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-sm font-bold" style={{ color: 'rgba(31,47,87,0.4)' }}>S/</span>
                  <span className="text-4xl font-black" style={{ color: plan.highlight ? '#1EB3B2' : '#1F2F57' }}>
                    {billing === 'm' ? plan.pm : plan.pa}
                  </span>
                  <span className="text-sm mb-1" style={{ color: 'rgba(31,47,87,0.4)' }}>/mes</span>
                </div>
                <p className="text-[10px] mb-4" style={{ color: 'rgba(31,47,87,0.4)' }}>Prueba 30 días gratis · IGV incluido</p>
                <button onClick={goSignup} className="w-full py-2.5 rounded-xl text-sm font-bold mb-5 hover:opacity-90 transition-opacity"
                  style={plan.highlight ? { background: '#1EB3B2', color: '#fff' } : { background: 'rgba(31,47,87,0.07)', color: '#1F2F57' }}>
                  Probar 30 días gratis
                </button>
                <ul className="flex flex-col gap-2.5">
                  {plan.features.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-2 text-xs" style={{ color: 'rgba(31,47,87,0.65)' }}>
                      <Check size={13} style={{ color: '#1EB3B2', marginTop: 1, flexShrink: 0 }} /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <a href="/precios" className="inline-flex items-center gap-1 mt-6 text-sm font-semibold hover:opacity-70 transition-opacity" style={{ color: '#3960A9' }}>
            Ver la comparación completa de planes <ArrowRight size={14} />
          </a>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section id="preguntas" className="py-20 px-6 md:px-16 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16">
          <div className="lg:w-72 shrink-0">
            <span className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color: 'rgba(31,47,87,0.4)' }}>Preguntas frecuentes</span>
            <h2 className="text-3xl font-extrabold mb-4" style={{ color: '#1F2F57' }}>Lo que más nos preguntan</h2>
            <p className="text-sm mb-2" style={{ color: 'rgba(31,47,87,0.5)' }}>¿Otra duda?</p>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold hover:opacity-80 transition-opacity"
              style={{ color: '#25D366' }}>
              <WhatsAppIcon size={16} /> Escríbenos por WhatsApp
            </a>
          </div>
          <div className="flex-1 flex flex-col gap-3">
            {FAQS.map((faq, i) => (
              <FaqItem key={i} q={faq.q} a={faq.a} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? null : i)} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FINAL CTA ═══ */}
      <section className="py-20 px-6 md:px-16" style={{ background: '#1A2744' }}>
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs font-bold uppercase tracking-widest block mb-4" style={{ color: '#1EB3B2' }}>Empieza hoy</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
            Empieza hoy a ordenar tu tienda.
          </h2>
          <p className="text-sm mb-10" style={{ color: 'rgba(255,255,255,0.45)' }}>
            Tus primeros 30 días van por nuestra cuenta.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={goSignup} className="px-6 py-3 rounded-xl text-sm font-bold text-white hover:opacity-90 transition-opacity" style={{ background: '#1EB3B2' }}>
              Empezar gratis
            </button>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white hover:opacity-80 transition-opacity"
              style={{ border: '1.5px solid rgba(255,255,255,0.22)' }}>
              <WhatsAppIcon size={15} /> Volver por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* WhatsApp float */}
      <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center z-50 text-white transition-all hover:scale-110"
        style={{ background: '#25D366', boxShadow: '0 4px 20px rgba(37,211,102,0.4)' }}>
        <WhatsAppIcon size={26} />
      </a>
    </div>
  )
}
