import { fetchServer } from '@/lib/fetchServer'

// productIds: number[]
export async function generarEtiquetas(productIds = []) {
    return fetchServer('/api/productos/etiquetas', { method: 'POST', body: productIds }, 'spring')
}
