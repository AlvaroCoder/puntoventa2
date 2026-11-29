import { NextResponse } from "next/server";
import { getSession } from "@/lib/authentication";
import { getAlmacenById, updateAlmacen, deleteAlmacen } from "@/Connections/almacen";

async function checkAuth() {
    const session = await getSession();
    if (!session) return null;
    return session;
}

export async function GET(_req, { params }) {
    try {
        const session = await checkAuth();
        if (!session) return NextResponse.json({ error: true, message: "No autorizado" }, { status: 401 });

        const data = await getAlmacenById(params.id);
        return NextResponse.json(data);
    } catch (err) {
        return NextResponse.json({ error: true, message: err.message }, { status: 500 });
    }
}

export async function PUT(request, { params }) {
    try {
        const session = await checkAuth();
        if (!session) return NextResponse.json({ error: true, message: "No autorizado" }, { status: 401 });

        const body = await request.json();
        const data = await updateAlmacen(params.id, body);
        return NextResponse.json(data, { status: data.status ?? 200 });
    } catch (err) {
        return NextResponse.json({ error: true, message: err.message }, { status: 500 });
    }
}

export async function DELETE(_req, { params }) {
    try {
        const session = await checkAuth();
        if (!session) return NextResponse.json({ error: true, message: "No autorizado" }, { status: 401 });

        const data = await deleteAlmacen(params.id);
        return NextResponse.json(data, { status: data.status ?? 200 });
    } catch (err) {
        return NextResponse.json({ error: true, message: err.message }, { status: 500 });
    }
}
