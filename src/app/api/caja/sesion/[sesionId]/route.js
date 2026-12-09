import { NextResponse } from 'next/server'
import { fetchServer } from '@/lib/fetchServer'

export async function GET(_req, { params }) {
    const { sesionId } = await params
    const result = await fetchServer(`/api/cajas/sesiones/${sesionId}`, { method: 'GET' }, 'spring')
    return NextResponse.json(result?.data ?? result)
}
