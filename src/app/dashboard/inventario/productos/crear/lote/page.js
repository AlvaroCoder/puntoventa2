"use client";
import React, { useState, useEffect } from "react";
import PageCreateProducto from "@/modules/inventary/PageCreateProducto";
import EtiquetasModal from "@/modules/inventary/components/EtiquetasModal";
import useAlmacen from "@/modules/inventary/hooks/useAlmacen";
import useTrabajador from "@/modules/trabajador/hooks/useTrabajador";
import { toast } from "react-toastify";
import { inventarioService } from "@/modules/inventary/service/inventario.service";
import { useRouter } from 'next/navigation'
import PageLoader from '@/components/Loading/PageLoader'

function tiendaNombre(almacen) {
    return almacen?.tiendaNombre
        ?? almacen?.tienda_nombre
        ?? (typeof almacen?.tienda === 'string' ? almacen.tienda : almacen?.tienda?.nombre)
        ?? 'Sin tienda'
}

export default function LotePage() {
    const { almacen: almacenes, loading } = useAlmacen();
    const { trabajador, loading: loadingTrabajador } = useTrabajador();

    const [pasoActual,          setPasoActual]          = useState(1);
    const [tiendaSeleccionada,  setTiendaSeleccionada]  = useState(null);
    const [almacenSeleccionado, setAlmacenSel]          = useState(null);
    const [guardando,           setGuardando]           = useState(false);
    const [payload,             setPayload]             = useState(null);

    const [mostrarEtiquetas, setMostrarEtiquetas] = useState(false);
    const [idsCreados,       setIdsCreados]       = useState([]);
    const [exitosos,         setExitosos]         = useState(0);

    const router = useRouter();

    useEffect(() => {
        if (!almacenes || almacenes.length === 0) return;
        if (almacenSeleccionado) return;
        const primero = almacenes[0];
        setTiendaSeleccionada(tiendaNombre(primero));
        setAlmacenSel(primero);
    }, [almacenes]);

    const hayErrores = false;

    const handleConfirmar = async () => {
        const productos = payload?.productos;
        const almacenId = payload?.almacen_id ?? almacenSeleccionado?.id ?? null;
        const tiendaId  = almacenSeleccionado?.tiendaId ?? almacenSeleccionado?.tienda_id ?? null;

        if (!productos || productos.length === 0) {
            toast.error("Agrega al menos un producto antes de confirmar");
            return;
        }

        try {
            setGuardando(true);

            // 1. Subir imágenes en paralelo
            const productosConImagen = await Promise.all(
                productos.map(async (producto) => {
                    let imagenUrl = null;
                    if (producto.imagen instanceof File) {
                        try {
                            const imgRes = await inventarioService.guardarImagen(producto.imagen);
                            imagenUrl = imgRes?.url ?? imgRes?.data?.url ?? imgRes?.data ?? null;
                        } catch (e) {
                            console.warn(`No se pudo subir la imagen de "${producto.nombre}":`, e);
                        }
                    }
                    return { ...producto, imagenUrl };
                })
            );

            // 2. Determinar la acción global del lote
            // Si algún producto debe actualizarse usamos ACTUALIZAR, si no RETORNAR
            const tieneActualizar = productosConImagen.some(p => p.accion === 'ACTUALIZAR');
            const accionLote = tieneActualizar ? 'ACTUALIZAR' : 'RETORNAR';

            // 3. Construir el body para el endpoint de lote
            const body = productosConImagen.map((producto) => {
                const vars = producto.variantes ?? [];
                return {
                    tiendaId,
                    nombre:             producto.nombre,
                    codigo:             producto.codigo || null,
                    imagenUrl:          producto.imagenUrl ?? null,
                    categoriaId:        producto.categoria || null,
                    precioVenta:        parseFloat(producto.precio_venta) || null,
                    precioCompra:       parseFloat(producto.precio_compra) || null,
                    unidadMedida:       producto.unidad || 'UNIDAD',
                    aplicaIgv:          producto.aplica_igv ?? true,
                    tieneVariantes:     producto.tiene_variantes ?? vars.length > 0,
                    sistemaTallaId:     producto.sistema_talla_id ?? null,
                    stockInicial:       parseInt(producto.stock_inicial) || 0,
                    stockMinimo:        parseInt(producto.stock_minimo) || 0,
                    almacenId:          (parseInt(producto.stock_inicial) || 0) > 0 ? almacenId : null,
                    trabajadorId:       trabajador?.id,
                    variantes: vars.length > 0
                        ? vars.map((v) => ({
                            talla:           v.talla || null,
                            color:           v.color || null,
                            codigoVariante:  v.codigo || null,
                            codigoBarras:    v.codigo_barras || null,
                            descripcion:     [v.talla, v.color].filter(Boolean).join(' ') || null,
                            precioAdicional: parseFloat(v.precio_adicional) || 0,
                            stockInicial:    parseInt(v.stock_inicial) || 0,
                        }))
                        : null,
                };
            });

            // 4. Enviar al endpoint de lote
            const resultado = await inventarioService.createProductoLote(body, accionLote);

            const creados     = resultado?.creados     ?? 0;
            const actualizados = resultado?.actualizados ?? 0;
            const errores     = resultado?.errores      ?? 0;
            const resultados  = resultado?.resultados   ?? [];

            if (errores > 0) {
                toast.warning(`${creados + actualizados} ok, ${errores} no se pudieron registrar`);
            }

            const ids = resultados
                .filter(r => !r.error && r.producto?.id)
                .map(r => r.producto.id)

            const totalOk = creados + actualizados
            if (totalOk === 0 && errores > 0) {
                toast.error('No se pudo registrar ningún producto');
                return
            }

            if (ids.length > 0) {
                setExitosos(totalOk)
                setIdsCreados(ids)
                setMostrarEtiquetas(true)
            } else {
                // Sin ids (backend no los retornó) → redirigir directo
                toast.success(`${totalOk} producto(s) registrado(s)`)
                router.push('/dashboard/inventario')
            }
        } catch (err) {
            toast.error('Error al confirmar el lote');
            console.error(err);
        } finally {
            setGuardando(false);
        }
    };

    const irAlInventario = () => {
        router.push("/dashboard/inventario");
    }

    if (guardando) {
        return <PageLoader message="Registrando productos en el lote…" />
    }

    return (
        <>
            <PageCreateProducto
                pasoActual={pasoActual}
                setPasoActual={setPasoActual}
                almacenes={almacenes}
                tiendaSeleccionada={tiendaSeleccionada}
                setTiendaSeleccionada={setTiendaSeleccionada}
                handleConfirmar={handleConfirmar}
                guardando={guardando}
                setAlmacenSel={setAlmacenSel}
                almacenSeleccionado={almacenSeleccionado}
                setPayload={setPayload}
                hayErrores={hayErrores}
                loading={loading || loadingTrabajador}
                payload={payload}
            />

            {mostrarEtiquetas && (
                <EtiquetasModal
                    cantidadProductos={exitosos}
                    idsCreados={idsCreados}
                    onCerrar={irAlInventario}
                    onIrInventario={irAlInventario}
                />
            )}
        </>
    );
}
