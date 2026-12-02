'use client'
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/Context/AuthContext";
import { usePathname } from "next/navigation";
import Image from "next/image";

const URL_LOGO = "https://res.cloudinary.com/dabyqnijl/image/upload/v1788581897/01_bl0vpw.png";

const NAV_LINKS = [
    { label: 'Funciones', href: '/#funciones' },
    { label: 'Video',     href: '/#video' },
    { label: 'Precios',   href: '/precios' },
    { label: 'Preguntas', href: '/#faq' },
];

export default function TopBar() {
    const { isAuthenticated } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const pathname  = usePathname();

    if (pathname.startsWith('/dashboard')) return null;
    if (pathname.startsWith('/login'))     return null;
    if (pathname.startsWith('/signup'))    return null;

    return (
        <nav
            className="fixed w-full z-50 bg-white"
            style={{ borderBottom: '1px solid rgba(31,67,99,0.08)', boxShadow: '0 1px 8px rgba(0,0,0,0.05)', height:70 }}
        >
            <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="shrink-0">
                    <Image src={URL_LOGO} alt="PuntoVenta360" width={160} height={40} style={{ objectFit: 'contain' }} />
                </Link>

                {/* Links (desktop) */}
                <div className="hidden md:flex items-center gap-7">
                    {NAV_LINKS.map(({ label, href }) => (
                        <Link
                            key={label}
                            href={href}
                            className="text-sm font-medium transition-colors hover:text-[#1F2F57]"
                            style={{ color: pathname === href ? '#1F2F57' : '#555' }}
                        >
                            {label}
                        </Link>
                    ))}
                </div>

                {/* Actions (desktop) */}
                <div className="hidden md:flex items-center gap-4">
                    {isAuthenticated ? (
                        <Link
                            href="/dashboard"
                            className="flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-full text-white transition-opacity hover:opacity-90"
                            style={{ background: '#1F2F57' }}
                        >
                            Ir al Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link href="/login" className="text-sm font-medium transition-colors hover:text-[#1F2F57]" style={{ color: '#555' }}>
                                Iniciar sesión
                            </Link>
                            <Link
                                href="/signup"
                                className="text-sm font-bold px-4 py-2 rounded-full text-white transition-opacity hover:opacity-90"
                                style={{ background: '#1EB3B2' }}
                            >
                                Prueba gratis 30 días
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile toggle */}
                <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-1" style={{ color: '#1F2F57' }}>
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-white px-6 pb-5 flex flex-col gap-4" style={{ borderTop: '1px solid rgba(31,67,99,0.07)', boxShadow: '0 8px 20px rgba(0,0,0,0.08)' }}>
                    {NAV_LINKS.map(({ label, href }) => (
                        <Link key={label} href={href} className="text-sm font-medium py-1" style={{ color: '#555' }} onClick={() => setIsOpen(false)}>
                            {label}
                        </Link>
                    ))}
                    {isAuthenticated ? (
                        <Link href="/dashboard" className="text-sm font-bold px-4 py-2.5 rounded-xl text-white text-center" style={{ background: '#1F2F57' }} onClick={() => setIsOpen(false)}>
                            Ir al Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link href="/login" className="text-sm font-medium" style={{ color: '#555' }} onClick={() => setIsOpen(false)}>Iniciar sesión</Link>
                            <Link href="/signup" className="text-sm font-bold px-4 py-2.5 rounded-full text-white text-center" style={{ background: '#1EB3B2' }} onClick={() => setIsOpen(false)}>
                                Prueba gratis 30 días
                            </Link>
                        </>
                    )}
                </div>
            )}
        </nav>
    );
}
