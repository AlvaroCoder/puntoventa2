/** Genera un código determinístico a partir del nombre del producto.
 *  Mismo nombre → mismo código siempre, lo que permite detectar duplicados.
 *  "Arroz Costeño 1kg" → "ARROZ-COSTENO-1KG"
 */
export function generarCodigoDesdNombre(nombre = '') {
    return nombre
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')   // quita tildes
        .toUpperCase()
        .replace(/[^A-Z0-9\s]/g, '')        // quita caracteres especiales
        .trim()
        .replace(/\s+/g, '-')               // espacios → guiones
        .substring(0, 20)
}

/** Código aleatorio de respaldo cuando no hay nombre */
export const generateCodigo = () =>
    `PROD-${String(Math.floor(Math.random() * 999999) + 1).padStart(6, '0')}`

export function generarCodigoTienda(nombre) {
    const prefix =
        nombre.trim().slice(0, 3).toUpperCase().replace(/\s/g, '') || 'TDA'
    const num = String(Math.floor(Math.random() * 9999) + 1).padStart(4, '0')
    return `${prefix}-${num}`
}

export const initial = (codigo) => ({
    nombre: '',
    codigo,
    categoria: null,
    precio_venta: '',
    precio_compra: '',
    stock_inicial: 0,
    unidad: 'Unidad',
    tiene_variantes: true,
    variantes: [],
    sistema_talla_id: null,
})
