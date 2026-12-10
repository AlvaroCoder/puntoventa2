import { NextRequest, NextResponse   } from "next/server";
import { getSession } from "./lib/authentication";

// Rutas protegidas por nivel mínimo de permiso
const RUTAS_PROTEGIDAS = [
    { patron: '/dashboard/trabajadores', minNivel: 4 },
    { patron: '/dashboard/tiendas',      minNivel: 4 },
    { patron: '/dashboard/inventario',   minNivel: 3 },
    { patron: '/dashboard/caja',         minNivel: 2 },
];

const METODOS_SEGUROS = ['GET', 'HEAD', 'OPTIONS'];

// Los route handlers de /api usan la cookie de sesión: una petición mutante solo se acepta desde el propio origen (CSRF)
function esPeticionCruzada(request) {
    if (METODOS_SEGUROS.includes(request.method)) return false;
    const origin = request.headers.get('origin');
    if (!origin) return request.headers.get('sec-fetch-site') !== 'same-origin';
    try {
        return new URL(origin).host !== request.headers.get('host');
    } catch {
        return true;
    }
}

export default async function middleware(request = NextRequest) {
    const pathname = request.nextUrl.pathname;

    if (pathname.startsWith('/api')) {
        if (esPeticionCruzada(request)) {
            return NextResponse.json({ error: true, message: 'Origen no permitido' }, { status: 403 });
        }
        return NextResponse.next();
    }

    const session = await getSession();

    if (session !== null && pathname.startsWith('/login')) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    if (!session && pathname.startsWith('/dashboard')) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

/**
 * 
 *     // Control de acceso por nivel dentro del dashboard
    if (session && pathname.startsWith('/dashboard')) {
        const nivelPermiso = session.nivel_permiso ?? 0;
        const ruta = RUTAS_PROTEGIDAS.find(r => pathname.startsWith(r.patron));
        if (ruta && nivelPermiso < ruta.minNivel) {
            return NextResponse.redirect(new URL('/dashboard', request.url));
        }
    }
 */

    return NextResponse.next();
}
export const config = {
    matcher: ['/login', '/dashboard/:path*', '/api/:path*'],
};