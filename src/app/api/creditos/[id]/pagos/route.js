import { NextResponse } from 'next/server'
import { getSession } from '@/lib/authentication'
import { fetchServer } from '@/lib/fetchServer'

export async function POST(request, { params }) {
    try {
        const session = await getSession()
        if (!session) return NextResponse.json({ error: true, message: 'No autorizado' }, { status: 401 })

        const { id } = await params
        const body = await request.json()
        const result = await fetchServer(`/api/creditos/${id}/pagos`, {
            method: 'POST',
            body,
        }, 'spring')
        return NextResponse.json(result?.data ?? result)
    } catch (err) {
        return NextResponse.json({ error: true, message: err.message }, { status: 500 })
    }
}
