import { useEffect, useRef, useState, useCallback } from 'react'
import { generarCodigoDesdNombre, generateCodigo, initial } from './stepper2.helpers'
import { inventarioService } from '../../service/inventario.service'

// Estado del código: null | 'verificando' | 'libre' | 'existe'
const DEBOUNCE_MS = 600

export function useStepper2({ almacenSeleccionado, handlePayload }) {
    const [reference,  setReference]  = useState('LOTE-20260922-001')
    const [form,       setForm]       = useState(initial(generateCodigo()))
    const [productos,  setProductos]  = useState([])
    const [categorias, setCategorias] = useState([])
    const [sistemasTalla, setSistemasTalla] = useState([])
    const [loading,    setLoading]    = useState(true)
    const [shake,      setShake]      = useState(false)
    const [estadoCodigo, setEstadoCodigo] = useState(null) // null | 'verificando' | 'libre' | 'existe'
    const [accion,     setAccion]     = useState('RETORNAR') // 'RETORNAR' | 'ACTUALIZAR'

    const priceRef     = useRef(null)
    const verifyTimer  = useRef(null)
    // Avoid re-verifying the same code twice
    const lastVerified = useRef('')

    // Cargar categorías + sistemas de talla en paralelo
    useEffect(() => {
        Promise.all([
            inventarioService.getCategorias(),
            inventarioService.getSistemasTallaEmpresa(),
        ])
            .then(([cats, sistemas]) => {
                setCategorias(cats)
                setSistemasTalla(sistemas)
            })
            .catch(console.error)
            .finally(() => setLoading(false))
    }, [])

    // Verificación con debounce cuando cambia el código
    const verificarCodigo = useCallback((codigo) => {
        if (!codigo?.trim() || codigo === lastVerified.current) return
        clearTimeout(verifyTimer.current)
        setEstadoCodigo('verificando')
        verifyTimer.current = setTimeout(async () => {
            const existe = await inventarioService.verificarCodigo(codigo)
            lastVerified.current = codigo
            setEstadoCodigo(existe ? 'existe' : 'libre')
        }, DEBOUNCE_MS)
    }, [])

    const stock = form.tiene_variantes
        ? form.variantes.reduce((a, v) => a + (Number(v.stock_inicial) || 0), 0)
        : Number(form.stock_inicial) || 0

    const missingPrice = stock > 0 && !form.precio_venta

    const change = (k, v) => setForm(f => ({ ...f, [k]: v }))
    const set    = (k, v) => setForm(p => ({ ...p, [k]: v }))

    // Cuando cambia el nombre → auto-generar código (solo si el usuario no lo editó manualmente)
    const handleNombreChange = (nombre) => {
        change('nombre', nombre)
        const codigoAuto = nombre.trim() ? generarCodigoDesdNombre(nombre) : ''
        if (codigoAuto) {
            change('codigo', codigoAuto)
            verificarCodigo(codigoAuto)
        } else {
            setEstadoCodigo(null)
        }
    }

    // Cuando el usuario edita el código manualmente
    const handleCodigoChange = (codigo) => {
        change('codigo', codigo)
        verificarCodigo(codigo)
    }

    const deleteProducto = (id) => setProductos(prev => prev.filter(p => p.id !== id))

    const regenerarCodigo = () => {
        const nuevo = generateCodigo()
        change('codigo', nuevo)
        verificarCodigo(nuevo)
    }

    const submit = () => {
        if (missingPrice) {
            setShake(true)
            setTimeout(() => setShake(false), 600)
            priceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
            return false
        }

        const producto = {
            ...form,
            id: Date.now(),
            stock_inicial: stock,
            estadoCodigo,  // 'libre' | 'existe' — se usa en CardProducto para el badge
            accion: estadoCodigo === 'existe' ? accion : 'CREAR',
        }
        const nuevosProductos = [...productos, producto]
        setProductos(nuevosProductos)

        handlePayload({
            referencia_lote: reference,
            almacen_id:  almacenSeleccionado?.id,
            almacen_nombre: almacenSeleccionado?.nombre,
            fecha_registro: new Date().toISOString(),
            productos: nuevosProductos,
        })

        // Reset form con código vacío — se generará al escribir el nombre
        setForm(initial(''))
        setEstadoCodigo(null)
        lastVerified.current = ''
        return true
    }

    const confirmar = () => {
        handlePayload({
            referencia_lote: reference,
            almacen_id:  almacenSeleccionado?.id,
            almacen_nombre: almacenSeleccionado?.nombre,
            fecha_registro: new Date().toISOString(),
            productos,
        })
    }

    return {
        reference,    setReference,
        form,         change,       set,
        productos,    deleteProducto,
        categorias,
        sistemasTalla,
        loading,
        shake,        priceRef,
        stock,        missingPrice,
        submit,       confirmar,
        regenerarCodigo,
        estadoCodigo,
        accion,       setAccion,
        handleNombreChange,
        handleCodigoChange,
    }
}
