import { NextResponse } from 'next/server'
import { getSession } from '@/lib/authentication'
import { fetchServer } from '@/lib/fetchServer'

// GET /api/producto/verificar-codigo?codigo=ARR-001
// Devuelve { existe: true|false }
export async function GET(request) {
    try {
        const session = await getSession()
        if (!session) return NextResponse.json({ error: true, message: 'No autorizado' }, { status: 401 })

        const codigo = request.nextUrl.searchParams.get('codigo')
        if (!codigo) return NextResponse.json({ existe: false })

        const empresaId = session.empresa_id
        const result = await fetchServer(
            `/api/productos/verificar-codigo/${encodeURIComponent(codigo)}?empresaId=${empresaId}`,
            { method: 'GET' },
            'spring'
        )
        // Spring devuelve true/false directamente
        const existe = result?.data ?? result
        return NextResponse.json({ existe: existe === true || existe === 'true' })
    } catch {
        return NextResponse.json({ existe: false })
    }
}
