'use client'
import React, { useState, useEffect } from 'react'
import { Loader2 } from 'lucide-react'
import Link from 'next/link'
import { login } from '@/lib/authentication'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/Context/AuthContext'
import { motion, AnimatePresence } from 'framer-motion'

function PvLogo({ white = false, size = 34 }) {
    const c = white ? '#fff' : '#1F2F57'
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <svg width={size} height={size} viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="17" fill="none" stroke={c} strokeWidth="3.2"
                    strokeDasharray="88 20" strokeLinecap="round" transform="rotate(130 20 20)" />
                <path d="M15 29V13h7a6 6 0 0 1 0 12h-4" fill="none" stroke={c}
                    strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{ fontWeight: 700, fontSize: 17, letterSpacing: '-0.01em', color: c }}>
                PuntoVenta<span style={{ color: '#1EB3B2' }}>360</span>
            </span>
        </div>
    )
}

/* ── Decoración de arcos del panel derecho ── */
function ArcDecoration() {
    return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 560 700" fill="none" preserveAspectRatio="xMidYMid slice">
            <circle cx="520" cy="680" r="260" stroke="white" strokeOpacity="0.05" strokeWidth="1.5" fill="none" />
            <circle cx="520" cy="680" r="380" stroke="white" strokeOpacity="0.04" strokeWidth="1.5" fill="none" />
            <circle cx="520" cy="680" r="500" stroke="white" strokeOpacity="0.03" strokeWidth="1.5" fill="none" />
            <circle cx="-20" cy="60" r="160" stroke="white" strokeOpacity="0.04" strokeWidth="1" fill="none" />
            <circle cx="-20" cy="60" r="260" stroke="white" strokeOpacity="0.03" strokeWidth="1" fill="none" />
        </svg>
    )
}

function VisualOrden() {
    const items = [
        { name: 'Zapatilla Urbana', sub: 'Negro · 40', price: '159.90' },
        { name: 'Sandalia Cuero', sub: 'Marrón · 38', price: '89.90' },
        { name: 'Medias x3', sub: 'x2', price: '39.80' },
    ]
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: 16, padding: '4px 0 12px' }}>
            {/* Tarjeta pedido */}
            <div style={{ width: 215, background: '#141f38', borderRadius: 20, padding: '18px 16px', boxShadow: '0 20px 60px rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.08)', flexShrink: 0 }}>
                <p style={{ color: '#fff', fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Pedido #024</p>
                {items.map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingBottom: 10, marginBottom: 10, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                        <div>
                            <p style={{ color: '#fff', fontSize: 12, fontWeight: 500, marginBottom: 2 }}>{item.name}</p>
                            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10 }}>{item.sub}</p>
                        </div>
                        <span style={{ color: '#fff', fontSize: 12, fontWeight: 600 }}>{item.price}</span>
                    </div>
                ))}
                <div style={{ width: '100%', marginTop: 6, padding: '10px', borderRadius: 10, background: '#1F2F57', color: '#fff', fontSize: 13, fontWeight: 700, textAlign: 'center' }}>
                    Enviar a caja
                </div>
            </div>

            {/* Notificaciones */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 28, flexShrink: 0 }}>
                <div style={{ width: 192, background: 'rgba(255,255,255,0.88)', borderRadius: 12, padding: '11px 13px', boxShadow: '0 8px 24px rgba(0,0,0,0.25)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}>
                    <p style={{ color: 'rgba(31,47,87,0.45)', fontSize: 10, marginBottom: 3 }}>Caja Stack Impo · ahora</p>
                    <p style={{ color: '#1F2F57', fontSize: 13, fontWeight: 700, marginBottom: 2 }}>Nuevo pedido #024</p>
                    <p style={{ color: 'rgba(31,47,87,0.45)', fontSize: 11 }}>Pedro · 4 artículos · S/ 289.60</p>
                </div>
                <div style={{ width: 192, background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '11px 13px', border: '1px solid rgba(255,255,255,0.14)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}>
                    <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10, marginBottom: 3 }}>Hace 12 min</p>
                    <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13, fontWeight: 600 }}>Pedido #023 cobrado</p>
                </div>
            </div>
        </div>
    )
}

