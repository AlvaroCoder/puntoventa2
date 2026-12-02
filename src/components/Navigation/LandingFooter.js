import Link from 'next/link'

const LINKS = {
    'Producto': [
        { label: 'Funciones', href: '/#funciones' },
        { label: 'Precios',   href: '/precios' },
        { label: 'Video',     href: '/#video' },
    ],
    'Ayuda': [
        { label: 'Preguntas frecuentes', href: '/#faq' },
        { label: 'WhatsApp 8XX XXX XXX', href: '#' },
        { label: 'Iniciar sesión',        href: '/login' },
    ],
    'Legal': [
        { label: 'Términos de uso',       href: '#' },
        { label: 'Privacidad',            href: '#' },
        { label: 'Libro de reclamaciones',href: '#' },
    ],
}

export default function LandingFooter() {
    return (
        <footer className="pt-14 pb-8 px-6" style={{ background: '#111827' }}>
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: '#1F4363' }}>
                                <span className="text-white font-black text-xs">P</span>
                            </div>
                            <span className="font-bold text-sm text-white">PuntoVenta360</span>
                        </div>
                        <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
                            Sistema de ventas e inventario para tiendas del Perú.
                        </p>
                    </div>

                    {/* Link columns */}
                    {Object.entries(LINKS).map(([section, items]) => (
                        <div key={section}>
                            <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'rgba(255,255,255,0.35)' }}>
                                {section}
                            </p>
                            <ul className="flex flex-col gap-2.5">
                                {items.map(({ label, href }) => (
                                    <li key={label}>
                                        <Link
                                            href={href}
                                            className="text-sm transition-colors hover:text-white"
                                            style={{ color: 'rgba(255,255,255,0.55)' }}
                                        >
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <p className="mt-6 text-center text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
                    © 2026 PuntoVenta360 · alvacode.dev
                </p>
            </div>
        </footer>
    )
}
