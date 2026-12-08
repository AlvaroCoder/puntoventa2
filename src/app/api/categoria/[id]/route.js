import { deleteCategoriasProducto, updateCategoriasProducto } from "@/Connections/productos";
import { getSession } from "@/lib/authentication";
import { NextResponse } from "next/server";

export async function DELETE(request, { params }) {
    try {
        const session = await getSession();
        if (!session) return NextResponse.json({ error: true, message: "No autorizado" }, { status: 401 });

        const { id } = await params;
        const result = await deleteCategoriasProducto(id);

        if (!result.ok) {
            return NextResponse.json(
                { error: true, message: result.message || "No se pudo eliminar la categoría" },
                { status: result.status }
            );
        }
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: true, message: error.message }, { status: 500 });
    }
}

export async function PUT(request, { params }) {
    try {
        const session = await getSession();
        if (!session) return NextResponse.json({ error: true, message: "No autorizado" }, { status: 401 });

        const { id } = await params;
        const body = await request.json();
        const result = await updateCategoriasProducto(id, body);

        if (!result.ok) {
            return NextResponse.json(
                { error: true, message: result.message || "No se pudo actualizar la categoría" },
                { status: result.status }
            );
        }
        return NextResponse.json(result.data ?? result);
    } catch (error) {
        return NextResponse.json({ error: true, message: error.message }, { status: 500 });
    }
}