function VisualDashboard() {
    return (
        <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: '16px 18px', border: '1px solid rgba(255,255,255,0.14)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}>
            {/* Cabecera */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>Hoy en tus tiendas</span>
                <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11 }}>Martes 10:42</span>
            </div>

            {/* Stat cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 12 }}>
                {[
                    { label: 'Ventas de hoy', value: 'S/ 659.30' },
                    { label: 'Cajas abiertas', value: '2 de 3' },
                    { label: 'Por reponer', value: '14' },
                ].map(s => (
                    <div key={s.label} style={{ background: 'rgba(255,255,255,0.88)', borderRadius: 10, padding: '10px 11px', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
                        <p style={{ color: 'rgba(31,47,87,0.5)', fontSize: 9.5, marginBottom: 3 }}>{s.label}</p>
                        <p style={{ color: '#1F2F57', fontSize: 14, fontWeight: 800 }}>{s.value}</p>
                    </div>
                ))}
            </div>

            {/* Gráfico + equipo */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 10, padding: '12px 14px', border: '1px solid rgba(255,255,255,0.11)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
                    <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 10, marginBottom: 10 }}>Ventas por tienda</p>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: 72 }}>
                        {[
                            { name: 'Stack', pct: 100, val: 659, color: '#1F2F57' },
                            { name: 'Alvaro', pct: 32, val: 210, color: '#3960A9' },
                            { name: 'PIPO', pct: 15, val: 96, color: '#1EB3B2' },
                        ].map(b => (
                            <div key={b.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, height: '100%', justifyContent: 'flex-end' }}>
                                <span style={{ color: '#fff', fontSize: 9, fontWeight: 600, marginBottom: 3 }}>{b.val}</span>
                                <div style={{ width: '100%', height: `${b.pct}%`, background: b.color, borderRadius: '3px 3px 0 0' }} />
                                <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 8.5, marginTop: 4 }}>{b.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 10, padding: '12px 14px', border: '1px solid rgba(255,255,255,0.11)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
                    <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 10, marginBottom: 10 }}>Equipo ahora</p>
                    {[
                        { i: 'RC', name: 'Rosa', role: 'Caja Stack Impo', bg: '#3960A9' },
                        { i: 'PM', name: 'Pedro', role: 'Vendiendo en piso', bg: '#1EB3B2' },
                        { i: 'LS', name: 'Lucía', role: 'Almacén', bg: '#5B8AD4' },
                    ].map(m => (
                        <div key={m.name} style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 9 }}>
                            <div style={{ width: 28, height: 28, borderRadius: '50%', background: m.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 9, fontWeight: 700, flexShrink: 0 }}>
                                {m.i}
                            </div>
                            <div>
                                <p style={{ color: '#fff', fontSize: 11, fontWeight: 500, lineHeight: 1.2 }}>{m.name}</p>
                                <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 9.5 }}>{m.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

/* ── Visual 3: stock de inventario ── */
function VisualInventario() {
    return (
        <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: '16px 18px', border: '1px solid rgba(255,255,255,0.14)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>Stock de productos</span>
                <span style={{ background: 'rgba(240,106,15,0.2)', color: '#f06a0f', fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 999 }}>2 por reponer</span>
            </div>
            {[
                { name: 'Zapatilla Sport', sku: 'T40', stock: 3, min: 10, alert: true },
                { name: 'Sandalia Cuero', sku: 'T38', stock: 1, min: 5, alert: true },
                { name: 'Zapatilla Urbana', sku: 'T42', stock: 15, min: 8, alert: false },
                { name: 'Bota Cuero', sku: 'T40', stock: 7, min: 6, alert: false },
            ].map(r => (
                <div key={r.name + r.sku} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 10, marginBottom: 10, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <div>
                        <p style={{ color: '#fff', fontSize: 12, fontWeight: 500 }}>{r.name}</p>
                        <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10 }}>{r.sku}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: 14, fontWeight: 700, color: r.alert ? '#f06a0f' : '#1EB3B2' }}>{r.stock}</span>
                        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11 }}>/{r.min}</span>
                    </div>
                </div>
            ))}
        </div>
    )
}

/* ── Visual 4: módulos con imágenes reales ── */
function VisualTodoEnUno() {
    const modules = [
        { label: 'Inventario',     desc: 'Stock por talla, color y tienda',     img: '/assets/Iconos/icon-inventario.png' },
        { label: 'Punto de venta', desc: 'Vende rápido desde cualquier equipo', img: '/assets/Iconos/icon-punto-venta.png' },
        { label: 'Logística',      desc: 'Órdenes de compra y recepción',       img: '/assets/Iconos/icon-logistica.png' },
        { label: 'Personal',       desc: 'Control de accesos y turnos',         img: '/assets/Iconos/icon-personal.png' },
    ]
    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {modules.map(m => (
                <div key={m.label} style={{
                    background: 'rgba(255,255,255,0.08)', borderRadius: 14,
                    padding: '12px 14px', border: '1px solid rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.img} alt="" style={{ width: 64, height: 54, objectFit: 'contain', marginBottom: 10, display: 'block' }} />
                    <p style={{ color: '#fff', fontSize: 12, fontWeight: 700, marginBottom: 3 }}>{m.label}</p>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10.5, lineHeight: 1.4 }}>{m.desc}</p>
                </div>
            ))}
        </div>
    )
}

