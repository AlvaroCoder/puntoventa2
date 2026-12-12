'use client'
import React, { useState, useEffect, useCallback } from 'react'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { validateEmail } from '@/lib/validation'
import PageLoader from '@/components/Loading/PageLoader'

import SignupStepper        from '@/components/Stepper/SignupStepper'
import StepCuenta          from '@/components/Stepper/StepCuenta'
import StepVerificarEmail  from '@/components/Stepper/StepVerificarEmail'
import StepDatosPersonales from '@/components/Stepper/StepDatosPersonales'
import StepUbicacion       from '@/components/Stepper/StepUbicacion'

import {
  registerUser,
  verificarEmailCodigo,
  reenviarCodigo,
  actualizarDatosPersonales,
  actualizarUbicacion,
} from '@/Connections/onboarding'
import { setRegistrationSession } from '@/lib/authentication'

const PASSWORD_REQS = [
  p => p.length >= 8,
  p => /[A-Z]/.test(p),
  p => /[a-z]/.test(p),
  p => /\d/.test(p),
  p => /[!@#$%^&*(),.?":{}|<>]/.test(p),
]

export default function SignUpPage() {
  const router = useRouter()

  const [step,      setStep]      = useState(1)
  const [token,     setToken]     = useState(null)
  const [email,     setEmail]     = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errors,    setErrors]    = useState({})

  const [formP1, setFormP1] = useState({ email: '', password: '', confirmPassword: '' })
  const [formP3, setFormP3] = useState({ nombre_completo: '', tipo_documento: 'DNI', numero_documento: '', telefono: '' })
  const [formP4, setFormP4] = useState({ pais: 'PE', departamento: '', provincia: '', ciudad: '', distrito: '', codigo_postal: '' })
  const [otp,    setOtp]    = useState(['', '', '', '', '', ''])

  const [cooldown, setCooldown] = useState(60)

  useEffect(() => {
    if (step !== 2 || cooldown <= 0) return
    const id = setTimeout(() => setCooldown(c => c - 1), 1000)
    return () => clearTimeout(id)
  }, [step, cooldown])

  const handleP1Change = e => {
    const { name, value } = e.target
    setFormP1(p => ({ ...p, [name]: value }))
    if (errors[name]) setErrors(p => { const n = { ...p }; delete n[name]; return n })
  }

  const handleP3Change = e => {
    const { name, value } = e.target
    setFormP3(p => ({ ...p, [name]: value }))
    if (errors[name]) setErrors(p => { const n = { ...p }; delete n[name]; return n })
  }

  const handleP4Change = e => {
    const { name, value } = e.target
    setFormP4(p => ({ ...p, [name]: value }))
    if (errors[name]) setErrors(p => { const n = { ...p }; delete n[name]; return n })
  }

  // ── Validations ───────────────────────────────────────────────────────────
  const validateP1 = () => {
    const errs = {}
    if (!formP1.email)                             errs.email = 'El correo es obligatorio'
    else if (!validateEmail(formP1.email))         errs.email = 'Formato inválido'
    if (!PASSWORD_REQS.every(r => r(formP1.password))) errs.password = 'La contraseña no cumple los requisitos'
    if (formP1.password !== formP1.confirmPassword)    errs.confirmPassword = 'Las contraseñas no coinciden'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const validateP3 = () => {
    const errs = {}
    if (!formP3.nombre_completo.trim())   errs.nombre_completo = 'Obligatorio'
    if (!formP3.numero_documento.trim())  errs.numero_documento = 'Obligatorio'
    if (!formP3.telefono.trim())          errs.telefono = 'Obligatorio'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const validateP4 = () => {
    const errs = {}
    if (!formP4.departamento) errs.departamento = 'Selecciona un departamento'
    if (!formP4.ciudad)       errs.ciudad = 'Selecciona una provincia'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleReenviar = useCallback(async () => {
    if (!token) return
    const res = await reenviarCodigo(token)
    if (res.ok) {
      toast.success('Código reenviado')
      setCooldown(60)
    } else if (res.status === 429) {
      const wait = res.data?.reintentar_en ?? 60
      setCooldown(wait)
      toast.warning(`Espera ${wait}s antes de reenviar`)
    } else {
      toast.error(res.message || 'No se pudo reenviar el código')
    }
  }, [token])

  const handleContinue = async () => {
    setErrors({})

    if (step === 1) {
      if (!validateP1()) return
      setIsLoading(true)
      const res = await registerUser({ email: formP1.email, password: formP1.password });
      console.log('registerUser response:', res); 
      setIsLoading(false)
      if (res.status === 409) {
        setErrors({ email: 'Este correo ya tiene una cuenta. Inicia sesión.' })
        return
      }
      if (!res.ok) {
        toast.error(res.message || 'Error al crear la cuenta')
        return
      }
      setToken(res.data.token)
      setEmail(formP1.email)
      setCooldown(60)
      setStep(2)
      return
    }

    if (step === 2) {
      const codigo = otp.join('')
      if (codigo.length < 6) {
        setErrors({ codigo: 'Ingresa los 6 dígitos del código' })
        return
      }
      setIsLoading(true)
      const res = await verificarEmailCodigo(codigo, token)
      setIsLoading(false)
      if (!res.ok) {
        const intentos = res.data?.intentos_restantes
        setErrors({
          codigo: intentos != null
            ? `Código incorrecto. ${intentos} intento${intentos !== 1 ? 's' : ''} restante${intentos !== 1 ? 's' : ''}`
            : res.message || 'Código incorrecto',
        })
        setOtp(['', '', '', '', '', ''])
        return
      }
      setStep(3)
      return
    }

    if (step === 3) {
      if (!validateP3()) return
      setIsLoading(true)
      const res = await actualizarDatosPersonales({
        nombre_completo:  formP3.nombre_completo,
        tipo_documento:   formP3.tipo_documento,
        numero_documento: formP3.numero_documento,
        telefono:         formP3.telefono,
      }, token)
      setIsLoading(false)
      if (res.status === 409) {
        setErrors({ numero_documento: 'Este documento ya está registrado en otra cuenta' })
        return
      }
      if (!res.ok) {
        toast.error(res.message || 'Error al guardar tus datos')
        return
      }
      setStep(4)
      return
    }

    if (step === 4) {
      if (!validateP4()) return
      setIsLoading(true)
      const res = await actualizarUbicacion({
        pais:         formP4.pais,
        departamento: formP4.departamento,
        provincia : formP4.provincia,
        ciudad:       formP4.ciudad,
        ...(formP4.codigo_postal ? { codigo_postal: formP4.codigo_postal } : {}),
      }, token)
      setIsLoading(false)
      if (!res.ok) {
        toast.error(res.message || 'Error al guardar la ubicación')
        return
      }
      await setRegistrationSession({
        access_token:   token,
        email:          formP1.email,
        nombre_completo: formP3.nombre_completo,
      })
      router.push('/dashboard')
    }
  }

  const handleBack = () => {
    setErrors({})
    if (step > 1) setStep(s => s - 1)
  }

  if (isLoading) return <PageLoader />

  const ctaLabel = step === 1 ? 'Continuar' : step === 4 ? 'Terminar registro' : step === 2 ? 'Verificar' : 'Continuar'

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: '#EEF2F7' }}>
      <div
        className="bg-white w-full max-w-[720px] rounded-3xl shadow-xl overflow-hidden"
        style={{ border: '1px solid rgba(31,47,87,0.08)' }}
      >
        {/* Stepper */}
        <SignupStepper currentStep={step} />

        {/* Step content */}
        {step === 1 && (
          <StepCuenta formData={formP1} onChange={handleP1Change} errors={errors} />
        )}
        {step === 2 && (
          <StepVerificarEmail
            email={email}
            otp={otp}
            onChange={setOtp}
            cooldown={cooldown}
            onReenviar={handleReenviar}
            errors={errors}
          />
        )}
        {step === 3 && (
          <StepDatosPersonales formData={formP3} onChange={handleP3Change} errors={errors} />
        )}
        {step === 4 && (
          <StepUbicacion formData={formP4} onChange={handleP4Change} errors={errors} />
        )}

        {/* Footer */}
        <div
          className="flex items-center px-8 py-5"
          style={{
            borderTop:   '1px solid rgba(31,47,87,0.07)',
            justifyContent: step === 1 ? 'flex-end' : 'space-between',
          }}
        >
          {step > 1 && (
            <button
              onClick={handleBack}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-colors hover:bg-gray-50"
              style={{ color: '#1F2F57' }}
            >
              <ArrowLeft size={16} /> Atrás
            </button>
          )}
          <button
            onClick={handleContinue}
            className="flex items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm text-white transition-all active:scale-95"
            style={{ background: '#1F2F57' }}
          >
            {ctaLabel} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
