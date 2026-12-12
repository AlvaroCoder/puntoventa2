import { NextResponse } from 'next/server'

const BASE = process.env.BASE_URL ?? 'http://localhost:3030'

export async function GET(_req, { params }) {
  const { ubigeo } = await params
  try {
    const res  = await fetch(`${BASE}/api/ubigeo/departamentos/${ubigeo}/provincias`)
    const json = await res.json()
    return NextResponse.json(json, { status: res.status })
  } catch {
    return NextResponse.json({ error: true, message: 'Error al obtener provincias' }, { status: 500 })
  }
}
