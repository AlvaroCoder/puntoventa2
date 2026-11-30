import { fetchServer } from "@/lib/fetchServer";
import { fetchWithAuth } from "@/lib/fetchwithAuth";

const BASE = '/api/almacen/almacenes';

export async function createAlmacen(data={}) {
    return fetchServer(`${BASE}`, {method : 'POST', body : data}, 'spring')
}

export async function getAlmacenesByUser() { 
    return fetchServer(`${BASE}`, {}, 'spring')
}

export async function getAlmacenesByTienda(tiendaId) {
    return fetchWithAuth(`${BASE}?tiendaId=${tiendaId}`)
}

export async function getAlmacenById(id) {
    return fetchServer(`${BASE}/${id}`, {}, 'spring')
}

export async function updateAlmacen(id, data = {}) {
    return fetchServer(`${BASE}/${id}`, { method: 'PUT', body: data }, 'spring')
}

export async function deleteAlmacen(id) {
    return fetchServer(`${BASE}/${id}`, { method: 'DELETE' }, 'spring')
}