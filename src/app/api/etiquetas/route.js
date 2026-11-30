import { NextResponse } from 'next/server'
import { getSession } from '@/lib/authentication'
import { generarEtiquetas } from '@/Connections/etiquetas'

export async function POST(request) {
    try {
        const session = await getSession()
        if (!session) return NextResponse.json({ error: true, message: 'No autorizado' }, { status: 401 })

        const ids = await request.json()
        const data = await generarEtiquetas(ids)
        return NextResponse.json(data)
    } catch (err) {
        return NextResponse.json({ error: true, message: err.message }, { status: 500 })
    }
}
