'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, ChevronDown, ChevronUp, Play, Gift, MessageCircle } from 'lucide-react'

// ─── Data ─────────────────────────────────────────────────────────────────────
const PLANS = [
    {
        name: 'Básico', desc: 'Una tienda que recién empieza',
        monthly: 49, annual: 41,
        features: ['1 tienda y 1 caja', '2 usuarios', 'Boletas y facturas SUNAT', 'Stock por talla y color'],
        highlight: false,
    },
    {
        name: 'Negocio', desc: 'Varias tiendas y vendedores en el piso',
        monthly: 89, annual: 74,
        features: ['Hasta 3 tiendas', '8 usuarios', 'App del celular para vendedores', 'Créditos a clientes y reportes'],
        highlight: true,
    },
    {
        name: 'Pro', desc: 'Cadenas con almacén central',
        monthly: 149, annual: 124,
        features: ['Tiendas ilimitadas', 'Usuarios ilimitados', 'Órdenes de compra y traslados', 'Soporte prioritario por WhatsApp'],
        highlight: false,
    },
]

const TRIAL_TIMELINE = [
    { day: 'Día 1',      text: 'Creas tu cuenta en 3 minutos',           color: '#1EB3B2' },
    { day: 'Día 1 a 30', text: 'Vendes con todo el Plan Negocio',         color: '#1EB3B2' },
    { day: 'Día 25',     text: 'Te recordamos por WhatsApp',              color: '#1EB3B2' },
    { day: 'Día 30',     text: 'Eliges plan o tu cuenta pasa a solo lectura', color: '#1F2F57' },
]

// ─── Comparison table data ───────────────────────────────────────────────────
const TABLE_SECTIONS = [
    {
        title: 'VENTAS',
        rows: [
            { label: 'Punto de venta con escáner',           basico: true,         negocio: true,         pro: true },
            { label: 'Boletas y facturas SUNAT',             basico: 'Ilimitadas', negocio: 'Ilimitadas', pro: 'Ilimitadas' },
            { label: 'Cobro con Yape, Plin, tarjeta y mixto',basico: true,         negocio: true,         pro: true },
            { label: 'App del celular para vendedores',       basico: false,        negocio: true,         pro: true },
            { label: 'Créditos a clientes (fiar)',            basico: false,        negocio: true,         pro: true },
        ],
    },
    {
        title: 'INVENTARIO',
        rows: [
            { label: 'Stock por talla y color',          basico: true,  negocio: true,  pro: true },
            { label: 'Importar productos desde Excel',   basico: true,  negocio: true,  pro: true },
            { label: 'Órdenes de compra y recepción',    basico: false, negocio: false, pro: true },
            { label: 'Traslados entre tiendas',          basico: false, negocio: false, pro: true },
        ],
    },
    {
        title: 'TU NEGOCIO',
        rows: [
            { label: 'Tiendas',       basico: '1',       negocio: 'Hasta 3',     pro: 'Ilimitadas' },
            { label: 'Cajas',         basico: '1',       negocio: 'Hasta 6',     pro: 'Ilimitadas' },
            { label: 'Usuarios',      basico: '2',       negocio: '8',           pro: 'Ilimitados' },
            { label: 'Roles y permisos', basico: 'Básicos', negocio: 'Personalizados', pro: 'Personalizados' },
        ],
    },
    {
        title: 'AYUDA',
        rows: [
            { label: 'Ayuda por WhatsApp',          basico: 'Horario de oficina', negocio: 'Horario de oficina', pro: 'Prioritaria' },
            { label: 'Configuración inicial asistida', basico: false,              negocio: true,                  pro: true },
        ],
    },
]

const FAQS_PRECIOS = [
    { q: '¿Cómo puedo pagar?',        a: 'Con tarjeta de crédito o débito (cobro automático), Yape o Plin, o transferencia bancaria.' },
    { q: '¿Me dan factura?',           a: 'Sí, enviamos la factura electrónica a tu correo cada mes con tu RUC.' },
    { q: '¿Puedo cambiar de plan?',    a: 'Sí, puedes subir de plan en cualquier momento. El cargo se prorratea. Para bajar de plan, el cambio aplica al siguiente ciclo.' },
    { q: '¿Hay contrato o permanencia?', a: 'No. Puedes cancelar cuando quieras, sin penalidad. El acceso se mantiene hasta el fin del período pagado.' },
]

