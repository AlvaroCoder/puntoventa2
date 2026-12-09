import { NextResponse } from 'next/server'
import { getSession } from '@/lib/authentication'
import { fetchServer } from '@/lib/fetchServer'

// GET /api/cajas/{cajaId}/sesiones/activa
// 200 → sesión abierta, 404 → caja cerrada
export async function GET(_request, { params }) {
    try {
        const session = await getSession()
        if (!session) return NextResponse.json({ error: true, message: 'No autorizado' }, { status: 401 })

        const { cajaId } = await params
        const result = await fetchServer(`/api/cajas/${cajaId}/sesiones/activa`, { method: 'GET' }, 'spring')
        return NextResponse.json(result?.data ?? result)
    } catch (err) {
        return NextResponse.json({ error: true, message: err.message }, { status: 500 })
    }
}
