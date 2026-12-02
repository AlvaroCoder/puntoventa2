'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
    Play, ArrowRight, Check, ChevronDown, ChevronUp,
    ScanBarcode, Layers, FileText, Smartphone, CreditCard, BarChart2,
    MessageCircle,
} from 'lucide-react'

const PAIN_POINTS = [
    {
        before: '"¿Tenemos el 40 en negro?" y nadie sabe',
        after:  'Lo ves en el celular en 2 segundos, por talla y color.',
    },
    {
        before: '"Búscalos a mano y mira a la fila"',
        after:  'Cada venta emite su comprobante electrónico automáticamente.',
    },
    {
        before: 'Al cerrar la caja no cuadra el efectivo',
        after:  'El cierre compara lo vendido con lo contado y te dice la diferencia.',
    },
]

const VIDEO_TIMELINE = [
    { time: '0:00', label: 'Vende escaneando y cobra' },
    { time: '0:35', label: 'Emite la boleta a SUNAT' },
    { time: '1:00', label: 'Ver stock por talla' },
    { time: '1:30', label: 'Vender desde el celular' },
    { time: '1:55', label: 'Cerrar la caja' },
]

const FEATURES = [
    { icon: <ScanBarcode size={22} />, title: 'Vende escaneando',       desc: 'Apunta al código de barras o QR y se agrega solo, con su talla y precio.',   color: '#FF821E', bg: 'rgba(255,130,30,0.10)' },
    { icon: <Layers size={22} />,       title: 'Stock por talla y color', desc: 'Sabe qué talla te falta y recibe un aviso antes de que se agote.',              color: '#198E7B', bg: 'rgba(25,142,123,0.10)' },
    { icon: <FileText size={22} />,     title: 'Boletas y facturas SUNAT',desc: 'Cada venta genera su comprobante electrónico. Si SUNAT la rechaza, te decimos por qué.', color: '#3960A9', bg: 'rgba(57,96,169,0.10)' },
    { icon: <Smartphone size={22} />,   title: 'Vende desde el celular', desc: 'Tus vendedores arman el pedido en el piso y lo envían a caja.',                 color: '#7C3AED', bg: 'rgba(124,58,237,0.10)' },
    { icon: <CreditCard size={22} />,   title: 'Fía con control',        desc: 'Límite de crédito, pagos y bloqueo automático por deudas vencidas.',            color: '#D97706', bg: 'rgba(217,119,6,0.10)' },
    { icon: <BarChart2 size={22} />,    title: 'Reportes simples',       desc: '¿Qué se vende más? ¿Qué reponer? ¿Cuánto vale mi inventario?',                  color: '#198E7B', bg: 'rgba(25,142,123,0.10)' },
]

const STEPS = [
    { n: '1', title: 'Crea tu cuenta',      desc: '3 minutos. Solo tu correo, tus datos y el RUC de tu negocio.' },
    { n: '2', title: 'Sube tus productos',  desc: 'Escanéalos con el celular o impórtalos de tu Excel de una vez.' },
    { n: '3', title: 'Vende y emite boletas', desc: 'Invita a tus vendedores con un enlace por WhatsApp.' },
]

const PLANS_PREVIEW = [
    {
        name: 'Básico',    price: 49,  desc: 'Una tienda que recién empieza',
        features: ['1 tienda y 1 caja', '2 usuarios', 'Boletas y facturas SUNAT', 'Stock por talla y color'],
        highlight: false,
    },
    {
        name: 'Negocio',   price: 89,  desc: 'Varias tiendas y vendedores en el piso',
        features: ['Hasta 3 tiendas', '8 usuarios', 'App del celular para vendedores', 'Créditos a clientes y reportes'],
        highlight: true,
    },
    {
        name: 'Pro',       price: 149, desc: 'Cadenas con almacén central',
        features: ['Tiendas ilimitadas', 'Usuarios ilimitados', 'Órdenes de compra y traslados', 'Soporte prioritario por WhatsApp'],
        highlight: false,
    },
]

