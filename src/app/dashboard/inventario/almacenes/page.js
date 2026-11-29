'use client'
import React, { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { Plus, Warehouse, Pencil, Trash2, Store, Tag } from 'lucide-react'
import { Title } from '@/shared/components/Title'
import { deleteAlmacen } from '@/Connections/almacen'

const C = { navy: '#1F2F57', blue: '#3960A9', texto: 'rgba(31,47,87,0.5)', bg: '#E1E7F0' }

const TIPO_COLOR = {
    VITRINA:   { bg: 'rgba(57,96,169,0.1)',  color: '#3960A9' },
    PRINCIPAL: { bg: 'rgba(31,47,87,0.1)',   color: '#1F2F57' },
    DEPOSITO:  { bg: 'rgba(249,115,22,0.1)', color: '#C45500' },
    TRANSITO:  { bg: 'rgba(232,160,32,0.1)', color: '#97620A' },
    VIRTUAL:   { bg: 'rgba(25,142,123,0.1)', color: '#147A6C' },
}
const TIPO_LABEL = {
    VITRINA: 'Vitrina', PRINCIPAL: 'Principal', DEPOSITO: 'Depósito',
    TRANSITO: 'Tránsito', VIRTUAL: 'Virtual',
}

function SkeletonCard() {
    return (
        <div className="bg-white rounded-xl p-5 flex flex-col gap-3 animate-pulse" style={{ border: '0.5px solid rgba(31,47,87,0.1)' }}>
            <div className="h-4 w-2/3 rounded-lg" style={{ background: 'rgba(31,47,87,0.07)' }} />
            <div className="h-3 w-1/3 rounded-lg" style={{ background: 'rgba(31,47,87,0.05)' }} />
            <div className="h-3 w-1/2 rounded-lg" style={{ background: 'rgba(31,47,87,0.05)' }} />
        </div>
    )
}

function AlmacenCard({ almacen, onDelete }) {
    const router = useRouter()
    const [confirmando, setConfirmando] = useState(false)
    const [deleting, setDeleting] = useState(false)
    const tipo = almacen.tipo ?? 'PRINCIPAL'
    const tipoStyle = TIPO_COLOR[tipo] ?? TIPO_COLOR.PRINCIPAL

    const handleDelete = async () => {
        setDeleting(true)
        const res = await onDelete(almacen.id)
        if (!res) setDeleting(false)
    }

    return (
        <div
            className="bg-white rounded-xl overflow-hidden transition-shadow hover:shadow-sm"
            style={{ border: '0.5px solid rgba(31,47,87,0.1)' }}
        >
            <div className="px-5 py-4 flex flex-col gap-3">
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                            style={{ background: 'rgba(31,47,87,0.06)' }}
                        >
                            <Warehouse size={16} style={{ color: C.navy }} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-bold truncate" style={{ color: C.navy }}>{almacen.nombre}</p>
                            {almacen.codigo && (
                                <p className="text-[11px] font-mono" style={{ color: C.texto }}>{almacen.codigo}</p>
                            )}
                        </div>
                    </div>
                    <span
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0"
                        style={{ background: tipoStyle.bg, color: tipoStyle.color }}
                    >
                        {TIPO_LABEL[tipo] ?? tipo}
                    </span>
                </div>

                {/* Meta */}
                <div className="flex flex-col gap-1.5">
                    {almacen.tienda?.nombre && (
                        <div className="flex items-center gap-1.5">
                            <Store size={12} style={{ color: C.texto }} />
                            <span className="text-xs" style={{ color: C.texto }}>{almacen.tienda.nombre}</span>
                        </div>
                    )}
                    {almacen.descripcion && (
                        <div className="flex items-center gap-1.5">
                            <Tag size={12} style={{ color: C.texto }} />
                            <span className="text-xs truncate" style={{ color: C.texto }}>{almacen.descripcion}</span>
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div
                    className="flex items-center justify-between pt-3"
                    style={{ borderTop: '0.5px solid rgba(31,47,87,0.07)' }}
                >
                    {confirmando ? (
                        <div className="flex items-center gap-2 w-full">
                            <span className="text-xs" style={{ color: C.texto }}>¿Eliminar almacén?</span>
                            <button
                                onClick={handleDelete}
                                disabled={deleting}
                                className="text-[11px] font-bold px-3 py-1.5 rounded-lg"
                                style={{ background: '#EF4444', color: '#fff' }}
                            >
                                {deleting ? '...' : 'Sí, eliminar'}
                            </button>
                            <button
                                onClick={() => setConfirmando(false)}
                                className="text-[11px] font-semibold px-2 py-1.5 rounded-lg"
                                style={{ color: C.texto }}
                            >
                                Cancelar
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2 ml-auto">
                            <button
                                onClick={() => router.push(`/dashboard/inventario/almacenes/${almacen.id}`)}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors hover:bg-gray-50"
                                style={{ color: C.navy, border: '0.5px solid rgba(31,47,87,0.15)' }}
                            >
                                <Pencil size={11} />
                                Editar
                            </button>
                            <button
                                onClick={() => setConfirmando(true)}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors hover:bg-red-50"
                                style={{ color: '#EF4444', border: '0.5px solid rgba(239,68,68,0.2)' }}
                            >
                                <Trash2 size={11} />
                                Eliminar
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default function Page() {
    const router = useRouter()
    const [almacenes, setAlmacenes] = useState([])
    const [loading,   setLoading]   = useState(true)

    const cargar = useCallback(async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/almacenes')
            const json = await res.json()
            const lista = Array.isArray(json?.data) ? json.data
                        : Array.isArray(json)       ? json
                        : []
            setAlmacenes(lista)
        } catch {
            toast.error('Error al cargar almacenes')
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => { cargar() }, [cargar])

    const handleDelete = async (id) => {
        try {
            const res = await deleteAlmacen(id)
            if (res.ok) {
                toast.success('Almacén eliminado')
                setAlmacenes(prev => prev.filter(a => a.id !== id))
                return true
            } else {
                toast.error(res.message || 'No se pudo eliminar')
                return false
            }
        } catch {
            toast.error('Error inesperado')
            return false
        }
    }

    return (
        <div className="p-6 flex flex-col gap-6 min-h-full" style={{ background: C.bg }}>

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <Title>Gestión de almacenes</Title>
                    <p className="text-xs mt-0.5" style={{ color: C.texto }}>
                        Administra los almacenes físicos y virtuales de tus tiendas.
                    </p>
                </div>
                <button
                    onClick={() => router.push('/dashboard/inventario/almacenes/create')}
                    className="flex items-center gap-1.5 h-9 px-4 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90 self-start sm:self-auto"
                    style={{ background: C.navy }}
                >
                    <Plus size={14} />
                    Nuevo almacén
                </button>
            </div>

            {/* Grid */}
            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3, 4, 5, 6].map(i => <SkeletonCard key={i} />)}
                </div>
            ) : almacenes.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-4 py-20">
                    <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center"
                        style={{ background: 'rgba(31,47,87,0.07)' }}
                    >
                        <Warehouse size={28} style={{ color: C.texto }} />
                    </div>
                    <div className="text-center">
                        <p className="text-sm font-bold" style={{ color: C.navy }}>Sin almacenes registrados</p>
                        <p className="text-xs mt-1" style={{ color: C.texto }}>Crea el primero para comenzar a gestionar tu inventario.</p>
                    </div>
                    <button
                        onClick={() => router.push('/dashboard/inventario/almacenes/create')}
                        className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold text-white transition-opacity hover:opacity-90"
                        style={{ background: C.navy }}
                    >
                        <Plus size={13} />
                        Crear primer almacén
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {almacenes.map(a => (
                        <AlmacenCard key={a.id} almacen={a} onDelete={handleDelete} />
                    ))}
                </div>
            )}

        </div>
    )
}
