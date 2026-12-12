import { fetchWithAuth } from '@/lib/fetchwithAuth';
import { EMPRESA_ENDPOINTS } from '@/Connections/EndpointRouterExpress';
const ENDPOINTS = EMPRESA_ENDPOINTS;

export async function getMyEmpresa() {
    return fetchWithAuth(ENDPOINTS.getMyEmpresa());
}

export async function getMisEmpresas() {
    return fetchWithAuth('/api/empresas/mis-empresas');
}

export async function validarRucEmpresa(ruc) {
    return fetchWithAuth(ENDPOINTS.validateRucEmpresa(ruc));
}

export async function crearEmpresa(data) {
    return fetchWithAuth(ENDPOINTS.createEmpresa(), { method: 'POST', body: data });
}
