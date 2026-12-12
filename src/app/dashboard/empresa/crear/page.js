'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ArrowRight, Gift } from 'lucide-react'
import { toast } from 'react-toastify'

import EmpresaStepper    from '@/components/Empresa/EmpresaStepper'
import StepRubro         from '@/components/Empresa/StepRubro'
import StepDatosNegocio  from '@/components/Empresa/StepDatosNegocio'
import { crearEmpresa }  from '@/Connections/empresa'
import { updateSessionToken } from '@/lib/authentication'
import { useEmpresa }    from '@/Context/EmpresaContext'

export default function CrearEmpresaPage() {
    const router  = useRouter()
    const { refresh } = useEmpresa()

    const [step, setStep] = useState(1)
    const [form, setForm] = useState({
        rubro_id:         null,
        nombre_empresa:   '',
        nombre_comercial: '',
        ruc:              '',
        telefono:         '',
        direccion:        '',
        logo_url:         '',
        moneda_base:      'PEN',
    })
    const [errors,    setErrors]    = useState({})
    const [isLoading, setIsLoading] = useState(false)

    // ── Rubro names cache (from GridSelectCardRubro selection) ────────────────
    const [rubroNombre, setRubroNombre] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target
        if (name === '_goBack') { setStep(1); return }
        if (name === '_rucError') {
            setErrors(p => value ? { ...p, ruc: value } : (({ ruc, ...rest }) => rest)(p))
            return
        }
        setForm(p => ({ ...p, [name]: value }))
        if (errors[name]) setErrors(p => { const n = { ...p }; delete n[name]; return n })
    }

    const handleSelectRubro = (id, nombre = '') => {
        setForm(p => ({ ...p, rubro_id: id }))
        if (nombre) setRubroNombre(nombre)
    }

    const validateStep2 = () => {
        const errs = {}
        if (!form.nombre_comercial.trim()) errs.nombre_comercial = 'El nombre comercial es obligatorio'
        if (form.ruc && form.ruc.length !== 11) errs.ruc = 'El RUC debe tener 11 dígitos'
        setErrors(errs)
        return Object.keys(errs).length === 0
    }

    const handleContinue = async () => {
        if (step === 1) {
            if (!form.rubro_id) {
                toast.warning('Elige el rubro de tu negocio')
                return
            }
            setStep(2)
            return
        }

        if (!validateStep2()) return

        setIsLoading(true)
        const payload = {
            nombre_comercial: form.nombre_comercial,
            rubro_id:         form.rubro_id,
            moneda_base:      form.moneda_base,
            ...(form.nombre_empresa ? { nombre_empresa: form.nombre_empresa } : {}),
            ...(form.ruc            ? { ruc: form.ruc }                       : {}),
            ...(form.telefono       ? { telefono: form.telefono }             : {}),
            ...(form.direccion      ? { direccion: form.direccion }           : {}),
            ...(form.logo_url       ? { logo_url: form.logo_url }             : {}),
        }
        console.log('Creating empresa with payload:', payload)  // Debug
        const res = await crearEmpresa(payload)
        setIsLoading(false)

        if (!res.ok) {
            toast.error(res.message || 'Error al crear la empresa')
            return
        }

        const newToken = res.data?.token
        if (newToken) {
            await updateSessionToken(newToken)
        }

        await refresh()
        toast.success('¡Negocio creado! Empieza tu prueba de 30 días.')
        router.push('/dashboard')
    }

    return (
        <div className="min-h-screen flex items-start justify-center px-4 py-10" style={{ background: '#E1E7F0' }}>
            <div
                className="bg-white w-full max-w-2xl rounded-3xl shadow-xl overflow-hidden"
                style={{ border: '1px solid rgba(31,47,87,0.08)' }}
            >
                {/* Stepper */}
                <div className="px-10 pt-8 pb-6">
                    <EmpresaStepper currentStep={step} />
                </div>

                <div className="px-0 pb-6">
                    {step === 1 ? (
                        <StepRubro
                            formData={form}
                            onSelect={handleSelectRubro}
                        />
                    ) : (
                        <StepDatosNegocio
                            formData={form}
                            onChange={handleChange}
                            errors={errors}
                            rubroNombre={rubroNombre}
                        />
                    )}
                </div>

                <div
                    className="flex items-center px-8 py-5"
                    style={{
                        borderTop: '1px solid rgba(31,47,87,0.07)',
                        justifyContent: step === 2 ? 'space-between' : 'space-between',
                    }}
                >
                    <button
                        onClick={() => step === 1 ? router.back() : setStep(1)}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-colors hover:bg-gray-50"
                        style={{ color: '#1F2F57' }}
                    >
                        <ArrowLeft size={15} /> Atrás
                    </button>

                    {step === 2 && (
                        <span className="flex items-center gap-1.5 text-xs font-medium" style={{ color: 'rgba(31,47,87,0.45)' }}>
                            <Gift size={13} /> Empieza tu prueba de 30 días
                        </span>
                    )}

                    <button
                        onClick={handleContinue}
                        disabled={isLoading}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white transition-all active:scale-95 disabled:opacity-70"
                        style={{ background: '#1F2F57' }}
                    >
                        {isLoading
                            ? 'Creando…'
                            : step === 1
                                ? 'Continuar'
                                : 'Crear negocio'
                        }
                        {!isLoading && <ArrowRight size={15} />}
                    </button>
                </div>
            </div>
        </div>
    )
}
