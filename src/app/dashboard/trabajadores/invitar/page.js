'use client'
import React, { useState, useEffect, useCallback } from 'react'
import { toast } from 'react-toastify'
import { QrCode, AlertCircle, RefreshCw, Loader2 } from 'lucide-react'
import { Title } from '@/shared/components/Title'
import Text from '@/shared/components/Text'
import Field from '@/shared/components/Field'
import SkeletonCard from '@/shared/components/SkeletonCard'
import AppButton from '@/shared/components/AppButton'
import CustomSelect from '@/shared/components/Selectables/CustomSelect'
import QRDisplay from '@/components/Trabajadores/QRDisplay'
import CodigoRow from '@/components/Trabajadores/CodigoRow'
import useTienda from '@/modules/inventary/hooks/useTienda'
import { getAllRoles } from '@/Connections/roles'
import { trabajadorService } from '@/modules/trabajador/service/trabajador.service'

const VIGENCIA_OPTIONS = [
  { id: 1,   nombre: '1 hora' },
  { id: 4,   nombre: '4 horas' },
  { id: 8,   nombre: '8 horas' },
  { id: 24,  nombre: '1 día (24 h)' },
  { id: 72,  nombre: '3 días' },
  { id: 168, nombre: '1 semana' },
]

export default function PageInvitar() {
  const { tiendas } = useTienda()
  const [roles,          setRoles]          = useState([])
  const [form,           setForm]           = useState({ rol_id: '', tienda_id: '', vigencia_horas: 24 })
  const [generating,     setGenerating]     = useState(false)
  const [codigoGenerado, setCodigoGenerado] = useState(null)
  const [codigosActivos, setCodigosActivos] = useState([])
  const [loadingLista,   setLoadingLista]   = useState(true)

  useEffect(() => {
    getAllRoles()
      .then(res => setRoles(Array.isArray(res.data?.data) ? res.data.data : Array.isArray(res.data) ? res.data : []))
      .catch(() => setRoles([]))
  }, [])

  const cargarCodigos = useCallback(async () => {
    setLoadingLista(true)
    try {
      const lista = await trabajadorService.getCodigosVigentes()
      setCodigosActivos(lista)
    } catch {
      setCodigosActivos([])
    } finally {
      setLoadingLista(false)
    }
  }, [])

  useEffect(() => { cargarCodigos() }, [cargarCodigos])

  const handleGenerar = async () => {
    if (!form.rol_id)    return toast.warning('Selecciona un rol')
    if (!form.tienda_id) return toast.warning('Selecciona una tienda')
    setGenerating(true)
    try {
      const res = await trabajadorService.crearCodigoInvitacion({
        rol_id:         Number(form.rol_id),
        tienda_id:      Number(form.tienda_id),
        vigencia_horas: Number(form.vigencia_horas),
      })
      if (res.ok && res.data) {
        setCodigoGenerado(res.data)
        toast.success('Código QR generado')
        cargarCodigos()
      } else {
        toast.error(res.message || 'Error al generar el código')
      }
    } catch {
      toast.error('Error inesperado')
    } finally {
      setGenerating(false)
    }
  }

  const handleDesactivar = async (id) => {
    const res = await trabajadorService.desactivarCodigo(id)
    if (res.ok) {
      toast.success('Código desactivado')
      cargarCodigos()
      if (codigoGenerado?.id === id) setCodigoGenerado(null)
    } else {
      toast.error('No se pudo desactivar')
    }
  }

  const copiar = (texto, label = 'Copiado') => {
    navigator.clipboard.writeText(texto).then(() => toast.success(label))
  }

  return (
    <div className="p-6 flex flex-col gap-5 min-h-screen" style={{ background: '#E1E7F0' }}>

      <div>
        <Title>Invitar empleados</Title>
        <Text>Genera un código QR o enlace para que tu equipo se una a la tienda.</Text>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Configurar invitación */}
        <div className="bg-white rounded-2xl flex flex-col" style={{ border: '0.5px solid rgba(31,47,87,0.1)' }}>
          <div className="px-6 pt-5 pb-4" style={{ borderBottom: '0.5px solid rgba(31,47,87,0.07)' }}>
            <p className="text-base font-bold" style={{ color: '#1F2F57' }}>Configurar invitación</p>
            <Text>Define el rol y la tienda del nuevo empleado</Text>
          </div>

          <div className="flex flex-col gap-5 px-6 py-5">
            <Field label="Tienda" required>
              <CustomSelect
                value={form.tienda_id}
                onChange={v => setForm(p => ({ ...p, tienda_id: v }))}
                options={tiendas}
                labelKey="nombre"
                valueKey="id"
                placeholder="Selecciona una tienda"
              />
            </Field>

            <Field label="Rol a asignar" required>
              <CustomSelect
                value={form.rol_id}
                onChange={v => setForm(p => ({ ...p, rol_id: v }))}
                options={roles}
                labelKey="nombre"
                valueKey="id"
                placeholder="Selecciona un rol"
              />
            </Field>

            <Field label="Vigencia del código">
              <CustomSelect
                value={form.vigencia_horas}
                onChange={v => setForm(p => ({ ...p, vigencia_horas: v }))}
                options={VIGENCIA_OPTIONS}
                labelKey="nombre"
                valueKey="id"
                placeholder="24 horas"
              />
            </Field>

            <div
              className="flex items-start gap-3 px-4 py-3 rounded-xl text-xs"
              style={{ background: 'rgba(31,47,87,0.04)', border: '1px solid rgba(31,47,87,0.1)' }}
            >
              <AlertCircle size={14} className="shrink-0 mt-0.5" style={{ color: 'rgba(31,47,87,0.5)' }} />
              <p style={{ color: 'rgba(31,47,87,0.5)' }}>
                El empleado escaneará el QR o ingresará el código al crear su cuenta.
                Podrás ver y aprobar la solicitud desde la lista de trabajadores.
              </p>
            </div>

            <AppButton
              variant="secondary"
              className="w-full justify-center py-3"
              onClick={handleGenerar}
              disabled={generating || !form.rol_id || !form.tienda_id}
            >
              {generating ? <Loader2 size={16} className="animate-spin" /> : <QrCode size={16} />}
              {generating ? 'Generando...' : 'Generar código QR'}
            </AppButton>
          </div>
        </div>

        {/* QR Display */}
        <div className="bg-white rounded-2xl flex flex-col" style={{ border: '0.5px solid rgba(31,47,87,0.1)' }}>
          <div className="px-6 pt-5 pb-4" style={{ borderBottom: '0.5px solid rgba(31,47,87,0.07)' }}>
            <p className="text-base font-bold" style={{ color: '#1F2F57' }}>Código de invitación</p>
            <Text>Comparte el QR o el código con el nuevo empleado</Text>
          </div>
          <div className="flex-1 px-6 pb-6">
            <QRDisplay
              codigo={codigoGenerado}
              onCopyCodigo={(c) => copiar(c, '¡Código copiado!')}
              onCopyLink={(l) => copiar(l, '¡Enlace copiado!')}
            />
          </div>
        </div>

      </div>

      {/* Lista de códigos vigentes */}
      <div className="bg-white rounded-2xl" style={{ border: '0.5px solid rgba(31,47,87,0.1)' }}>
        <div
          className="flex items-center justify-between px-6 pt-5 pb-4"
          style={{ borderBottom: '0.5px solid rgba(31,47,87,0.07)' }}
        >
          <div>
            <p className="text-base font-bold" style={{ color: '#1F2F57' }}>Códigos activos</p>
            <Text>
              {codigosActivos.length} código{codigosActivos.length !== 1 ? 's' : ''} vigente{codigosActivos.length !== 1 ? 's' : ''}
            </Text>
          </div>
          <button
            onClick={cargarCodigos}
            className="p-2 rounded-lg transition-all hover:bg-gray-50"
            title="Actualizar lista"
          >
            <RefreshCw size={15} style={{ color: 'rgba(31,47,87,0.5)' }} />
          </button>
        </div>

        <div className="p-4 flex flex-col gap-3">
          {loadingLista ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : codigosActivos.length === 0 ? (
            <div className="flex items-center justify-center py-10">
              <Text>No hay códigos vigentes. Genera uno arriba.</Text>
            </div>
          ) : (
            codigosActivos.map(item => (
              <CodigoRow key={item.id} item={item} onDesactivar={handleDesactivar} />
            ))
          )}
        </div>
      </div>

    </div>
  )
}