const SLIDES = [
    {
        tag: 'Novedad',
        heading: 'Ahora tus vendedores venden desde el celular',
        body: 'Arman el pedido en el piso y le llega a la caja al instante. Actívalo en Personal → Invitar.',
        Visual: VisualOrden,
    },
    {
        tag: 'Control total',
        heading: 'Gestiona tus tiendas desde cualquier lugar',
        body: 'Accede a reportes en tiempo real, supervisa a tu equipo y toma decisiones con datos concretos.',
        Visual: VisualDashboard,
    },
    {
        tag: 'Inventario inteligente',
        heading: 'Ahorra estrés lidiando con tu inventario',
        body: 'Controla stock en tiempo real, recibe alertas de bajo stock y gestiona movimientos sin complicaciones.',
        Visual: VisualInventario,
    },
    {
        tag: 'Todo en uno',
        heading: 'Ahorra tiempo con distintas apps en una sola',
        body: 'Ventas, clientes, créditos, caja y logística reunidos en una plataforma pensada para tu negocio.',
        Visual: VisualTodoEnUno,
    },
]

function MarketingPanel() {
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        const id = setInterval(() => setCurrent(p => (p + 1) % SLIDES.length), 5000)
        return () => clearInterval(id)
    }, [])

    const slide = SLIDES[current]
    const { Visual } = slide

    const pill = {
        display: 'inline-flex', alignItems: 'center', gap: 7,
        padding: '5px 13px', borderRadius: 999,
        background: 'rgba(30,179,178,0.12)', border: '1px solid rgba(30,179,178,0.28)',
        color: '#1EB3B2', fontSize: 12, fontWeight: 600,
    }
    const dot = { width: 7, height: 7, borderRadius: '50%', background: '#1EB3B2', flexShrink: 0 }

    return (
        <div className="relative flex-1 h-full flex flex-col px-10 py-10 overflow-hidden"
            style={{ background: 'linear-gradient(140deg, #0D1B3E 0%, #1A2F5E 55%, #1E3A6E 100%)' }}>
            <ArcDecoration />

            {/* Top */}
            <div className="relative z-10 flex items-center justify-between mb-8">
                <PvLogo white />
                <span style={pill}>
                    <span style={dot} />
                    Todo operando · SUNAT en línea
                </span>
            </div>

            {/* Slide */}
            <div className="relative z-10 flex-1 flex flex-col">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -18 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                        className="flex flex-col flex-1"
                    >
                        <div className="mb-6">
                            <Visual />
                        </div>
                        <div>
                            <span style={{ ...pill, marginBottom: 12, display: 'inline-flex' }}>
                                <span style={{ ...dot, width: 6, height: 6 }} />
                                {slide.tag}
                            </span>
                            <h2 style={{ color: '#fff', fontWeight: 800, fontSize: 24, lineHeight: 1.3, marginBottom: 10, letterSpacing: '-0.01em' }}>
                                {slide.heading}
                            </h2>
                            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.65 }}>
                                {slide.body}
                            </p>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Bottom nav */}
            <div className="relative z-10 flex items-center justify-between mt-8">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {SLIDES.map((_, i) => (
                        <button key={i} onClick={() => setCurrent(i)} style={{
                            height: 8, width: i === current ? 28 : 8, borderRadius: 999,
                            background: i === current ? '#1EB3B2' : 'rgba(255,255,255,0.22)',
                            border: 'none', cursor: 'pointer', transition: 'all 0.3s',
                        }} />
                    ))}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                    {[-1, 1].map(dir => (
                        <button key={dir}
                            onClick={() => setCurrent(p => (p + dir + SLIDES.length) % SLIDES.length)}
                            style={{
                                width: 36, height: 36, borderRadius: '50%',
                                border: '1px solid rgba(255,255,255,0.18)',
                                background: 'rgba(255,255,255,0.08)',
                                color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer', fontSize: 20, lineHeight: 1,
                            }}>
                            {dir === -1 ? '‹' : '›'}
                        </button>
                    ))}
                </div>
            </div>

            <p className="relative z-10 mt-4" style={{ color: 'rgba(255,255,255,0.18)', fontSize: 11 }}>
                © 2026 PuntoVenta360
            </p>
        </div>
    )
}

/* ── Input con icono ── */
function InputIcon({ children }) {
    return (
        <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-300">
            {children}
        </span>
    )
}

