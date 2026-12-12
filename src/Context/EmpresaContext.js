'use client'
import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { getMisEmpresas } from '@/Connections/empresa'

const EmpresaContext = createContext({
    pantalla: null,
    empresas: [],
    loading: true,
    refresh: async () => {},
})

export function EmpresaProvider({ children }) {
    const [pantalla, setPantalla] = useState(null)
    const [empresas, setEmpresas] = useState([])
    const [loading, setLoading] = useState(true)

    const refresh = useCallback(async () => {
        setLoading(true)
        try {
            const res = await getMisEmpresas()
            if (res.ok) {
                setPantalla(res.data?.pantalla ?? null)
                setEmpresas(res.data?.empresas ?? [])
            }
        } catch {}
        setLoading(false)
    }, [])

    useEffect(() => { refresh() }, [refresh])

    return (
        <EmpresaContext.Provider value={{ pantalla, empresas, loading, refresh }}>
            {children}
        </EmpresaContext.Provider>
    )
}

export function useEmpresa() {
    return useContext(EmpresaContext)
}
