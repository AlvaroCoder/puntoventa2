'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
    { label: 'Funciones', href: '#funciones' },
    { label: 'Video',     href: '#video' },
    { label: 'Precios',   href: '/precios' },
    { label: 'Preguntas', href: '#faq' },
]

export default function LandingNav({ activePath = '' }) {
    const router  = useRouter()
    const [open, setOpen] = useState(false)

    return (
        <nav
            className="fixed top-0 left-0 right-0 z-50 bg-white"
            style={{ borderBottom: '1px solid rgba(31,67,99,0.08)', boxShadow: '0 1px 8px rgba(0,0,0,0.05)' }}
        >
            <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
                {/* Logo */}
                <button onClick={() => router.push('/')} className="flex items-center gap-2 shrink-0">
                    <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center"
                        style={{ background: '#1F4363' }}
                    >
                        <span className="text-white font-black text-xs">P</span>
                    </div>
                    <span className="font-bold text-sm" style={{ color: '#1F4363' }}>PuntoVenta360</span>
                </button>

                {/* Links (desktop) */}
                <div className="hidden md:flex items-center gap-7">
                    {NAV_LINKS.map(({ label, href }) => (
                        <a
                            key={label}
                            href={href}
                            className="text-sm font-medium transition-colors hover:text-[#1F4363]"
                            style={{ color: activePath === href ? '#1F4363' : '#555' }}
                        >
                            {label}
                        </a>
                    ))}
                </div>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <button
                        onClick={() => router.push('/login')}
                        className="text-sm font-medium transition-colors hover:text-[#1F4363]"
                        style={{ color: '#555' }}
                    >
                        Iniciar sesión
                    </button>
                    <button
                        onClick={() => router.push('/signup')}
                        className="text-sm font-bold px-4 py-2 rounded-full text-white transition-opacity hover:opacity-90"
                        style={{ background: '#FF821E' }}
                    >
                        Prueba gratis 30 días
                    </button>
                </div>

                {/* Mobile toggle */}
                <button onClick={() => setOpen(!open)} className="md:hidden p-1" style={{ color: '#1F4363' }}>
                    {open ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="md:hidden bg-white px-6 pb-4 flex flex-col gap-4" style={{ borderTop: '1px solid rgba(31,67,99,0.07)' }}>
                    {NAV_LINKS.map(({ label, href }) => (
                        <a key={label} href={href} className="text-sm font-medium py-1" style={{ color: '#555' }} onClick={() => setOpen(false)}>
                            {label}
                        </a>
                    ))}
                    <button onClick={() => router.push('/login')} className="text-sm font-medium text-left" style={{ color: '#555' }}>Iniciar sesión</button>
                    <button onClick={() => router.push('/signup')} className="text-sm font-bold px-4 py-2 rounded-full text-white text-center" style={{ background: '#FF821E' }}>
                        Prueba gratis 30 días
                    </button>
                </div>
            )}
        </nav>
    )
}
