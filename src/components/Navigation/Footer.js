'use client'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

const COLS = [
    {
        title: 'Producto',
        links: [
            { label: 'Funciones',   href: '/#funciones' },
            { label: 'Precios',     href: '/precios' },
            { label: 'Video',       href: '/#video' },
            { label: 'Novedades',   href: '#' },
        ],
    },
    {
        title: 'Ayuda',
        links: [
            { label: 'Centro de ayuda',     href: '#' },
            { label: 'WhatsApp',            href: 'https://chat.whatsapp.com/HggFXzBP8YXIEYBjf73vGk' },
            { label: 'Estado del sistema',  href: '#' },
            { label: 'Capacitación',        href: '#' },
        ],
    },
    {
        title: 'Legal',
        links: [
            { label: 'Términos de uso',        href: '#' },
            { label: 'Privacidad',             href: '#' },
            { label: 'Libro de reclamaciones', href: '#' },
        ],
    },
    {
        title: 'Social',
        links: [
            { label: 'Facebook',  href: '#' },
            { label: 'Instagram', href: '#' },
            { label: 'TikTok',    href: '#' },
            { label: 'YouTube',   href: '#' },
        ],
    },
]

export default function Footer() {
    const pathname = usePathname();

    if (pathname.startsWith('/dashboard')) return null;
    if (pathname.startsWith('/login'))     return null;
    if (pathname.startsWith('/signup'))    return null;

    return (
        <footer className="py-14 px-6 md:px-16"
            style={{ background: '#0F1729', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row gap-10">
                    {/* Brand */}
                    <div className="lg:w-56 shrink-0">
                        <span className="text-lg font-black text-white">
                            PuntoVenta<span style={{ color: '#1EB3B2' }}>360</span>
                        </span>
                        <p className="text-xs mt-2 leading-relaxed" style={{ color: 'rgba(255,255,255,0.3)' }}>
                            POS para tiendas de ropa, calzado y bazar del Perú. Vende, controla tu stock y emite boletas SUNAT.
                        </p>
                    </div>

                    {/* Columns */}
                    <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-8">
                        {COLS.map(col => (
                            <div key={col.title}>
                                <p className="text-xs font-bold mb-3" style={{ color: 'rgba(255,255,255,0.45)' }}>
                                    {col.title}
                                </p>
                                <ul className="flex flex-col gap-2">
                                    {col.links.map(({ label, href }) => (
                                        <li key={label}>
                                            <Link
                                                href={href}
                                                className="text-xs transition-opacity hover:opacity-70"
                                                style={{ color: 'rgba(255,255,255,0.28)' }}
                                            >
                                                {label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
                        © 2026 PuntoVenta360. Todos los derechos reservados.
                    </p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.15)' }}>
                        Hecho con ❤️ para tiendas peruanas
                    </p>
                </div>
            </div>
        </footer>
    )
}
