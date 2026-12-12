'use client'
import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/Context/AuthContext";
import { usePathname } from "next/navigation";
import Image from "next/image";

const URL_LOGO =
  "https://res.cloudinary.com/uu5mvjaq/image/upload/v1796866936/positivo.png";

const NAV_LINKS = [
    { label: 'Funciones', href: '/#funciones' },
    { label: 'Video',     href: '/#video' },
    { label: 'Precios',   href: '/precios' },
    { label: 'Preguntas', href: '/#preguntas' },
];

export default function TopBar() {
    const { isAuthenticated } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    const isLanding = pathname === '/';

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    if (pathname.startsWith('/dashboard')) return null;
    if (pathname.startsWith('/login'))     return null;
    if (pathname.startsWith('/signup'))    return null;

    const transparent = isLanding && !scrolled;
    const darkBg = transparent
        ? 'transparent'
        : isLanding
            ? 'rgba(16,24,40,0.88)'
            : scrolled
                ? '#1F2F57'
                : '#fff';
    const onDark = darkBg !== '#fff';

    return (
        <nav
            className="fixed w-full z-50 transition-all duration-300"
            style={{
                height: 70,
                background: darkBg,
                backdropFilter: !transparent ? 'blur(14px)' : undefined,
                borderBottom: transparent
                    ? 'none'
                    : onDark
                        ? '1px solid rgba(255,255,255,0.07)'
                        : '1px solid rgba(31,67,99,0.08)',
                boxShadow: transparent ? 'none' : onDark ? '0 2px 24px rgba(0,0,0,0.18)' : '0 1px 8px rgba(0,0,0,0.05)',
            }}
        >
            <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
                <Link href="/" className="shrink-0">
                    <Image src={URL_LOGO} alt="PuntoVenta360" width={160} height={40} style={{ objectFit: 'contain' }} />
                </Link>

                {isLanding ? (
                    <div className="hidden md:flex items-center gap-1 rounded-full px-2 py-1.5"
                        style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)' }}>
                        <span className="px-4 py-1.5 rounded-full text-sm font-semibold" style={{ background: '#fff', color: '#1F2F57' }}>
                            Inicio
                        </span>
                        {NAV_LINKS.map(({ label, href }) => (
                            <Link key={label} href={href}
                                className="px-4 py-1.5 rounded-full text-sm font-medium transition-colors hover:bg-white/10"
                                style={{ color: 'rgba(255,255,255,0.82)' }}>
                                {label}
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="hidden md:flex items-center gap-7">
                        {NAV_LINKS.map(({ label, href }) => (
                            <Link key={label} href={href}
                                className="text-sm font-medium transition-colors hover:text-[#1F2F57]"
                                style={{ color: '#555' }}>
                                {label}
                            </Link>
                        ))}
                    </div>
                )}

                <div className="hidden md:flex items-center gap-4">
                    {isAuthenticated ? (
                        <Link href="/dashboard"
                            className="text-sm font-bold px-4 py-2 rounded-full text-white transition-opacity hover:opacity-90"
                            style={{ background: '#1EB3B2' }}>
                            Ir al Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link href="/login" className="text-sm font-medium transition-opacity hover:opacity-70"
                                style={{ color: isLanding ? 'rgba(255,255,255,0.75)' : '#555' }}>
                                Iniciar sesión
                            </Link>
                            <Link href="/signup"
                                className="text-sm font-bold px-5 py-2 rounded-full transition-opacity hover:opacity-90"
                                style={{ background: '#fff', color: '#1F2F57' }}>
                                Empezar ya
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile toggle */}
                <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-1"
                    style={{ color: onDark ? '#fff' : '#1F2F57' }}>
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {isOpen && (
                <div className="md:hidden px-6 pb-5 flex flex-col gap-4"
                    style={{
                        background: isLanding ? 'rgba(16,24,40,0.95)' : '#fff',
                        borderTop: `1px solid ${isLanding ? 'rgba(255,255,255,0.08)' : 'rgba(31,67,99,0.07)'}`,
                    }}>
                    {NAV_LINKS.map(({ label, href }) => (
                        <Link key={label} href={href} className="text-sm font-medium py-1"
                            style={{ color: isLanding ? 'rgba(255,255,255,0.75)' : '#555' }}
                            onClick={() => setIsOpen(false)}>
                            {label}
                        </Link>
                    ))}
                    {isAuthenticated ? (
                        <Link href="/dashboard" className="text-sm font-bold px-4 py-2.5 rounded-xl text-white text-center"
                            style={{ background: '#1EB3B2' }} onClick={() => setIsOpen(false)}>
                            Ir al Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link href="/login" className="text-sm font-medium"
                                style={{ color: isLanding ? 'rgba(255,255,255,0.6)' : '#555' }}
                                onClick={() => setIsOpen(false)}>
                                Iniciar sesión
                            </Link>
                            <Link href="/signup" className="text-sm font-bold px-4 py-2.5 rounded-full text-center"
                                style={{ background: '#fff', color: '#1F2F57' }}
                                onClick={() => setIsOpen(false)}>
                                Empezar ya
                            </Link>
                        </>
                    )}
                </div>
            )}
        </nav>
    );
}
