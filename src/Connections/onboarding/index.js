const BASE = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3030'

function parse(res, json) {
  return { ok: res.ok, status: res.status, data: json?.data ?? null, message: json?.message ?? '' }
}

export async function registerUser({ email, password }) {
  const res  = await fetch(`${BASE}/api/usuarios/register`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ email, password }),
  })
  const json = await res.json().catch(() => null)
  return parse(res, json)
}

export async function verificarEmailCodigo(codigo, token) {
  const res  = await fetch(`${BASE}/api/usuarios/verificar-email`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body:    JSON.stringify({ codigo }),
  })
  const json = await res.json().catch(() => null)
  return parse(res, json)
}

export async function reenviarCodigo(token) {
  const res  = await fetch(`${BASE}/api/usuarios/reenviar-codigo`, {
    method:  'POST',
    headers: { Authorization: `Bearer ${token}` },
  })
  const json = await res.json().catch(() => null)
  return parse(res, json)
}

export async function actualizarDatosPersonales(data, token) {
  const res  = await fetch(`${BASE}/api/usuarios/me/datos-personales`, {
    method:  'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body:    JSON.stringify(data),
  })
  const json = await res.json().catch(() => null)
  return parse(res, json)
}

export async function actualizarUbicacion(data, token) {
  const res  = await fetch(`${BASE}/api/usuarios/me/ubicacion`, {
    method:  'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body:    JSON.stringify(data),
  })
  const json = await res.json().catch(() => null)
  return parse(res, json)
}
