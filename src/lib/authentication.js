"use server"

import { LOGIN_USER, LOGIN_GOOGLE } from "@/conexion/login";
import {SignJWT, jwtVerify} from "jose";
import {cookies} from "next/headers";
import { redirect } from "next/navigation";

const SECRET_KEY = process.env.SECRET_KEY;

if (!SECRET_KEY) {
    throw new Error('SECRET_KEY no está definido');
}
if (Buffer.byteLength(SECRET_KEY, 'utf8') < 32) {
    console.warn('[session] SECRET_KEY tiene menos de 32 bytes; genera uno con `openssl rand -base64 48`.');
}

const key = new TextEncoder().encode(SECRET_KEY);

// Sin `secure` en local (http://localhost); `lax` mantiene la sesión al llegar desde enlaces externos
const SESSION_COOKIE_OPTIONS = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
};

// encrypt/decrypt no se exportan: en un archivo "use server" cada export es un server action invocable desde el navegador
async function encrypt(payload) {
    return new SignJWT(payload)
    .setProtectedHeader({alg : "HS256"})
    .setIssuedAt()
    .setExpirationTime('1 day')
    .sign(key);
}

async function decrypt(input) {
    const {payload} = await jwtVerify(input, key, {
        algorithms : ["HS256"]
    });
    return payload;
}

export async function getSession() {
    const session = (await cookies()).get("session")?.value;
    if(!session) return null;
    try {
        return await decrypt(session);
    } catch {
        // Cookie expirada, manipulada o firmada con otra SECRET_KEY: se trata como sin sesión
        return null;
    }
}

export async function login(dataUser) {
    const response = await LOGIN_USER(dataUser);
    if (!response.ok) {
        const msg = await response.json();
        return {
            error : true,
            message : msg?.message
        }
    }
    const jsonResponse = await response.json();
    const date = new Date();
    const expires = date.setHours(date.getHours()+24);
    const data = jsonResponse?.data ?? {};    
    const esDueno = data?.usuario?.tipo === 'dueño';
    
    const user = {
        id : data?.usuario?.id,
        email: dataUser?.email,
        nombre_completo: data?.usuario?.nombre_completo,
        access_token: data?.token,
        esAdmin: esDueno,
        empresa_id: data?.usuario?.empresa_id ?? null,
        rubro_id: data?.usuario?.rubro_id,
        trabajador_id : data?.usuario?.trabajador_id
    };
    const session = await encrypt(user);
    (await cookies()).set("session", session, { ...SESSION_COOKIE_OPTIONS, expires });
    
    return {
        error : false,
        message: "Ingreso exitoso",
        user
    }
}

export async function loginWithGoogle(credential) {
    const response = await LOGIN_GOOGLE(credential);
    if (!response.ok) {
        const msg = await response.json();
        return { error: true, message: msg?.message };
    }
    const jsonResponse = await response.json();
    const date = new Date();
    const expires = date.setHours(date.getHours() + 24);
    const data = jsonResponse?.data ?? {};
    const esDueno = data?.tipo === 'dueno';
    const user = {
        email: data?.usuario?.email,
        nombre_completo: data?.usuario?.nombre_completo,
        access_token: data?.token,
        esAdmin: esDueno,
        empresa_id: data?.empresa_id ?? null,
        tienda_id: data?.tienda_id ?? null,
        rol_id: data?.rol_id ?? null,
        nivel_permiso: esDueno ? 999 : (data?.nivel_permiso ?? 0),
    };
    const session = await encrypt(user);
    (await cookies()).set("session", session, { ...SESSION_COOKIE_OPTIONS, expires });
    return {
        error: false,
        isNewUser: data?.isNewUser ?? false,
        message: "Ingreso exitoso",
        user,
    };
}

export async function setRegistrationSession({ access_token, email, nombre_completo = '' }) {
    const date = new Date()
    const expires = date.setHours(date.getHours() + 24)
    const user = { access_token, email, nombre_completo }
    const session = await encrypt(user)
    ;(await cookies()).set('session', session, { ...SESSION_COOKIE_OPTIONS, expires })
}

export async function updateSessionToken(newToken) {
    const session = await getSession()
    if (!session) return
    const date = new Date()
    const expires = date.setHours(date.getHours() + 24)
    const updated = { ...session, access_token: newToken }
    const encrypted = await encrypt(updated)
    ;(await cookies()).set('session', encrypted, { ...SESSION_COOKIE_OPTIONS, expires })
}

export async function logout() {
    (await cookies()).delete("session");
    redirect("/login");
}