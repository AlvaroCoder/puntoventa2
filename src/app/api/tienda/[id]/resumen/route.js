import { getTiendaResumen } from '@/Connections/tiendas'
import { getSession } from '@/lib/authentication'
import { NextResponse } from 'next/server'

export async function GET(request, { params }) {
    try {
        const session = await getSession()
        if (!session) {
            return NextResponse.json({ error: true, message: 'No autorizado' }, { status: 401 })
        }
        const { id } = await params
        const response = await getTiendaResumen(id)
        return NextResponse.json(response?.data ?? response)
    } catch (error) {
        return NextResponse.json({ error: true, message: error.message }, { status: 500 })
    }
}