const FAQS_LANDING = [
    { q: '¿Necesito tarjeta para la prueba gratis?', a: 'No. Usas todo el Plan Negocio durante 30 días. Al final eliges si quieres seguir y cómo pagar. Si no, tu cuenta pasa a solo lectura.' },
    { q: '¿Qué pasa cuando terminan los 30 días?',   a: 'Tu cuenta pasa a solo lectura. Tus datos se conservan y puedes activar un plan cuando quieras.' },
    { q: '¿Las boletas de la prueba son reales?',    a: 'Sí. Desde el primer día emites comprobantes reales válidos ante SUNAT, con tu RUC.' },
    { q: '¿Funciona sin internet?',                   a: 'La versión web requiere internet. La app del celular tiene modo offline básico para ventas en mostrador.' },
]

const WORKS_WITH = [
    { label: 'Boletas y facturas electrónicas SUNAT', color: '#198E7B' },
    { label: 'Pagos con Yape y Plin',                  color: '#3960A9' },
    { label: 'Lectores de código de barras',           color: '#FF821E' },
    { label: 'Impresoras de tickets 80 mm',            color: '#7C3AED' },
]

// ─── POS Mockup ───────────────────────────────────────────────────────────────
function PosMockup() {
    const items = [
        { name: 'Zapatilla urbana', spec: 'Negro · Nro. 40', price: 190.00 },
        { name: 'Sandalia Cuero',   spec: '',                 price: 88.60  },
        { name: 'Medias x3',        spec: '',                 price: 39.00  },
    ]
    return (
        <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: '0 20px 60px rgba(31,47,87,0.18)', border: '1px solid rgba(31,47,87,0.07)' }}>
            {/* Top bar */}
            <div className="px-5 py-3 flex items-center gap-2" style={{ background: '#F4F7FB', borderBottom: '1px solid rgba(31,47,87,0.07)' }}>
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#EF233C' }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#F59E0B' }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#22C55E' }} />
                <span className="ml-2 text-xs font-semibold" style={{ color: 'rgba(31,47,87,0.4)' }}>Nueva venta</span>
            </div>

            <div className="p-5">
                {/* Product lines */}
                <div className="flex flex-col gap-0">
                    {items.map((item, i) => (
                        <div key={i} className="flex items-center justify-between py-3" style={{ borderBottom: i < items.length - 1 ? '1px solid rgba(31,47,87,0.06)' : 'none' }}>
                            <div>
                                <p className="text-sm font-semibold" style={{ color: '#1F2F57' }}>{item.name}</p>
                                {item.spec && <p className="text-xs" style={{ color: 'rgba(31,47,87,0.45)' }}>{item.spec}</p>}
                            </div>
                            <span className="text-sm font-bold" style={{ color: '#1F2F57' }}>S/{item.price.toFixed(2)}</span>
                        </div>
                    ))}
                </div>

                {/* Total */}
                <div className="flex items-center justify-between mt-4 pt-4" style={{ borderTop: '1.5px solid rgba(31,47,87,0.1)' }}>
                    <span className="text-sm font-bold" style={{ color: '#1F2F57' }}>Total</span>
                    <span className="text-2xl font-black" style={{ color: '#1F2F57' }}>S/ 289.60</span>
                </div>

                {/* Button */}
                <button className="mt-4 w-full py-3 rounded-xl text-sm font-bold text-white" style={{ background: '#1F4363' }}>
                    Cobrar y emitir boleta
                </button>
            </div>
        </div>
    )
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
function FaqItem({ q, a, open, onToggle }) {
    return (
        <div className="bg-white rounded-xl overflow-hidden" style={{ border: '1px solid rgba(31,47,87,0.08)' }}>
            <button onClick={onToggle} className="w-full flex items-center justify-between px-6 py-4 text-left gap-4">
                <span className="text-sm font-semibold" style={{ color: '#1F2F57' }}>{q}</span>
                {open
                    ? <ChevronUp size={16} style={{ color: '#FF821E', shrink: 0 }} />
                    : <ChevronDown size={16} style={{ color: 'rgba(31,47,87,0.4)', shrink: 0 }} />
                }
            </button>
            {open && (
                <div className="px-6 pb-4">
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(31,47,87,0.6)' }}>{a}</p>
                </div>
            )}
        </div>
    )
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function LandingPage() {
    const router  = useRouter()
    const [openFaq, setOpenFaq] = useState(null)

    return (
        <div className="min-h-screen font-sans" style={{ background: '#F4F7FB' }}>
            {/* ═══════════════ HERO ═══════════════ */}
            <section className="pt-24 pb-20 px-6 md:px-16" style={{ background: 'linear-gradient(160deg, #EEF2F7 0%, #fff 60%)' }}>
                <div className="max-w-7xl mx-auto">
                    {/* Chip */}
                    <div className="mb-5">
                        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold" style={{ background: 'rgba(25,142,123,0.1)', color: '#198E7B' }}>
                            <span className="w-1.5 h-1.5 rounded-full bg-[#198E7B] animate-pulse" />
                            Para tiendas de zapatos, ropa y bazar del Perú
                        </span>
                    </div>

                    <div className="flex flex-col lg:flex-row items-center gap-14">
                        {/* Copy */}
                        <div className="flex-1 max-w-xl">
                            <h1 className="text-4xl md:text-5xl lg:text-[52px] font-extrabold leading-[1.1] tracking-tight mb-5" style={{ color: '#1F2F57' }}>
                                Vende, controla tu stock por talla y emite boletas a SUNAT desde un solo lugar.
                            </h1>
                            <p className="text-base mb-8 leading-relaxed" style={{ color: 'rgba(31,47,87,0.6)' }}>
                                PuntoVenta360 reemplaza el cuaderno y el Excel. Funciona en la computadora de tu caja y en el celular de tus vendedores.
                            </p>

                            <div className="flex flex-wrap gap-3 mb-6">
                                <button
                                    onClick={() => router.push('/signup')}
                                    className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-opacity hover:opacity-90"
                                    style={{ background: '#FF821E' }}
                                >
                                    Empieza gratis 30 días
                                </button>
                                <button className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-colors hover:bg-gray-50" style={{ color: '#1F4363', border: '1.5px solid rgba(31,67,99,0.2)' }}>
                                    <Play size={14} fill="#1F4363" />
                                    Ver video · 2 min
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-5">
                                {['Sin tarjeta', 'Sin instalar nada', 'Ayuda por WhatsApp'].map(t => (
                                    <div key={t} className="flex items-center gap-1.5 text-xs font-medium" style={{ color: 'rgba(31,47,87,0.5)' }}>
                                        <Check size={13} style={{ color: '#198E7B' }} /> {t}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* POS mockup */}
                        <div className="flex-1 w-full max-w-xs lg:max-w-sm xl:max-w-md">
                            <PosMockup />
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ WORKS WITH ═══════════════ */}
            <section className="bg-white py-6 px-6" style={{ borderTop: '1px solid rgba(31,47,87,0.07)', borderBottom: '1px solid rgba(31,47,87,0.07)' }}>
                <div className="max-w-7xl mx-auto">
                    <p className="text-xs font-semibold mb-4 text-center" style={{ color: 'rgba(31,47,87,0.4)' }}>Funciona con lo que ya usas:</p>
                    <div className="flex flex-wrap justify-center gap-6">
                        {WORKS_WITH.map(({ label, color }) => (
                            <div key={label} className="flex items-center gap-2 text-xs font-medium" style={{ color: 'rgba(31,47,87,0.6)' }}>
                                <Check size={13} style={{ color }} /> {label}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ PAIN POINTS ═══════════════ */}
            <section className="py-20 px-6 md:px-16" style={{ background: '#F4F7FB' }}>
                <div className="max-w-7xl mx-auto">
                    <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#FF821E' }}>¿Te pasa esto?</span>
                    <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-10" style={{ color: '#1F2F57' }}>
                        Llevar una tienda con cuaderno cuesta plata
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {PAIN_POINTS.map((p, i) => (
                            <div key={i} className="bg-white rounded-2xl p-6" style={{ border: '1px solid rgba(31,47,87,0.07)' }}>
                                <div className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold mb-4 uppercase tracking-wide" style={{ background: 'rgba(239,68,68,0.08)', color: '#DC2626' }}>
                                    Antes
                                </div>
                                <p className="text-sm font-bold italic mb-4" style={{ color: 'rgba(31,47,87,0.7)' }}>"{p.before}"</p>
                                <div className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold mb-3 uppercase tracking-wide" style={{ background: 'rgba(25,142,123,0.1)', color: '#198E7B' }}>
                                    Con PuntoVenta360
                                </div>
                                <p className="text-sm" style={{ color: 'rgba(31,47,87,0.65)' }}>{p.after}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="video" className="py-20 px-6 md:px-16" style={{ background: '#1F2F57' }}>
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row gap-14 items-center">
                        <div className="flex-1 w-full max-w-lg lg:max-w-none">
                            <div className="relative rounded-2xl overflow-hidden aspect-video flex items-center justify-center cursor-pointer" style={{ background: '#142e48' }}>
                                <button className="w-16 h-16 rounded-full flex items-center justify-center transition-opacity hover:opacity-90" style={{ background: '#FF821E' }}>
                                    <Play size={24} fill="white" color="white" style={{ marginLeft: 3 }} />
                                </button>
                                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                                    <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>Así se vende con PuntoVenta360</span>
                                    <span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>2:19</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1">
                            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.5)' }}>Video · 2 minutos</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-8 text-white">
                                Mira cómo funciona antes de probarlo
                            </h2>

                            <div className="flex flex-col gap-3 mb-8">
                                {VIDEO_TIMELINE.map(({ time, label }) => (
                                    <div key={time} className="flex items-center gap-4">
                                        <span className="text-xs font-mono font-bold w-10 shrink-0" style={{ color: '#FF821E' }}>{time}</span>
                                        <span className="text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>{label}</span>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => router.push('/signup')}
                                className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-opacity hover:opacity-90"
                                style={{ background: '#FF821E' }}
                            >
                                Me convenció, probar gratis
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ FUNCIONES ═══════════════ */}
            <section id="funciones" className="py-20 px-6 md:px-16" style={{ background: '#F4F7FB' }}>
                <div className="max-w-7xl mx-auto">
                    <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#FF821E' }}>Funciones</span>
                    <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-3" style={{ color: '#1F2F57' }}>
                        Todo lo que tu tienda necesita, sin complicarte
                    </h2>
                    <p className="text-sm mb-12" style={{ color: 'rgba(31,47,87,0.5)' }}>
                        Letra grande, botones claros y pensado para quien atiende detrás del mostrador.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {FEATURES.map((f, i) => (
                            <div key={i} className="bg-white rounded-2xl p-6" style={{ border: '1px solid rgba(31,47,87,0.07)' }}>
                                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: f.bg, color: f.color }}>
                                    {f.icon}
                                </div>
                                <h3 className="text-base font-bold mb-2" style={{ color: '#1F2F57' }}>{f.title}</h3>
                                <p className="text-sm leading-relaxed" style={{ color: 'rgba(31,47,87,0.55)' }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ 3 PASOS ═══════════════ */}
            <section className="py-20 px-6 md:px-16 bg-white">
                <div className="max-w-7xl mx-auto">
                    <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#198E7B' }}>Empieza hoy</span>
                    <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-12" style={{ color: '#1F2F57' }}>
                        En 3 pasos ya estás vendiendo
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {STEPS.map((s, i) => (
                            <div key={i} className="flex gap-5">
                                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-black text-sm text-white" style={{ background: '#198E7B' }}>
                                    {s.n}
                                </div>
                                <div>
                                    <h3 className="text-base font-bold mb-1" style={{ color: '#1F2F57' }}>{s.title}</h3>
                                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(31,47,87,0.55)' }}>{s.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ PRICING PREVIEW ═══════════════ */}
            <section className="py-20 px-6 md:px-16" style={{ background: '#F4F7FB' }}>
                <div className="max-w-4xl mx-auto text-center">
                    <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#FF821E' }}>Precios</span>
                    <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-3" style={{ color: '#1F2F57' }}>
                        Un precio claro. 30 días gratis en cualquier plan.
                    </h2>
                    <p className="text-sm mb-10" style={{ color: 'rgba(31,47,87,0.5)' }}>Sin tarjeta para empezar. Cambia o cancela cuando quieras.</p>

                    {/* Toggle dummy */}
                    <div className="inline-flex items-center rounded-full mb-10 p-1" style={{ background: 'rgba(31,47,87,0.07)' }}>
                        <span className="px-4 py-1.5 rounded-full text-xs font-bold text-white" style={{ background: '#1F4363' }}>Mensual</span>
                        <span className="px-4 py-1.5 text-xs font-medium" style={{ color: 'rgba(31,47,87,0.5)' }}>Anual · 2 meses gratis</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {PLANS_PREVIEW.map((plan, i) => (
                            <div
                                key={i}
                                className="bg-white rounded-2xl p-6 text-left relative"
                                style={{
                                    border:     plan.highlight ? '2px solid #FF821E' : '1px solid rgba(31,47,87,0.09)',
                                    boxShadow:  plan.highlight ? '0 10px 40px rgba(255,130,30,0.12)' : 'none',
                                }}
                            >
                                {plan.highlight && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                        <span className="bg-[#FF821E] text-white text-[10px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wide">Más elegido</span>
                                    </div>
                                )}
                                <h3 className="text-base font-bold mb-1" style={{ color: '#1F2F57' }}>{plan.name}</h3>
                                <p className="text-xs mb-4" style={{ color: 'rgba(31,47,87,0.45)' }}>{plan.desc}</p>
                                <div className="flex items-end gap-1 mb-1">
                                    <span className="text-sm font-bold" style={{ color: 'rgba(31,47,87,0.5)' }}>S/</span>
                                    <span className="text-4xl font-black" style={{ color: '#1F2F57' }}>{plan.price}</span>
                                    <span className="text-sm mb-1" style={{ color: 'rgba(31,47,87,0.4)' }}>/mes</span>
                                </div>
                                <p className="text-[10px] mb-4" style={{ color: 'rgba(31,47,87,0.4)' }}>Facturado cada mes · IGV incluido</p>
                                <button
                                    onClick={() => router.push('/signup')}
                                    className="w-full py-2.5 rounded-xl text-sm font-bold text-white mb-5 transition-opacity hover:opacity-90"
                                    style={{ background: '#FF821E' }}
                                >
                                    Probar 30 días gratis
                                </button>
                                <ul className="flex flex-col gap-2.5">
                                    {plan.features.map((f, fi) => (
                                        <li key={fi} className="flex items-start gap-2 text-xs" style={{ color: 'rgba(31,47,87,0.65)' }}>
                                            <Check size={13} style={{ color: '#198E7B', marginTop: 1, shrink: 0 }} /> {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <a href="/precios" className="inline-flex items-center gap-1 mt-6 text-sm font-semibold transition-opacity hover:opacity-70" style={{ color: '#3960A9' }}>
                        Ver la comparación completa de planes <ArrowRight size={14} />
                    </a>
                </div>
            </section>

            {/* ═══════════════ FAQ ═══════════════ */}
            <section id="faq" className="py-20 px-6 md:px-16 bg-white">
                <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16">
                    <div className="lg:w-72 shrink-0">
                        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(31,47,87,0.4)' }}>Preguntas frecuentes</span>
                        <h2 className="text-3xl font-extrabold mt-2 mb-4" style={{ color: '#1F2F57' }}>Lo que más nos preguntan</h2>
                        <p className="text-sm" style={{ color: 'rgba(31,47,87,0.5)' }}>¿Otra duda?</p>
                        <a href="#" className="text-sm font-bold" style={{ color: '#FF821E' }}>Escríbenos por WhatsApp</a>
                    </div>
                    <div className="flex-1 flex flex-col gap-3">
                        {FAQS_LANDING.map((faq, i) => (
                            <FaqItem key={i} q={faq.q} a={faq.a} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? null : i)} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ CTA BANNER ═══════════════ */}
            <section className="py-16 px-6 md:px-16" style={{ background: '#1F4363' }}>
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-1">
                            Prueba PuntoVenta360 en tu tienda, 30 días gratis
                        </h2>
                        <p className="text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
                            Sin tarjeta. Si tienes dudas, te ayudamos a configurarlo por WhatsApp.
                        </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                        <button onClick={() => router.push('/signup')} className="px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-opacity hover:opacity-90" style={{ background: '#FF821E' }}>
                            Empezar gratis
                        </button>
                        <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white" style={{ border: '1.5px solid rgba(255,255,255,0.3)' }}>
                            <MessageCircle size={14} /> Hablar por WhatsApp
                        </button>
                    </div>
                </div>
            </section>

            {/* WhatsApp float */}
            <a
                href="#"
                className="fixed bottom-6 right-6 w-12 h-12 rounded-full flex items-center justify-center shadow-lg z-40 transition-opacity hover:opacity-90"
                style={{ background: '#25D366' }}
            >
                <MessageCircle size={22} color="white" />
            </a>
        </div>
    )
}
