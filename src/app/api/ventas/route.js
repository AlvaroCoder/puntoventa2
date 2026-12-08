import { NextResponse } from "next/server";
import { getSession } from "@/lib/authentication";
import { createVenta, getVentas, getVentasReporte } from "@/Connections/ventas";

export async function GET(request) {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: true, message: "No autorizado" }, { status: 401 });
        }
        const { searchParams } = new URL(request.url);
        const hasFilters = searchParams.get('fechaInicio') || searchParams.get('fechaFin') || searchParams.get('tiendaId');
        if (hasFilters) {
            const response = await getVentasReporte({
                fechaInicio: searchParams.get('fechaInicio'),
                fechaFin:    searchParams.get('fechaFin'),
                tiendaId:    searchParams.get('tiendaId'),
                page:        searchParams.get('page') ?? 0,
                size:        searchParams.get('size') ?? 20,
            });
            return NextResponse.json(response?.data ?? response);
        }
        const response = await getVentas();
        return NextResponse.json(response?.data);
    } catch (error) {
        return NextResponse.json({ error: true, message: "Error al obtener las ventas" }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: true, message: "No autorizado" }, { status: 401 });
        }
        const body = await request.json();
        const response = await createVenta(body);
        return NextResponse.json(response?.data ?? response);
    } catch (error) {
        return NextResponse.json(
            { error: true, message: error.message },
            { status: 500 }
        );
    }
}