// ─── Cell renderer ────────────────────────────────────────────────────────────
function Cell({ value, highlighted }) {
    const bg = highlighted ? 'rgba(31,67,99,0.04)' : 'transparent'
    if (value === true)  return <td className="text-center py-3 px-4" style={{ background: bg }}><Check size={15} style={{ color: '#1EB3B2', margin: '0 auto' }} /></td>
    if (value === false) return <td className="text-center py-3 px-4 text-sm font-medium" style={{ color: 'rgba(31,47,87,0.2)', background: bg }}>—</td>
    return <td className="text-center py-3 px-4 text-xs font-semibold" style={{ color: highlighted ? '#1F2F57' : 'rgba(31,47,87,0.6)', background: bg }}>{value}</td>
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
function FaqItem({ q, a, open, onToggle }) {
    return (
        <div style={{ borderBottom: '1px solid rgba(31,47,87,0.07)' }}>
            <button onClick={onToggle} className="w-full flex items-center justify-between py-5 text-left gap-4">
                <span className="text-sm font-semibold" style={{ color: '#1F2F57' }}>{q}</span>
                {open
                    ? <ChevronUp size={16} style={{ color: '#1EB3B2', shrink: 0 }} />
                    : <ChevronDown size={16} style={{ color: 'rgba(31,47,87,0.35)', shrink: 0 }} />
                }
            </button>
            {open && (
                <div className="pb-5">
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(31,47,87,0.6)' }}>{a}</p>
                </div>
            )}
        </div>
    )
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function PreciosPage() {
    const router      = useRouter()
    const [annual,   setAnnual]  = useState(false)
    const [openFaq,  setOpenFaq] = useState(0)   // first FAQ open by default

    return (
        <div className="min-h-screen font-sans" style={{ background: '#F4F7FB' }}>
            {/* ═══════════════ HEADER ═══════════════ */}
            <section className="pt-24 pb-16 px-6 text-center bg-white" style={{ borderBottom: '1px solid rgba(31,47,87,0.07)' }}>
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#1EB3B2' }}>Precios</span>
                <h1 className="text-4xl md:text-5xl font-extrabold mt-2 mb-4" style={{ color: '#1F2F57' }}>
                    Elige el plan para tu tienda
                </h1>
                <p className="text-sm mb-8" style={{ color: 'rgba(31,47,87,0.5)' }}>
                    Todos los planes empiezan con <strong style={{ color: '#1F2F57' }}>30 días gratis, sin tarjeta</strong>. Precios en soles, IGV incluido.
                </p>

                {/* Toggle */}
                <div className="inline-flex items-center rounded-full p-1 mb-12" style={{ background: 'rgba(31,47,87,0.07)' }}>
                    <button
                        onClick={() => setAnnual(false)}
                        className="px-5 py-2 rounded-full text-sm font-bold transition-all"
                        style={{ background: !annual ? '#1F2F57' : 'transparent', color: !annual ? '#fff' : 'rgba(31,47,87,0.5)' }}
                    >
                        Mensual
                    </button>
                    <button
                        onClick={() => setAnnual(true)}
                        className="px-5 py-2 rounded-full text-sm font-bold transition-all"
                        style={{ background: annual ? '#1F2F57' : 'transparent', color: annual ? '#fff' : 'rgba(31,47,87,0.5)' }}
                    >
                        Anual · 2 meses gratis
                    </button>
                </div>

                {/* Plan cards */}
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                    {PLANS.map((plan, i) => {
                        const price = annual ? plan.annual : plan.monthly
                        return (
                            <div
                                key={i}
                                className="bg-white rounded-2xl p-6 text-left relative"
                                style={{
                                    border:     plan.highlight ? '2px solid #1F2F57' : '1px solid rgba(31,47,87,0.1)',
                                    boxShadow:  plan.highlight ? '0 8px 32px rgba(31,47,87,0.1)' : 'none',
                                }}
                            >
                                {plan.highlight && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                        <span className="bg-[#1F2F57] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">Más elegido</span>
                                    </div>
                                )}
                                <h3 className="text-base font-bold mb-1" style={{ color: '#1F2F57' }}>{plan.name}</h3>
                                <p className="text-xs mb-5" style={{ color: 'rgba(31,47,87,0.45)' }}>{plan.desc}</p>
                                <div className="flex items-end gap-1 mb-0.5">
                                    <span className="text-sm font-bold" style={{ color: 'rgba(31,47,87,0.4)' }}>S/</span>
                                    <span className="text-5xl font-black leading-none" style={{ color: '#1F2F57' }}>{price}</span>
                                    <span className="text-sm mb-1" style={{ color: 'rgba(31,47,87,0.4)' }}>/mes</span>
                                </div>
                                <p className="text-[10px] mb-5" style={{ color: 'rgba(31,47,87,0.4)' }}>
                                    {annual ? 'Facturado anualmente · IGV incluido' : 'Facturado cada mes · IGV incluido'}
                                </p>
                                <button
                                    onClick={() => router.push('/signup')}
                                    className="w-full py-2.5 rounded-xl text-sm font-bold text-white mb-5 transition-opacity hover:opacity-90"
                                    style={{ background: '#1EB3B2' }}
                                >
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
                        )
                    })}
                </div>
            </section>

            {/* ═══════════════ TRIAL EXPLANATION ═══════════════ */}
            <section className="py-12 px-6">
                <div className="max-w-4xl mx-auto">
                    <div
                        className="bg-white rounded-2xl p-7 flex flex-col md:flex-row gap-8"
                        style={{ border: '1.5px solid rgba(30,179,178,0.2)' }}
                    >
                        <div className="flex gap-4 md:w-64 shrink-0">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(255,130,30,0.1)', color: '#1EB3B2' }}>
                                <Gift size={18} />
                            </div>
                            <div>
                                <h3 className="text-base font-bold" style={{ color: '#1F2F57' }}>Así funciona la prueba gratis</h3>
                                <p className="text-xs mt-1 leading-relaxed" style={{ color: 'rgba(31,47,87,0.5)' }}>
                                    Usas el Plan Negocio completo. No te cobramos nada sin tu permiso.
                                </p>
                            </div>
                        </div>
                        <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-5">
                            {TRIAL_TIMELINE.map(({ day, text, color }) => (
                                <div key={day}>
                                    <span className="text-xs font-bold" style={{ color }}>{day}</span>
                                    <p className="text-xs mt-1 leading-relaxed" style={{ color: 'rgba(31,47,87,0.6)' }}>{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ COMPARISON TABLE ═══════════════ */}
            <section className="py-12 px-6">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-2xl font-extrabold mb-8" style={{ color: '#1F2F57' }}>Compara los planes</h2>

                    <div className="bg-white rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(31,47,87,0.09)' }}>
                        <table className="w-full">
                            <thead>
                                <tr style={{ borderBottom: '1px solid rgba(31,47,87,0.08)' }}>
                                    <th className="text-left px-5 py-4 text-sm font-bold" style={{ color: '#1F2F57', width: '40%' }}>Función</th>
                                    {PLANS.map((plan, i) => (
                                        <th key={i} className="text-center px-4 py-4" style={{ background: plan.highlight ? 'rgba(31,67,99,0.04)' : 'transparent' }}>
                                            <p className="text-sm font-bold" style={{ color: '#1F2F57' }}>{plan.name}</p>
                                            <p className="text-xs" style={{ color: 'rgba(31,47,87,0.4)' }}>S/ {plan.monthly} / mes</p>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {TABLE_SECTIONS.map((section) => (
                                    <React.Fragment key={section.title}>
                                        <tr style={{ background: 'rgba(31,47,87,0.03)' }}>
                                            <td colSpan={4} className="px-5 py-2 text-[11px] font-bold uppercase tracking-widest" style={{ color: 'rgba(31,47,87,0.4)' }}>
                                                {section.title}
                                            </td>
                                        </tr>
                                        {section.rows.map((row, ri) => (
                                            <tr key={ri} style={{ borderTop: '1px solid rgba(31,47,87,0.05)' }}>
                                                <td className="px-5 py-3 text-sm" style={{ color: 'rgba(31,47,87,0.7)' }}>{row.label}</td>
                                                <Cell value={row.basico}   highlighted={false} />
                                                <Cell value={row.negocio}  highlighted={true} />
                                                <Cell value={row.pro}      highlighted={false} />
                                            </tr>
                                        ))}
                                    </React.Fragment>
                                ))}
                            </tbody>
                        </table>
                        <div className="px-5 py-3" style={{ borderTop: '1px solid rgba(31,47,87,0.07)' }}>
                            <p className="text-[10px]" style={{ color: 'rgba(31,47,87,0.4)' }}>
                                Precios de ejemplo para el boceto. Comprobantes SUNAT ilimitados sujetos al costo de tu proveedor (Nubefact).
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ FAQ PAGOS ═══════════════ */}
            <section className="py-16 px-6">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16">
                    <div className="md:w-56 shrink-0">
                        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#1EB3B2' }}>Pagos</span>
                        <h2 className="text-2xl font-extrabold mt-2" style={{ color: '#1F2F57' }}>Preguntas sobre pagos</h2>
                    </div>
                    <div className="flex-1">
                        {FAQS_PRECIOS.map((faq, i) => (
                            <FaqItem key={i} q={faq.q} a={faq.a} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? null : i)} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ CTA BAR ═══════════════ */}
            <section className="py-16 px-6" style={{ background: '#1F2F57' }}>
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                        ¿Aún no estás seguro?<br />Mira el video de 2 minutos.
                    </h2>
                    <div className="flex items-center gap-3 shrink-0">
                        <button className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white transition-colors" style={{ border: '1.5px solid rgba(255,255,255,0.3)' }}>
                            <Play size={14} style={{ color: '#fff' }} /> Ver video
                        </button>
                        <button
                            onClick={() => router.push('/signup')}
                            className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white transition-opacity hover:opacity-90"
                            style={{ background: '#1EB3B2' }}
                        >
                            Empezar 30 días gratis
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
