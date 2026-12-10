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

function AppPreview() {
  const weekBars = [38, 52, 44, 68, 80, 60, 95]
  const cajas = [
    { name: 'Caja Stack Impo', sub: 'Rosa · S/ 659.30', badge: 'Abierta' },
    { name: 'Caja Alvaro', sub: 'Pedro · S/ 210.00', badge: 'Abierta' },
  ]
  return (
    <div className="rounded-t-2xl overflow-hidden" style={{ boxShadow: '0 -8px 60px rgba(30,179,178,0.14)', border: '1px solid rgba(255,255,255,0.12)', borderBottom: 'none' }}>
      {/* App TopBar */}
      <div className="flex items-center px-4 gap-3" style={{ background: '#1C2B4A', height: 46, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ background: '#1EB3B2' }}>
            <span className="text-white font-black" style={{ fontSize: 9 }}>P</span>
          </div>
          <span className="text-white font-bold" style={{ fontSize: 11 }}>Punto de Venta <span style={{ color: '#1EB3B2' }}>360</span></span>
        </div>
        <div className="flex-1 mx-4 flex items-center gap-2 rounded-md px-3" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)', height: 28 }}>
          <svg width={10} height={10} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={2.5}><circle cx={11} cy={11} r={8}/><path d="m21 21-4.35-4.35"/></svg>
          <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 9 }}>Buscar funcionalidad...</span>
          <span className="ml-auto px-1 rounded text-[7px]" style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.3)' }}>K</span>
        </div>
        <div className="w-6 h-6 rounded-full flex items-center justify-center relative" style={{ background: 'rgba(255,255,255,0.08)' }}>
          <svg width={11} height={11} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={2}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full" style={{ background: '#FF6B35' }} />
        </div>
        <div className="w-7 h-7 rounded-full flex items-center justify-center font-bold" style={{ background: '#3960A9', fontSize: 8, color: '#fff' }}>AFP</div>
      </div>

      {/* Layout */}
      <div className="flex" style={{ background: '#E8EDF4' }}>
        {/* Sidebar */}
        <div className="shrink-0 flex flex-col py-3" style={{ background: '#fff', width: 110, borderRight: '1px solid rgba(31,47,87,0.07)' }}>
          {[
            { label: 'Resumen', active: true },
            { label: 'Vender' },
            { label: 'Inventario' },
            { label: 'Clientes' },
            { label: 'Reportes' },
            { label: 'SUNAT' },
          ].map(item => (
            <div key={item.label} className="mx-2 px-3 py-2 rounded-lg mb-0.5"
              style={item.active ? { background: '#1F2F57' } : {}}>
              <span style={{ fontSize: 9, fontWeight: item.active ? 700 : 500, color: item.active ? '#fff' : 'rgba(31,47,87,0.6)' }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-4" style={{ minHeight: 320 }}>
          {/* Page header */}
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="font-black" style={{ fontSize: 14, color: '#1F2F57' }}>Hoy en tus tiendas</span>
              </div>
              <div className="flex items-center gap-2">
                <span style={{ fontSize: 9, color: 'rgba(31,47,87,0.5)' }}>Todas las tiendas</span>
                <span className="px-2 py-0.5 rounded text-[8px]" style={{ background: 'rgba(31,47,87,0.07)', color: 'rgba(31,47,87,0.5)' }}>▾</span>
              </div>
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[
              { label: 'Ventas de hoy', value: 'S/ 659.30', sub: '▲ 29%', subOk: true },
              { label: 'Transacciones', value: '24', sub: 'hoy' },
              { label: 'Cajas abiertas', value: '2 de 3', sub: '' },
              { label: 'Por reponer', value: '14', sub: '' },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-xl px-3 py-2.5" style={{ border: '0.5px solid rgba(31,47,87,0.08)' }}>
                <span className="block text-[8px] mb-1" style={{ color: 'rgba(31,47,87,0.45)' }}>{s.label}</span>
                <span className="block font-black" style={{ fontSize: 13, color: '#1F2F57' }}>{s.value}</span>
                {s.sub && <span style={{ fontSize: 8, color: s.subOk ? '#1EB3B2' : 'rgba(31,47,87,0.4)' }}>{s.sub}</span>}
              </div>
            ))}
          </div>

          {/* Two-column: chart + cajas */}
          <div className="grid grid-cols-2 gap-2">
            {/* Chart */}
            <div className="bg-white rounded-xl p-3" style={{ border: '0.5px solid rgba(31,47,87,0.08)' }}>
              <span className="block text-[8px] font-semibold mb-2" style={{ color: 'rgba(31,47,87,0.5)' }}>Ventas de la semana</span>
              <div className="flex items-end gap-0.5" style={{ height: 56 }}>
                {weekBars.map((h, i) => (
                  <div key={i} className="flex-1 rounded-t-sm" style={{
                    height: `${h}%`,
                    background: i === 6 ? '#1F2F57' : 'rgba(31,47,87,0.1)',
                  }} />
                ))}
              </div>
            </div>
            {/* Cajas */}
            <div className="bg-white rounded-xl p-3" style={{ border: '0.5px solid rgba(31,47,87,0.08)' }}>
              <span className="block text-[8px] font-semibold mb-2" style={{ color: 'rgba(31,47,87,0.5)' }}>Cajas</span>
              {cajas.map(c => (
                <div key={c.name} className="flex items-center justify-between py-1.5" style={{ borderBottom: '1px solid rgba(31,47,87,0.05)' }}>
                  <div>
                    <p style={{ fontSize: 8, fontWeight: 700, color: '#1F2F57' }}>{c.name}</p>
                    <p style={{ fontSize: 7, color: 'rgba(31,47,87,0.45)' }}>{c.sub}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[7px] font-bold" style={{ background: 'rgba(30,179,178,0.1)', color: '#1EB3B2' }}>{c.badge}</span>
                </div>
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

const FEATURES_GRID = [
  { icon: <Smartphone size={18} />, title: 'Vende desde el celular', desc: 'Tus vendedores arman el pedido en el piso y lo envían a caja.' },
  { icon: <CreditCard size={18} />, title: 'Fía con control', desc: 'Límite de crédito, pagos y bloqueo automático por deudas.' },
  { icon: <BarChart2 size={18} />, title: 'Reportes simples', desc: '¿Qué se vende más? ¿Cuánto vale tu stock?' },
  { icon: <Store size={18} />, title: 'Una o varias tiendas', desc: 'Administra todas desde un solo lugar.' },
]

const SCREENSHOTS = [
  { title: 'Todas las cajas, en vivo', sub: 'Quién abrió, cuánto vendió y si falta el cierre, en todas las tiendas', accent: '#1EB3B2' },
  { title: 'Stock por talla y color', sub: 'Cuánto tienes de cada modelo, talla y color. Alertas automáticas de bajo stock', accent: '#3960A9' },
  { title: 'Vende desde el celular', sub: 'Tus vendedores arman el pedido en el piso y lo envían a caja', accent: '#198E7B' },
  { title: 'Fía con control', sub: 'Línea de crédito, pagos parciales y bloqueo automático por deudas vencidas', accent: '#7C3AED' },
  { title: 'Reportes simples', sub: '¿Qué se vende más? ¿Qué reponer? ¿Cuánto vale mi inventario?', accent: '#3960A9' },
  { title: 'Una o varias tiendas', sub: 'Desde una sola pantalla ves todas tus tiendas y almacenes a la vez', accent: '#1EB3B2' },
]

const VIDEO_TL = [
  { t: '0:00', l: 'Escanear y cobrar' },
  { t: '0:35', l: 'La boleta llega a SUNAT' },
  { t: '1:08', l: 'Ver el stock por talla' },
  { t: '1:38', l: 'Vender desde el celular' },
  { t: '2:05', l: 'Cerrar la caja' },
]

const STEPS = [
  { n: '1', title: 'Crea tu cuenta', desc: '3 minutos. Solo tu correo, el nombre de tu tienda y el RUC de tu negocio.' },
  { n: '2', title: 'Sube tus productos', desc: 'Escanéalos con el celular o impórtalos de tu Excel de una sola vez.' },
  { n: '3', title: 'Vende y emite boletas', desc: 'Invita a tus vendedores con un enlace por WhatsApp y empieza hoy.' },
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
              { icon: <CreditCard size={20} />, title: 'Fía con control', desc: 'Límite de crédito por cliente y bloqueo automático por deudas vencidas.' },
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
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#1EB3B2' }}>Empieza hoy</span>
          <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-12" style={{ color: '#1F2F57' }}>
            En 3 pasos ya estás vendiendo
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {STEPS.map((s, i) => (
              <div key={i} className="flex gap-5">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-black text-sm text-white" style={{ background: '#1EB3B2' }}>{s.n}</div>
                <div>
                  <h3 className="text-base font-bold mb-1" style={{ color: '#1F2F57' }}>{s.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(31,47,87,0.55)' }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Testimonial placeholder */}
          <div className="rounded-2xl p-8" style={{ background: '#F4F7FB', border: '1px solid rgba(31,47,87,0.07)' }}>
            <span className="text-xs font-bold uppercase tracking-widest block mb-4" style={{ color: 'rgba(31,47,87,0.35)' }}>Espacio reservado · Testimonial</span>
            <p className="text-lg font-semibold italic mb-4" style={{ color: '#1F2F57' }}>
              «Aquí va la frase real de una tienda piloto, por ejemplo cómo te ayudó a saber qué talla reponer.»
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
