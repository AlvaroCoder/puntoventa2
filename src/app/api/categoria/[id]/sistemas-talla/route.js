import { getSistemasTallaByCategoria } from "@/Connections/productos";
import { getSession } from "@/lib/authentication";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: true, message: "No autorizado" }, { status: 401 });
        }
        const { id } = await params;
        const result = await getSistemasTallaByCategoria(id);
        const data = result.data ?? result;
        return NextResponse.json(Array.isArray(data) ? data : []);
    } catch (error) {
        return NextResponse.json([], { status: 200 });
    }
}
