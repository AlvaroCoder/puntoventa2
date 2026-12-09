import { NextResponse } from 'next/server'
import { getSession } from '@/lib/authentication'
import { fetchServer } from '@/lib/fetchServer'

// GET /api/v1/sistemas-talla → auto-crea 6 sistemas por defecto si la empresa no tiene
export async function GET() {
    try {
        const session = await getSession()
        if (!session) return NextResponse.json({ error: true, message: 'No autorizado' }, { status: 401 })

        const result = await fetchServer('/api/v1/sistemas-talla', { method: 'GET' }, 'spring')
        const data = result?.data ?? result
        return NextResponse.json(Array.isArray(data) ? data : [])
    } catch (err) {
        return NextResponse.json([], { status: 200 })
    }
}
