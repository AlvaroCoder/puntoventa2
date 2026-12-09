'use client'
import React, { useState, useEffect, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Printer, Lock, AlertTriangle, CheckCircle } from 'lucide-react'
import { cerrarCaja } from '@/Connections/caja'
import { ventasService } from '@/modules/ventas/service/ventas.service'
import { useAuth } from '@/Context/AuthContext'
import { toast } from 'react-toastify'

const fmt = v =>
  new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(v ?? 0)

function StatCard({ label, value, valueColor }) {
  return (
    <div className="bg-white rounded-2xl px-6 py-5 flex flex-col gap-2" style={{ border: '0.5px solid rgba(31,47,87,0.1)' }}>
      <span className="text-sm" style={{ color: 'rgba(31,47,87,0.5)' }}>{label}</span>
      <p className="text-3xl font-bold" style={{ color: valueColor ?? '#1F2F57' }}>{value}</p>
    </div>
  )
}

export default function PageCerrarCaja() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user } = useAuth()
  const cajaId = Number(searchParams.get('cajaId'))
  const sesionIdParam = Number(searchParams.get('sesionId'))

  const [sesion, setSesion] = useState(null)
  const [cerrando, setCerrando] = useState(false)
  const [montoCierre, setMontoCierre] = useState('')
  const [observaciones, setObservaciones] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const data = await ventasService.getSesionDetalle(sesionIdParam);
        console.log('Sesion detalle:', data)
        if (data) setSesion(data)
      } catch {
        toast.error('Error al cargar la sesión')
      }
    }
    if (sesionIdParam) load()
  }, [sesionIdParam])

  // Campos reales del endpoint GET /api/cajas/sesiones/{sesionId}
  const dp = sesion?.desglosePago ?? {}
  const montoApertura    = Number(sesion?.montoApertura ?? 0)
  const totalVentas      = Number(sesion?.totalVentasDia ?? 0)
  const ventasEfectivo   = Number(dp.efectivo?.monto ?? sesion?.totalVentasEfectivo ?? 0)
  const ventasYape       = Number(dp.digital?.monto  ?? sesion?.totalVentasDigital  ?? 0)
  const ventasTarjeta    = Number(dp.tarjeta?.monto  ?? sesion?.totalVentasTarjeta  ?? 0)
  const ventasMixto      = Number(dp.mixto?.monto    ?? 0)
  const ventasCredito    = Number(dp.credito?.monto  ?? 0)

  const txEfectivo = dp.efectivo?.transacciones ?? null
  const txYape     = dp.digital?.transacciones  ?? null
  const txTarjeta  = dp.tarjeta?.transacciones  ?? null
  const txMixto    = dp.mixto?.transacciones    ?? null
  const txCredito  = dp.credito?.transacciones  ?? null

  // Total de transacciones: suma del desglose si existe, si no viene en la sesión
  const numTransacciones = sesion
    ? Object.values(dp).reduce((s, m) => s + (m?.transacciones ?? 0), 0) || Number(sesion?.totalTransacciones ?? 0)
    : 0

  const metodos = [
    { label: 'Efectivo',    monto: ventasEfectivo, tx: txEfectivo },
    { label: 'Yape / Plin', monto: ventasYape,     tx: txYape     },
    { label: 'Tarjeta',     monto: ventasTarjeta,  tx: txTarjeta  },
    ...(ventasMixto  > 0 || txMixto  ? [{ label: 'Mixto',   monto: ventasMixto,   tx: txMixto   }] : []),
    ...(ventasCredito > 0 || txCredito ? [{ label: 'Crédito', monto: ventasCredito, tx: txCredito }] : []),
  ]

  const totalGeneral = ventasEfectivo + ventasYape + ventasTarjeta + ventasMixto + ventasCredito

  const efectivoEsperado = montoApertura + ventasEfectivo
  const montoCierreNum   = parseFloat(montoCierre) || 0
  const diferencia       = montoCierre !== '' ? montoCierreNum - efectivoEsperado : null
  const hayDiferencia    = diferencia !== null && diferencia !== 0

  const sesionId = sesionIdParam || sesion?.id

  const fechaAperturaStr = useMemo(() => {
    if (!sesion?.fechaApertura) return '-'
    if (Array.isArray(sesion.fechaApertura)) {
      const [y, m, d, h = 0, min = 0] = sesion.fechaApertura
      return new Date(y, m - 1, d, h, min).toLocaleTimeString('es-PE', {
        hour: '2-digit', minute: '2-digit', hour12: false,
      })
    }
    return '-'
  }, [sesion?.fechaApertura])

  const cajaNombre   = sesion?.cajaNombre ?? (cajaId ? `Caja #${cajaId}` : '—')
  const cajeroNombre = sesion?.cajeroNombre ?? sesion?.trabajadorNombre ?? '-'

  const handleCerrar = async () => {
    if (!montoCierre) {
      toast.warning('Ingresa el monto de efectivo en caja')
      return
    }
    setCerrando(true)
    try {
      await cerrarCaja(sesionId, {
        trabajadorId:   user?.trabajador_id,
        montoCierreReal: montoCierreNum,
        observaciones:  observaciones || null,
      })
      toast.success('Caja cerrada correctamente')
      router.push('/dashboard/ventas')
    } catch {
      toast.error('Error al cerrar la caja')
    } finally {
      setCerrando(false)
    }
  }

  /* ══════════════════════════════════════════════════════════════════════════ */
  return (
    <div
      className="h-screen flex flex-col overflow-hidden"
      style={{ background: "#E1E7F0" }}
    >
      <div className="flex-1 overflow-y-auto px-6 pt-6 flex flex-col gap-5 max-w-6xl w-full mx-auto">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-extrabold" style={{ color: "#1F2F57" }}>
            Cierre de caja
          </h1>
          <p className="text-sm mt-1" style={{ color: "rgba(31,47,87,0.5)" }}>
            {cajaNombre} · abierta hoy {fechaAperturaStr} por {cajeroNombre} ·
            cuenta el efectivo y confirma.
          </p>
        </div>

        {/* Metric cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            label="Ventas del turno"
            value={fmt(totalVentas)}
            valueColor="#198E7B"
          />
          <StatCard label="Transacciones" value={numTransacciones} />
          <StatCard label="Efectivo de apertura" value={fmt(montoApertura)} />
        </div>

        {/* Two-column body */}
        <div className="flex flex-col md:flex-row gap-5 items-start">
          {/* ── Left: Ventas por método ── */}
          <div
            className="flex-1  bg-white rounded-2xl overflow-hidden"
            style={{ border: "0.5px solid rgba(31,47,87,0.1)" }}
          >
            <div className="px-6 py-4">
              <h2 className="text-base font-bold" style={{ color: "#1F2F57" }}>
                Ventas por método de pago
              </h2>
            </div>

            {/* Table header */}
            <div
              className="grid px-6 py-2.5"
              style={{
                gridTemplateColumns: "1fr auto auto",
                borderTop: "0.5px solid rgba(31,47,87,0.08)",
                borderBottom: "0.5px solid rgba(31,47,87,0.08)",
                background: "rgba(31,47,87,0.02)",
              }}
            >
              <span
                className="text-xs font-semibold"
                style={{ color: "rgba(31,47,87,0.45)" }}
              >
                Método
              </span>
              <span
                className="text-xs font-semibold w-28 text-center"
                style={{ color: "rgba(31,47,87,0.45)" }}
              >
                Transacciones
              </span>
              <span
                className="text-xs font-semibold w-28 text-right"
                style={{ color: "rgba(31,47,87,0.45)" }}
              >
                Monto
              </span>
            </div>

            {/* Table rows */}
            {metodos.map((m, i) => (
              <div
                key={m.label}
                className="grid px-6 py-3.5"
                style={{
                  gridTemplateColumns: "1fr auto auto",
                  borderBottom:
                    i < metodos.length - 1
                      ? "0.5px solid rgba(31,47,87,0.07)"
                      : "none",
                }}
              >
                <span className="text-sm" style={{ color: "#1F2F57" }}>
                  {m.label}
                </span>
                <span
                  className="text-sm w-28 text-center"
                  style={{ color: "rgba(31,47,87,0.65)" }}
                >
                  {m.tx ?? "—"}
                </span>
                <span
                  className="text-sm w-28 text-right font-medium"
                  style={{ color: "#1F2F57" }}
                >
                  {fmt(m.monto)}
                </span>
              </div>
            ))}

            {/* Total row */}
            <div
              className="grid px-6 py-4"
              style={{
                gridTemplateColumns: "1fr auto auto",
                borderTop: "0.5px solid rgba(31,47,87,0.1)",
                background: "rgba(31,47,87,0.02)",
              }}
            >
              <span className="text-sm font-bold" style={{ color: "#1F2F57" }}>
                Total
              </span>
              <span
                className="text-sm font-bold w-28 text-center"
                style={{ color: "#1F2F57" }}
              >
                {numTransacciones}
              </span>
              <span
                className="text-sm font-bold w-28 text-right"
                style={{ color: "#1F2F57" }}
              >
                {fmt(totalGeneral)}
              </span>
            </div>
          </div>

          {/* ── Right: Arqueo ── */}
          <div
            className="w-80 bg-white rounded-2xl overflow-hidden"
            style={{ border: "0.5px solid rgba(31,47,87,0.1)" }}
          >
            <div className="px-5 py-4">
              <h2 className="text-base font-bold" style={{ color: "#1F2F57" }}>
                Arqueo de efectivo
              </h2>
            </div>

            <div
              className="px-5 pb-5 flex flex-col gap-4"
              style={{ borderTop: "0.5px solid rgba(31,47,87,0.08)" }}
            >
              {/* Cálculo */}
              <div className="flex flex-col gap-2.5 pt-4">
                <div className="flex justify-between">
                  <span
                    className="text-sm"
                    style={{ color: "rgba(31,47,87,0.6)" }}
                  >
                    Apertura
                  </span>
                  <span className="text-sm" style={{ color: "#1F2F57" }}>
                    {fmt(montoApertura)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span
                    className="text-sm"
                    style={{ color: "rgba(31,47,87,0.6)" }}
                  >
                    + Ventas en efectivo
                  </span>
                  <span className="text-sm" style={{ color: "#1F2F57" }}>
                    {fmt(ventasEfectivo)}
                  </span>
                </div>
                <div
                  className="flex justify-between pt-2"
                  style={{ borderTop: "0.5px solid rgba(31,47,87,0.1)" }}
                >
                  <span
                    className="text-sm font-bold"
                    style={{ color: "#1F2F57" }}
                  >
                    Efectivo esperado
                  </span>
                  <span
                    className="text-sm font-bold"
                    style={{ color: "#1F2F57" }}
                  >
                    {fmt(efectivoEsperado)}
                  </span>
                </div>
              </div>

              {/* Label */}
              <p className="text-sm font-semibold" style={{ color: "#1F2F57" }}>
                ¿Cuánto efectivo hay en caja?
              </p>

              {/* Input */}
              <div
                className="flex items-center rounded-xl overflow-hidden"
                style={{ border: "2px solid #1F2F57" }}
              >
                <span
                  className="px-4 py-3 text-base font-bold select-none"
                  style={{
                    color: "rgba(31,47,87,0.4)",
                    borderRight: "1px solid rgba(31,47,87,0.12)",
                  }}
                >
                  S/
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={montoCierre}
                  onChange={(e) => setMontoCierre(e.target.value)}
                  placeholder="0.00"
                  className="flex-1 px-4 py-3 text-xl font-bold outline-none bg-white"
                  style={{ color: "#1F2F57" }}
                />
              </div>

              {/* Link */}
              <button
                className="text-left text-xs font-semibold -mt-2 hover:opacity-70 transition-opacity"
                style={{ color: "#3960A9" }}
              >
                Contar por billetes y monedas
              </button>

              {/* Diferencia */}
              {diferencia !== null && (
                <div
                  className="flex items-center justify-between px-4 py-3 rounded-xl"
                  style={
                    diferencia === 0
                      ? {
                          background: "rgba(25,142,123,0.08)",
                          border: "1px solid rgba(25,142,123,0.2)",
                        }
                      : diferencia > 0
                        ? {
                            background: "rgba(57,96,169,0.07)",
                            border: "1px solid rgba(57,96,169,0.2)",
                          }
                        : {
                            background: "rgba(245,166,35,0.1)",
                            border: "1px solid rgba(245,166,35,0.3)",
                          }
                  }
                >
                  <div className="flex items-center gap-2">
                    {diferencia >= 0 ? (
                      <CheckCircle
                        size={15}
                        style={{
                          color: diferencia === 0 ? "#198E7B" : "#3960A9",
                        }}
                      />
                    ) : (
                      <AlertTriangle size={15} style={{ color: "#E8A020" }} />
                    )}
                    <span
                      className="text-sm font-bold"
                      style={{
                        color:
                          diferencia > 0
                            ? "#3960A9"
                            : diferencia < 0
                              ? "#E8A020"
                              : "#198E7B",
                      }}
                    >
                      {diferencia > 0
                        ? "Sobrante"
                        : diferencia < 0
                          ? "Faltante"
                          : "Sin diferencia"}
                    </span>
                  </div>
                  <span
                    className="text-sm font-bold"
                    style={{
                      color:
                        diferencia > 0
                          ? "#3960A9"
                          : diferencia < 0
                            ? "#E8A020"
                            : "#198E7B",
                    }}
                  >
                    {diferencia === 0
                      ? "—"
                      : `${diferencia < 0 ? "– " : "+ "}${fmt(Math.abs(diferencia))}`}
                  </span>
                </div>
              )}

              {/* Observaciones */}
              <div className="flex flex-col gap-1.5">
                <label
                  className="text-xs font-medium"
                  style={{ color: "rgba(31,47,87,0.6)" }}
                >
                  Observación
                  {hayDiferencia
                    ? " (obligatoria si hay diferencia)"
                    : " (opcional)"}
                </label>
                <textarea
                  value={observaciones}
                  onChange={(e) => setObservaciones(e.target.value)}
                  placeholder="Ej. se dio vuelto de más en una venta"
                  rows={3}
                  className="w-full px-3.5 py-3 rounded-xl text-sm outline-none resize-none"
                  style={{
                    border: `1px solid ${hayDiferencia && !observaciones.trim() ? "rgba(232,160,32,0.5)" : "rgba(31,47,87,0.18)"}`,
                    color: "#1F2F57",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar fija ── */}
      <div
        className="px-6 py-4 flex items-center justify-between gap-3"
        style={{
          background: "#fff",
          borderTop: "0.5px solid rgba(31,47,87,0.1)",
          boxShadow: "0 -4px 24px rgba(31,47,87,0.06)",
        }}
      >
        <button
          onClick={() =>
            router.push(`/dashboard/ventas/caja/pos?cajaId=${cajaId}`)
          }
          className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-gray-50"
          style={{ border: "1px solid rgba(31,47,87,0.2)", color: "#1F2F57" }}
        >
          Seguir vendiendo
        </button>

        <div className="flex items-center gap-3">
          <button
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-gray-50"
            style={{ border: "1px solid rgba(31,47,87,0.2)", color: "#1F2F57" }}
          >
            <Printer size={14} />
            Imprimir reporte
          </button>
          <button
            onClick={handleCerrar}
            disabled={
              cerrando ||
              !montoCierre ||
              (hayDiferencia && !observaciones.trim())
            }
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-50"
            style={{ background: "#1F2F57" }}
          >
            <Lock size={14} />
            {cerrando ? "Cerrando..." : "Cerrar caja"}
          </button>
        </div>
      </div>
    </div>
  );
}
