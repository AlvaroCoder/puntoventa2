import { NextResponse } from 'next/server'
import { getSession } from '@/lib/authentication'
import { fetchServer } from '@/lib/fetchServer'

// GET /cliente/{clienteId} — cuenta corriente del cliente (Spring Boot)
export async function GET(_request, { params }) {
    try {
        const session = await getSession()
        if (!session) return NextResponse.json({ error: true, message: 'No autorizado' }, { status: 401 })

        const { clienteId } = await params
        const result = await fetchServer(
          `/api/creditos/cliente/${clienteId}`,
          { method: "GET" },
          "spring",
        );
        console.log("Result. : ", result)
        return NextResponse.json(result?.data ?? result)
    } catch (err) {
        return NextResponse.json({ error: true, message: err.message }, { status: 500 })
    }
}
