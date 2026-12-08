import { fetchWithAuth } from '@/lib/fetchwithAuth'
import { PRODUCTO_ENDPOINTS, INVENTARIO_ENDPOINTS, VARIANTES_ENDPOINTS } from '../EndpointsRouter'
import { fetchServer } from '@/lib/fetchServer';

const BASE_PRODUCTO  = '/api/productos'
const BASE_CATEGORIA = '/api/categoria'

const ENDPOINTS_PRODUCTO = PRODUCTO_ENDPOINTS;
const ENDPOINTS_INVENTARIO = INVENTARIO_ENDPOINTS;
const ENDPOINTS_VARIANTES = VARIANTES_ENDPOINTS;


export async function getProductosByEmpresa(empresaId) {
    return fetchServer(ENDPOINTS_PRODUCTO.getAllProductosByIdEmpresa(empresaId))
}

export async function getProductosByTienda(tiendaId) {
    return fetchServer(`/api/inventario/tienda/${tiendaId}`, {method : 'GET'}, 'spring')
}

export async function getProductoByIdAndTiendaId(id,tiendaId) {
    return fetchServer(
      `${BASE_PRODUCTO}/${id}/detalle?tiendaId=${tiendaId}`,
      { method: "GET" },
      "spring",
    );
}

export async function getProductoById(id) {
    return fetchServer(
        `${BASE_PRODUCTO}/${id}`,
        { method: 'GET' },
        "spring"
    )
}

export async function getProductosBajoStock(empresaId) {
    return fetchServer(`${BASE_PRODUCTO}/bajo-stock/${empresaId}`)
}

export async function createProducto(data = {}) {
    return fetchServer(ENDPOINTS_PRODUCTO.createProducto(), {method:'POST', body : data})
}

export async function createVariantesProducto(data = {}) { 
    return fetchServer()
}

export async function createVariante(data={}) {
    return fetchWithAuth(ENDPOINTS_VARIANTES.createVariante(), { method: 'POST', body : data})
}

export async function updateProducto(id, data = {}) {
    return fetchWithAuth(`${BASE_PRODUCTO}/${id}`, { method: 'PUT', body: data })
}

export async function deleteProducto(id) {
    return fetchWithAuth(`${BASE_PRODUCTO}/${id}`, { method: 'DELETE' })
}

export async function createCategoriasProducto(data) {
    return fetchServer(ENDPOINTS_PRODUCTO.createCategoria(), {method : 'POST', body : data}, 'spring')
}

export async function updateCategoriasProducto(id, data) {
    return fetchServer(ENDPOINTS_PRODUCTO.updateCategoria(id), {method : 'PUT', body : data}, 'spring')
}

export async function deleteCategoriasProducto(id) {
    return fetchServer(ENDPOINTS_PRODUCTO.deleteCategoria(id), {method : 'DELETE'}, 'spring')
}

export async function getSistemasTallaByCategoria(id) {
    return fetchServer(ENDPOINTS_PRODUCTO.getSistemasTalla(id), {method : 'GET'}, 'spring')
}

export async function getCategorias() {
    return fetchServer(ENDPOINTS_PRODUCTO.getAllCategoriesByUser())
}

export async function getInventarioByTienda(tiendaId) {
    return fetchWithAuth(ENDPOINTS_INVENTARIO.getStockByTienda(tiendaId))
}

export async function getInventarioByAlmacen(almacenId) {
    return fetchWithAuth(ENDPOINTS_INVENTARIO.getStockByAlmacen(almacenId))
}