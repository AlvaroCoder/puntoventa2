'use client'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { Globe, Mail } from 'lucide-react'
import Field from '@/shared/components/Field'
import CustomSelect from '@/shared/components/Selectables/CustomSelect'

const URL_LOGO_FULL = 'https://res.cloudinary.com/dabyqnijl/image/upload/v1788581897/01_bl0vpw.png'

export default function StepUbicacion({ formData, onChange, errors }) {
  const [departamentos, setDepartamentos] = useState([])
  const [provincias, setProvincias]    = useState([])
  const [distritos, setDistritos]     = useState([])

  const [depCode,  setDepCode]  = useState('')
  const [provCode, setProvCode] = useState('')
  const [loadingDep,  setLoadingDep]  = useState(true)
  const [loadingProv, setLoadingProv] = useState(false)
  const [loadingDist, setLoadingDist] = useState(false)

  useEffect(() => {
    fetch('/api/ubigeo/departamentos')
      .then(r => r.json())
      .then(json => setDepartamentos(json.data ?? []))
      .catch(() => setDepartamentos([]))
      .finally(() => setLoadingDep(false))
  }, [])

  const handleDepartamento = (ubigeo) => {
    const dep = departamentos.find(d => d.ubigeo === ubigeo)
    setDepCode(ubigeo)
    setProvCode('')
    setProvincias([])
    setDistritos([])
    onChange({ target: { name: 'departamento', value: dep?.nombre ?? '' } })
    onChange({ target: { name: 'ciudad',       value: '' } })

    if (!ubigeo) return
    setLoadingProv(true)
    fetch(`/api/ubigeo/departamentos/${ubigeo}/provincias`)
      .then(r => r.json())
      .then(json => setProvincias(json.data?.provincias ?? []))
      .catch(() => setProvincias([]))
      .finally(() => setLoadingProv(false))
  }

  const handleProvincia = (ubigeo) => {
    setProvCode(ubigeo)
    setDistritos([])
    onChange({ target: { name: 'ciudad', value: '' } })

    if (!ubigeo) return
    setLoadingDist(true)
    fetch(`/api/ubigeo/provincias/${ubigeo}/distritos`)
      .then(r => r.json())
      .then(json => setDistritos(json.data?.distritos ?? []))
      .catch(() => setDistritos([]))
      .finally(() => setLoadingDist(false))
  }

  const handleDistrito = (ubigeo) => {
    const dist = distritos.find(d => d.ubigeo === ubigeo)
    onChange({ target: { name: 'ciudad', value: dist?.nombre ?? '' } })
  }

  const selectedDistUbigeo = distritos.find(d => d.nombre === formData.ciudad)?.ubigeo ?? ''

  return (
    <div className="flex flex-col gap-5 px-8 pt-5 pb-6">
      <Image src={URL_LOGO_FULL} width={180} height={52} alt="PuntoVenta360" />

      <div>
        <h2 className="text-3xl font-extrabold" style={{ color: '#1F2F57' }}>¿Dónde estás?</h2>
        <p className="text-sm mt-1" style={{ color: 'rgba(31,47,87,0.55)' }}>
          Para mostrarte la moneda, los impuestos y los formatos correctos.
        </p>
      </div>

      <Field label="País" required>
        <div
          className="flex items-center gap-3 px-4 rounded-xl h-11"
          style={{ border: '1px solid rgba(31,47,87,0.18)', background: '#fff' }}
        >
          <Globe size={15} style={{ color: 'rgba(31,47,87,0.4)', flexShrink: 0 }} />
          <span className="text-sm flex-1" style={{ color: '#1F2F57' }}>Perú</span>
        </div>
      </Field>

      <div className="flex-1 flex flex-col gap-4">
        <Field label="Departamento" required error={errors?.departamento}>
          <CustomSelect
            value={depCode}
            onChange={handleDepartamento}
            options={loadingDep ? [] : departamentos}
            valueKey="ubigeo"
            labelKey="nombre"
            placeholder={loadingDep ? 'Cargando…' : 'Seleccionar'}
            disabled={loadingDep}
          />
        </Field>

        <Field label="Provincia" required error={errors?.ciudad}>
          <CustomSelect
            value={provCode}
            onChange={handleProvincia}
            options={loadingProv ? [] : provincias}
            valueKey="ubigeo"
            labelKey="nombre"
            placeholder={loadingProv ? 'Cargando…' : !depCode ? 'Elige depto.' : 'Seleccionar'}
            disabled={!depCode || loadingProv}
          />
        </Field>

        <Field label="Distrito">
          <CustomSelect
            value={selectedDistUbigeo}
            onChange={handleDistrito}
            options={loadingDist ? [] : distritos}
            valueKey="ubigeo"
            labelKey="nombre"
            placeholder={loadingDist ? 'Cargando…' : !provCode ? 'Elige prov.' : 'Seleccionar'}
            disabled={!provCode || loadingDist}
          />
        </Field>
      </div>

      <Field label="Código postal" optional>
        <div
          className="flex items-center gap-3 px-4 rounded-xl h-11 max-w-[220px]"
          style={{ border: '1px solid rgba(31,47,87,0.18)', background: '#fff' }}
        >
          <Mail size={15} style={{ color: 'rgba(31,47,87,0.4)' }} />
          <input
            name="codigo_postal"
            type="text"
            value={formData.codigo_postal}
            onChange={onChange}
            placeholder="Ej. 20201"
            maxLength={6}
            className="flex-1 outline-none text-sm bg-transparent"
            style={{ color: '#1F2F57' }}
          />
        </div>
      </Field>
    </div>
  )
}
