'use client'
import React, { useEffect, useMemo, useState } from 'react'
import { useAuth } from '@/Context/AuthContext'
import { ventasService } from '@/modules/ventas/service/ventas.service'
import { inventarioService } from '@/modules/inventary/service/inventario.service'
import PageVentas from '@/modules/ventas/PageVentas'

function formatearHora(valor) {
    if (!valor) return '-'
    if (Array.isArray(valor)) {
        const [y, m, d, h = 0, min = 0] = valor
        return new Date(y, m - 1, d, h, min).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', hour12: true })
    }
    const d = new Date(valor)
    if (isNaN(d)) return String(valor)
    return d.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', hour12: true })
}

function formatearCaja(caja, sesion = null) {
    const sesionAbierta = caja.sesionAbierta ?? false
    const estado        = caja.estado?.toUpperCase() ?? (sesionAbierta ? 'ABIERTA' : 'CERRADA')
    const base = {
        id: caja.id, nombre: caja.nombre, codigo: caja.codigo,
        estado, sesionAbierta,
        sesionId: sesion?.id ?? null,
    }

    if (estado === 'ABIERTA') return {
        ...base,
        cajero:        caja.cajero ?? caja.responsable ?? '-',
        hora_apertura: formatearHora(sesion?.fechaApertura ?? caja.hora_apertura),
        ventas_hoy:    Number(sesion?.totalVentasDia     ?? caja.ventas_hoy  ?? 0),
        num_ventas:    Number(sesion?.totalTransacciones ?? caja.num_ventas  ?? 0),
    }
    if (estado === 'TRASPASO') return {
        ...base,
        cajero:         caja.cajero ?? '-',
        hora_apertura:  formatearHora(caja.hora_apertura),
        monto_traspaso: Number(caja.monto_traspaso ?? 0),
    }
    return {
        ...base,
        ultimo_cierre: caja.ultimo_cierre ?? caja.fechaCierre ?? 'Sin registros',
        ultimo_cajero: caja.ultimo_cajero ?? caja.cajero ?? '-',
    }
}

export default function VentasController() {
    const { user } = useAuth()
    const [tiendas,      setTiendas]      = useState([])
    const [loading,      setLoading]      = useState(true)
    const [cajaSesiones, setCajaSesiones] = useState(null)

    useEffect(() => {
        if (!user?.empresa_id) return
        let cancelado = false

        async function fetchData() {
            setLoading(true)
            try {
                // 1. tiendas primero (necesitamos los ids para las sesiones)
                const rawTiendas  = await inventarioService.getTiendas()
                const listaTiendas = Array.isArray(rawTiendas) ? rawTiendas : (rawTiendas?.data ?? [])

                // 2. cajas + sesiones en paralelo
                const [rawCajas, ...sesionesResults] = await Promise.all([
                    ventasService.getCajas(),
                    ...listaTiendas.map(t => ventasService.getSesionesActivas(t.id)),
                ])

                const listaCajas = Array.isArray(rawCajas) ? rawCajas : (rawCajas?.data ?? rawCajas?.content ?? [])

                // 3. indexar sesiones por cajaId
                const sesionesByCajaId = new Map()
                sesionesResults.forEach(arr => arr.forEach(s => sesionesByCajaId.set(s.cajaId, s)))

                // 4. agrupar cajas por tiendaId
                const cajasPorTienda = new Map()
                listaCajas.forEach(c => {
                    const tid = c.tiendaId ?? c.tienda_id
                    if (!cajasPorTienda.has(tid)) cajasPorTienda.set(tid, [])
                    cajasPorTienda.get(tid).push(c)
                })

                // 5. construir estructura final con sesión ya enriquecida
                const data = listaTiendas.map(tienda => ({
                    id:          tienda.id,
                    nombre:      tienda.nombre,
                    codigo:      tienda.codigo,
                    ubicacion:   tienda.direccion ?? '',
                    responsable: tienda.responsable,
                    activa:      tienda.activa,
                    cajas: (cajasPorTienda.get(tienda.id) ?? []).map(c =>
                        formatearCaja(c, sesionesByCajaId.get(c.id) ?? null)
                    ),
                }))

                // 6. cajaSesiones para las alertas de cierre pendiente
                const sesionesPorTienda = listaTiendas.map((t, i) => ({
                    tienda_id: t.id,
                    cantidad:  sesionesResults[i].length,
                    sesiones:  sesionesResults[i],
                }))

                if (!cancelado) {
                    setTiendas(data)
                    setCajaSesiones({
                        total:     sesionesPorTienda.reduce((acc, s) => acc + s.cantidad, 0),
                        porTienda: sesionesPorTienda,
                    })
                }
            } catch (err) {
                console.error('Error cargando ventas:', err)
            } finally {
                if (!cancelado) setLoading(false)
            }
        }

        fetchData()
        return () => { cancelado = true }
    }, [user?.empresa_id])

    const todasCajas = useMemo(() => tiendas.flatMap(t => t.cajas), [tiendas])

    const totalVentasHoy = useMemo(
        () => todasCajas.filter(c => c.sesionAbierta).reduce((s, c) => s + (c.ventas_hoy || 0), 0),
        [todasCajas],
    )
    const totalTransacciones = useMemo(
        () => todasCajas.filter(c => c.sesionAbierta).reduce((s, c) => s + (c.num_ventas || 0), 0),
        [todasCajas],
    )
    const cajasAbiertas = useMemo(
        () => todasCajas.filter(c => c.sesionAbierta).length,
        [todasCajas],
    )

    return (
        <PageVentas
            tiendas={tiendas}
            loading={loading}
            cajaSesiones={cajaSesiones}
            metrics={{
                totalVentasHoy,
                totalTransacciones,
                cajasAbiertas,
                totalCajas:      todasCajas.length,
                efectivoEnCajas: totalVentasHoy,
            }}
        />
    )
}
