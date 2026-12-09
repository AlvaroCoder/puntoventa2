import { NextResponse } from 'next/server'
import { getSession } from '@/lib/authentication'
import { fetchServer } from '@/lib/fetchServer'

export async function GET(request) {
    try {
        const session = await getSession()
        if (!session) return NextResponse.json({ error: true, message: 'No autorizado' }, { status: 401 })

        const { searchParams } = new URL(request.url)
        const qs = searchParams.toString()
        const result = await fetchServer(`/api/creditos${qs ? '?' + qs : ''}`, { method: 'GET' }, 'spring')
        return NextResponse.json(result?.data ?? result)
    } catch (err) {
        return NextResponse.json({ error: true, message: err.message }, { status: 500 })
    }
}

export async function POST(request) {
    try {
        const session = await getSession()
        if (!session) return NextResponse.json({ error: true, message: 'No autorizado' }, { status: 401 })

        const body = await request.json()
        const result = await fetchServer('/api/creditos/manual', { method: 'POST', body }, 'spring')
        return NextResponse.json(result?.data ?? result)
    } catch (err) {
        return NextResponse.json({ error: true, message: err.message }, { status: 500 })
    }
}
