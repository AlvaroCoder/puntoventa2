'use client'
import React, { useState, useMemo } from 'react'
import { Trash2, AlertTriangle } from 'lucide-react'
import { toast } from 'react-toastify'
import PageInventary from '@/modules/inventary/PageInventary';
import useInventario from '@/modules/inventary/hooks/useInventario';
import { inventarioService } from '@/modules/inventary/service/inventario.service';

const NAVY = "#1F2F57";

function ConfirmDeleteDialog({ categoria, onConfirm, onCancel, loading }) {
    if (!categoria) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
             style={{ background: "rgba(31,47,87,0.4)", backdropFilter: "blur(2px)" }}>
            <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 flex flex-col gap-5"
                 style={{ border: "0.5px solid rgba(31,47,87,0.12)" }}>
                <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                         style={{ background: "rgba(192,57,43,0.1)" }}>
                        <AlertTriangle size={20} style={{ color: "#C0392B" }} />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold" style={{ color: NAVY }}>
                            Eliminar categoría
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed" style={{ color: "rgba(31,47,87,0.6)" }}>
                            ¿Estás seguro de eliminar{" "}
                            <span className="font-semibold" style={{ color: NAVY }}>
                                {categoria.nombre}
                            </span>
                            ? Esta acción no se puede deshacer.
                        </p>
                    </div>
                </div>
                <div className="flex gap-2 justify-end">
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={loading}
                        className="px-4 py-2 rounded-lg text-xs font-medium transition-colors hover:bg-gray-50 disabled:opacity-50"
                        style={{ border: "0.5px solid rgba(31,47,87,0.2)", color: NAVY }}
                    >
                        Cancelar
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={loading}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                        style={{ background: "#C0392B" }}
                    >
                        <Trash2 size={13} />
                        {loading ? "Eliminando..." : "Sí, eliminar"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function Page() {
    const { categorias, loading, refetch } = useInventario();
    const [selected, setSelected] = useState(new Set());
    const [query, setQuery] = useState("");
    const [toDelete, setToDelete] = useState(null); // { id, nombre }
    const [deleting, setDeleting] = useState(false);

    const filtered = useMemo(
        () => categorias.filter((c) => c.nombre.toLowerCase().includes(query.toLowerCase())),
        [categorias, query],
    );

    const allSelected = selected.size === filtered.length && filtered.length > 0;
    const someSelected = selected.size > 0 && !allSelected;

    const toggleAll = () =>
        allSelected ? setSelected(new Set()) : setSelected(new Set(filtered.map((c) => c.id)));
    const toggleOne = (id) => {
        const next = new Set(selected);
        next.has(id) ? next.delete(id) : next.add(id);
        setSelected(next);
    };

    const handleDelete = (id, nombre) => setToDelete({ id, nombre });

    const handleDeleteSelected = (ids) => {
        if (ids.length === 1) {
            const cat = categorias.find((c) => c.id === ids[0]);
            setToDelete({ id: ids[0], nombre: cat?.nombre ?? "esta categoría" });
        } else {
            setToDelete({ id: ids, nombre: `${ids.length} categorías` });
        }
    };

    const confirmDelete = async () => {
        if (!toDelete) return;
        setDeleting(true);
        try {
            const ids = Array.isArray(toDelete.id) ? toDelete.id : [toDelete.id];
            await Promise.all(ids.map((id) => inventarioService.deleteCategoria(id)));
            toast.success(
                ids.length > 1
                    ? `${ids.length} categorías eliminadas`
                    : `Categoría "${toDelete.nombre}" eliminada`
            );
            setSelected(new Set());
            setToDelete(null);
            refetch?.();
        } catch (error) {
            toast.error(error.message || "No se pudo eliminar");
        } finally {
            setDeleting(false);
        }
    };

    return (
        <>
            <PageInventary
                categorias={filtered}
                query={query}
                setQuery={setQuery}
                filtered={filtered}
                loading={loading}
                selected={selected}
                toggleOne={toggleOne}
                toggleAll={toggleAll}
                allSelected={allSelected}
                someSelected={someSelected}
                setSelected={setSelected}
                onDelete={handleDelete}
                onDeleteSelected={handleDeleteSelected}
            />
            <ConfirmDeleteDialog
                categoria={toDelete}
                loading={deleting}
                onConfirm={confirmDelete}
                onCancel={() => setToDelete(null)}
            />
        </>
    );
}
