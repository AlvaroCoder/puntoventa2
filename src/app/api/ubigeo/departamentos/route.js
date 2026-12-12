import { NextResponse } from 'next/server'

const BASE = process.env.BASE_URL ?? 'http://localhost:3030'

export async function GET() {
  try {
    const res  = await fetch(`${BASE}/api/ubigeo/departamentos`, { cache: 'force-cache' })
    const json = await res.json()
    return NextResponse.json(json, { status: res.status })
  } catch {
    return NextResponse.json({ error: true, message: 'Error al obtener departamentos' }, { status: 500 })
  }
}
