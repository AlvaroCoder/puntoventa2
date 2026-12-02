import { getMiEquipo } from '@/Connections/trabajadores';
import { getSession } from '@/lib/authentication';
import { NextResponse } from 'next/server';

export async function GET(request) {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: true, message: 'No autorizado' }, { status: 401 });
        }
        const { searchParams } = new URL(request.url);
        const soloActivos = searchParams.get('activo') !== 'false';
        const data = await getMiEquipo(soloActivos);
        console.log("Data : ", data)
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: true, message: error.message }, { status: 500 });
    }
}
