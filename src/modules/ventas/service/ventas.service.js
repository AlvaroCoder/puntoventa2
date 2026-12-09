export const ventasService = {
    async getCajas(params = {}) {
        const qs = new URLSearchParams(params).toString()
        const response = await fetch(`/api/caja${qs ? '?' + qs : ''}`, { method: 'GET' })
        if (!response.ok) throw new Error('Error al obtener cajas')
        return response.json()
    },
    async getSesionesActivas(tiendaId) {
        const qs = tiendaId ? `?tiendaId=${tiendaId}` : ''
        const response = await fetch(`/api/caja/sesiones-activas${qs}`, { method: 'GET' })
        if (!response.ok) return []
        const raw = await response.json()
        return Array.isArray(raw) ? raw : (raw?.data ?? raw?.content ?? [])
    },
    async getMovimientosByCaja(cajaId) {
        const response = await fetch('/api/caja/movimientos?cajaId=' + cajaId, {
           method : 'GET'
        });
        if (!response.ok) throw new Error("Error al obtener movimientos");
        return response.json();
    },
    async getVentas() {
        const response = await fetch('/api/venta', { method: 'GET' });
        if (!response.ok) throw new Error("Error al obtener ventas");
        const raw = await response.json();
        return raw?.data?.content || [];
    },
    async createVenta(body) {
        const response = await fetch('/api/ventas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });
        const raw = await response.json();
        return { ok: response.ok, error: !response.ok, data: raw?.data ?? raw, message: raw?.message ?? '' };
    },
    async getReporte({ fechaInicio, fechaFin, tiendaId, page = 0, size = 20 } = {}) {
        const p = new URLSearchParams({ page, size })
        if (fechaInicio) p.set('fechaInicio', fechaInicio)
        if (fechaFin) p.set('fechaFin', fechaFin)
        if (tiendaId) p.set('tiendaId', tiendaId)
        const response = await fetch(`/api/ventas?${p.toString()}`)
        if (!response.ok) throw new Error('Error al obtener ventas')
        return response.json()
    },
    async getSesionDetalle(sesionId) {
        if (!sesionId) return null
        const response = await fetch(`/api/caja/sesion/${sesionId}`, { method: 'GET' })
        if (!response.ok) return null
        const data = await response.json().catch(() => null)
        return data?.data ?? data
    },
    async getResumenVentas({ fechaInicio, fechaFin, tiendaId } = {}) {
        const p = new URLSearchParams()
        if (tiendaId) p.set('tiendaId', tiendaId)
        if (fechaInicio) p.set('fechaInicio', fechaInicio)
        if (fechaFin) p.set('fechaFin', fechaFin)
        const qs = p.toString()
        const response = await fetch(`/api/analytics/resumen${qs ? '?' + qs : ''}`)
        if (!response.ok) return null
        return response.json()
    },
}