export default function LoginPage() {
    const { loginUser } = useAuth()
    const router = useRouter()
    const [formData, setFormData] = useState({ email: '', password: '' })
    const [error, setError] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [remember, setRemember] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        if (error) setError(null)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)
        const result = await login(formData)
        if (result.error) {
            setError(result.message || 'Credenciales inválidas')
            setIsLoading(false)
        } else {
            loginUser(result.user)
            router.push('/dashboard')
        }
    }

    const inputClass = "w-full py-3.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:border-[#1EB3B2] focus:ring-2 focus:ring-[#1EB3B2]/10 placeholder-gray-300 transition-colors"

    return (
        <div className="min-h-screen flex">

            {/* ── Panel izquierdo: formulario ── */}
            <div className="w-full lg:w-[45%] flex flex-col px-10 py-10 bg-white">

                {/* Logo */}
                <div className="mb-8">
                    <PvLogo size={32} />
                </div>

                {/* Formulario centrado */}
                <div className="flex-1 flex items-center">
                    <div className="w-full max-w-[360px] mx-auto">
                        <div className="mb-8">
                            <h1 className="text-3xl font-extrabold" style={{ color: '#1F2F57' }}>Iniciar sesión</h1>
                            <p className="text-gray-400 text-sm mt-2">Qué bueno verte de nuevo.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-semibold mb-2" style={{ color: '#1F2F57' }}>
                                    Correo electrónico
                                </label>
                                <div className="relative">
                                    <InputIcon>
                                        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><rect x={2} y={4} width={20} height={16} rx={2} /><path d="m2 7 10 7 10-7" /></svg>
                                    </InputIcon>
                                    <input
                                        name="email"
                                        type="email"
                                        placeholder="tucorreo@ejemplo.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        autoComplete="email"
                                        className={`${inputClass} pl-11 pr-4`}
                                        style={{ color: '#1F2F57' }}
                                    />
                                </div>
                            </div>

                            {/* Contraseña */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label className="text-sm font-semibold" style={{ color: '#1F2F57' }}>Contraseña</label>
                                    <Link href="/forget-password"
                                        className="text-sm font-medium transition-opacity hover:opacity-70"
                                        style={{ color: '#1EB3B2' }}>
                                        ¿La olvidaste?
                                    </Link>
                                </div>
                                <div className="relative">
                                    <InputIcon>
                                        <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><rect x={3} y={11} width={18} height={11} rx={2} /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                                    </InputIcon>
                                    <input
                                        name="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        autoComplete="current-password"
                                        className={`${inputClass} pl-11 pr-20`}
                                        style={{ color: '#1F2F57' }}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(p => !p)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold transition-opacity hover:opacity-70"
                                        style={{ color: '#3960A9' }}>
                                        {showPassword ? 'Ocultar' : 'Mostrar'}
                                    </button>
                                </div>
                            </div>

                            {/* Recordar sesión */}
                            <label className="flex items-center gap-3 cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    checked={remember}
                                    onChange={e => setRemember(e.target.checked)}
                                    className="w-5 h-5 rounded border-gray-300 cursor-pointer accent-[#1EB3B2]"
                                />
                                <span className="text-sm" style={{ color: '#1F2F57' }}>Mantener mi sesión en este equipo</span>
                            </label>

                            {error && (
                                <div className="bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl px-4 py-2.5 text-center">
                                    {error}
                                </div>
                            )}

                            {/* Botón */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-wait transition-opacity hover:opacity-90 mt-2"
                                style={{ background: '#1F2F57', fontSize: 15 }}>
                                {isLoading
                                    ? <><Loader2 size={17} className="animate-spin" /> Ingresando...</>
                                    : <>Ingresar <span>→</span></>
                                }
                            </button>
                        </form>

                        <p className="text-center text-sm text-gray-400 mt-6">
                            ¿No tienes cuenta?{' '}
                            <Link href="/signup" className="font-semibold hover:underline" style={{ color: '#3960A9' }}>
                                Crear cuenta gratis
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-8 flex items-center justify-between flex-wrap gap-3">
                    <p className="text-sm text-gray-400">
                        ¿Problemas para entrar?{' '}
                        <a href="https://chat.whatsapp.com/HggFXzBP8YXIEYBjf73vGk"
                            target="_blank" rel="noopener noreferrer"
                            className="font-semibold hover:underline" style={{ color: '#3960A9' }}>
                            Escríbenos por WhatsApp
                        </a>
                    </p>
                    <Link href="#" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
                        Acceso del equipo
                    </Link>
                </div>
            </div>

            {/* ── Panel derecho: marketing ── */}
            <div className="hidden lg:flex lg:w-[55%]">
                <MarketingPanel />
            </div>

        </div>
    )
}
