'use client'
import React from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/Context/AuthContext'
import StorefrontIcon from '@mui/icons-material/Storefront'
import BadgeIcon from '@mui/icons-material/Badge'
import { Check, MessageCircle, ArrowRight } from 'lucide-react'

export default function ElegirNegocio() {
    const router = useRouter()
    const { user } = useAuth()
    const nombre = user?.nombre_completo?.split(' ')[0] ?? user?.email?.split('@')[0] ?? 'tú'

    return (
        <div className="flex-1 flex flex-col px-10 py-12 max-w-[900px] mx-auto w-full">
            <div
                className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full self-start"
                style={{ background: 'rgba(30,179,178,0.12)', color: '#1EB3B2' }}
            >
                <Check size={13} strokeWidth={3} />
                <span className="text-sm font-semibold">Cuenta creada</span>
            </div>

            <h1 className="text-4xl font-black mb-2 leading-tight" style={{ color: '#1F2F57' }}>
                ¡Hola, {nombre}! ¿Cómo empezamos?
            </h1>
            <p className="text-base mb-10" style={{ color: 'rgba(31,47,87,0.5)' }}>
                Elige una opción. Puedes hacer la otra cuando quieras desde el menú de negocios.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full mb-10">
                {/* Crear negocio */}
                <div
                    className="bg-white rounded-2xl border p-7 flex flex-col gap-5"
                    style={{ borderColor: 'rgba(31,47,87,0.12)' }}
                >
                    <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center"
                        style={{ background: '#1F2F57' }}
                    >
                        <StorefrontIcon sx={{ fontSize: 28, color: '#fff' }} />
                    </div>
                    <div>
                        <p className="text-xl font-bold mb-1" style={{ color: '#1F2F57' }}>
                            Crear mi primer negocio
                        </p>
                        <p className="text-sm" style={{ color: 'rgba(31,47,87,0.5)' }}>
                            Soy dueño. Registro mi empresa, mi tienda y empiezo a vender.
                        </p>
                    </div>
                    <button
                        onClick={() => router.push('/dashboard/empresa/crear')}
                        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm text-white transition-opacity hover:opacity-90"
                        style={{ background: '#1F2F57' }}
                    >
                        Crear negocio <ArrowRight size={15} />
                    </button>
                </div>

                {/* Unirme */}
                <div
                    className="bg-white rounded-2xl border p-7 flex flex-col gap-5"
                    style={{ borderColor: 'rgba(31,47,87,0.12)' }}
                >
                    <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center"
                        style={{ background: 'rgba(30,179,178,0.12)' }}
                    >
                        <BadgeIcon sx={{ fontSize: 28, color: '#1EB3B2' }} />
                    </div>
                    <div>
                        <p className="text-xl font-bold mb-1" style={{ color: '#1F2F57' }}>
                            Unirme a un negocio
                        </p>
                        <p className="text-sm" style={{ color: 'rgba(31,47,87,0.5)' }}>
                            Trabajo en una tienda. Tengo un código, un QR o una invitación del dueño.
                        </p>
                    </div>
                    <button
                        onClick={() => router.push('/dashboard/trabajadores/invitar')}
                        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm border transition-colors hover:bg-gray-50"
                        style={{ color: '#1F2F57', borderColor: 'rgba(31,47,87,0.2)' }}
                    >
                        Unirme <ArrowRight size={15} />
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-2" style={{ color: 'rgba(31,47,87,0.5)' }}>
                <MessageCircle size={15} />
                <span className="text-sm">¿Dudas?</span>
                <a
                    href="https://wa.me/51999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold"
                    style={{ color: '#1EB3B2' }}
                >
                    Escríbenos por WhatsApp
                </a>
            </div>
        </div>
    )
}
