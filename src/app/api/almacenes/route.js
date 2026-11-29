import { NextResponse } from "next/server";
import { getSession } from "@/lib/authentication";
import { createAlmacen, getAlmacenesByUser } from "@/Connections/almacen";

export async function GET() {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json(
              { error: true, message: "No autorizado" },
              { status: 401 },
            );
        };

        const data = await getAlmacenesByUser();
        return NextResponse.json(data);
        
    } catch (err) {
        return NextResponse.json(
          { error: true, message: err.message },
          { status: 500 },
        );
    }
}

export async function POST(request) {
    try {
      const session = await getSession();
      if (!session) {
        return NextResponse.json(
          { error: true, message: "No autorizado" },
          { status: 401 },
        );
      }

        const body = await request.json();
        const data = await createAlmacen(body);
        return NextResponse.json(data, { status: data.status ?? 200 });
    } catch (err) {
        return NextResponse.json(
            { error: true, message: err.message },
            { status: 500 }
        );
    }
}