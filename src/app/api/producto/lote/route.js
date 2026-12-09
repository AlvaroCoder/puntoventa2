import { NextResponse } from 'next/server'
import { getSession } from '@/lib/authentication'
import { fetchServer } from '@/lib/fetchServer'

// POST /api/producto/lote?accion=RETORNAR|ACTUALIZAR|ERROR
export async function POST(request) {
    try {
        const session = await getSession()
        if (!session) return NextResponse.json({ error: true, message: 'No autorizado' }, { status: 401 })

        const accion = request.nextUrl.searchParams.get('accion') ?? 'RETORNAR'
        const body   = await request.json()

        const result = await fetchServer(
            `/api/productos/validar-o-crear-lote?accion=${accion}`,
            { method: 'POST', body },
            'spring'
        )
        return NextResponse.json(result?.data ?? result)
    } catch (err) {
        return NextResponse.json({ error: true, message: err.message }, { status: 500 })
    }
}
