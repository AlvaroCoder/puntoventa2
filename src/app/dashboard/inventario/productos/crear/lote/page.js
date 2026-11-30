"use client";
import React, { useState, useEffect } from "react";
import PageCreateProducto from "@/modules/inventary/PageCreateProducto";
import EtiquetasModal from "@/modules/inventary/components/EtiquetasModal";
import useAlmacen from "@/modules/inventary/hooks/useAlmacen";
import useTrabajador from "@/modules/trabajador/hooks/useTrabajador";
import { toast } from "react-toastify";
import { inventarioService } from "@/modules/inventary/service/inventario.service";
import { useRouter } from 'next/navigation'

function tiendaNombre(almacen) {
    if (!almacen?.tienda) return 'Sin tienda'
    if (typeof almacen.tienda === 'string') return almacen.tienda
    return almacen.tienda?.nombre ?? 'Sin tienda'
}

export default function LotePage() {
    const { almacen: almacenes, loading } = useAlmacen();
    const { trabajador, loading: loadingTrabajador } = useTrabajador();

    const [pasoActual,          setPasoActual]          = useState(1);
    const [tiendaSeleccionada,  setTiendaSeleccionada]  = useState(null);
    const [almacenSeleccionado, setAlmacenSel]          = useState(null);
    const [guardando,           setGuardando]           = useState(false);
    const [payload,             setPayload]             = useState(null);

    // Post-creación: modal de etiquetas
    const [mostrarEtiquetas, setMostrarEtiquetas] = useState(false);
    const [idsCreados,       setIdsCreados]       = useState([]);
    const [exitosos,         setExitosos]         = useState(0);

    const router = useRouter();

    // Auto-seleccionar primera tienda y primer almacén
    useEffect(() => {
        if (!almacenes || almacenes.length === 0) return;
        if (almacenSeleccionado) return;
        const primero = almacenes[0];
        setTiendaSeleccionada(tiendaNombre(primero));
        setAlmacenSel(primero);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [almacenes]);

    const hayErrores = false;

    const handleConfirmar = async () => {
        const productos = payload?.productos;
        const almacenId = payload?.almacen_id ?? almacenSeleccionado?.id ?? null;

        if (!productos || productos.length === 0) {
            toast.error("Agrega al menos un producto antes de confirmar");
            return;
        }

        try {
            setGuardando(true);

            const resultados = await Promise.allSettled(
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

                    const variantes = producto.variantes ?? [];
                    const body = {
                        nombre:              producto.nombre,
                        codigo:              producto.codigo || null,
                        imagenUrl,
                        categoriaId:         producto.categoria || null,
                        precioVenta:         parseFloat(producto.precio_venta) || null,
                        precioCompra:        parseFloat(producto.precio_compra) || null,
                        unidadMedida:        producto.unidad || "UNIDAD",
                        impuestoPorcentaje:  parseFloat(producto.impuesto_porcentaje) || 18.00,
                        aplicaIgv:           producto.aplica_igv ?? true,
                        tieneVariantes:      variantes.length > 0,
                        stockInicial:        parseInt(producto.stock_inicial) || 0,
                        stockMinimo:         parseInt(producto.stock_minimo) || 0,
                        almacenId:           (parseInt(producto.stock_inicial) || 0) > 0 ? almacenId : null,
                        trabajadorId:        trabajador?.id,
                        variantes: variantes.length > 0
                            ? variantes.map((v) => ({
                                talla:            v.talla || null,
                                color:            v.color || null,
                                codigoVariante:   v.codigo || null,
                                codigoBarras:     v.codigo_barras || null,
                                descripcion:      [v.talla, v.color].filter(Boolean).join(" ") || null,
                                precioAdicional:  parseFloat(v.precio_adicional) || 0,
                                stockInicial:     parseInt(v.stock_inicial) || 0,
                            }))
                            : null,
                    };
                    return inventarioService.createProducto(body);
                }),
            );

            const creados  = resultados.filter((r) => r.status === "fulfilled");
            const fallidos = resultados.filter((r) => r.status === "rejected").length;

            // Extraer IDs de los productos creados (maneja distintos formatos de respuesta)
            const ids = creados
                .map(r => r.value?.data?.id ?? r.value?.data?.data?.id ?? r.value?.id)
                .filter(Boolean)

            if (fallidos > 0) {
                toast.warning(`${creados.length} producto(s) creados, ${fallidos} no se pudieron registrar`);
            }

            if (creados.length > 0) {
                setExitosos(creados.length)
                setIdsCreados(ids)
                setMostrarEtiquetas(true)
            }
        } catch {
            toast.error("Error al confirmar el lote");
        } finally {
            setGuardando(false);
        }
    };

    const irAlInventario = () => {
        router.push("/dashboard/inventario/productos");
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
