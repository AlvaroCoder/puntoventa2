'use client'
import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { generateCodigo } from '@/modules/inventary/components/StepperProduct2/stepper2.helpers'
import { inventarioService } from '@/modules/inventary/service/inventario.service'
import { trabajadorService } from '@/modules/trabajador/service/trabajador.service'
import PageCreateTienda from '@/modules/inventary/PageCreateTienda'

const today = () => new Date().toISOString().slice(0, 10)

export default function CreateTiendaPage() {
    const router = useRouter()

    const [loading,       setLoading]       = useState(false)
    const [trabajadores,  setTrabajadores]  = useState([])
    const [codigoManual,  setCodigoManual]  = useState(false)

    const [form, setForm] = useState({
        nombre:          '',
        codigo:          '',
        direccion:       '',
        telefono:        '',
        responsable_id:  '',
        fecha_apertura:  today(),
    })

    const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

    // Auto-generate código reactivo
    useEffect(() => {
        if (form.nombre.trim() && !codigoManual) {
            set('codigo', generateCodigo(form.nombre))
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [form.nombre])

    // Cargar equipo
    useEffect(() => {
        trabajadorService.getMiEquipo(true)
            .then(lista => setTrabajadores(lista))
            .catch(() => setTrabajadores([]))
    }, [])

    const handleCodigoChange = (val) => {
        setCodigoManual(true)
        set('codigo', val.toUpperCase())
    }

    const handleRegenerar = () => {
        setCodigoManual(false)
        set('codigo', generateCodigo(form.nombre))
    }

    const handleSubmit = async () => {
        if (!form.nombre.trim()) { toast.error('El nombre es obligatorio'); return }

        setLoading(true)
        try {
            const payload = {
                nombre:          form.nombre.trim(),
                codigo:          form.codigo.trim(),
                direccion:       form.direccion.trim(),
                telefono:        form.telefono.trim(),
                fecha_apertura:  form.fecha_apertura,
                ...(form.responsable_id && { responsable_id: Number(form.responsable_id) }),
            }
            await inventarioService.createTienda(payload)
            toast.success('Tienda creada correctamente')
            router.push('/dashboard/inventario/tienda')
        } catch {
            toast.error('No se pudo guardar la tienda')
        } finally {
            setLoading(false)
        }
    }

    return (
        <PageCreateTienda
            loading={loading}
            form={form}
            set={set}
            trabajadores={trabajadores}
            handleCodigoChange={handleCodigoChange}
            handleRegenerar={handleRegenerar}
            handleSubmit={handleSubmit}
        />
    )
}
