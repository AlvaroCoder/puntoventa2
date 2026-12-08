"use client";
import React, { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import PageCreateCategory from "@/modules/inventary/PageCreateCategory";
import useInventario from "@/modules/inventary/hooks/useInventario";
import { inventarioService } from "@/modules/inventary/service/inventario.service";

function generarCodigo(nombre) {
    const words = (nombre || "CAT").trim().split(/\s+/).filter(Boolean);
    const prefix = words.map((w) => w[0]?.toUpperCase() ?? "").join("").slice(0, 4).padEnd(2, "X");
    const num = String(Math.floor(Math.random() * 900) + 100);
    return `${prefix}${num}`;
}

export default function Page() {
    const { id } = useParams();
    const router = useRouter();
    const { categorias, loading: loadingCategorias } = useInventario();

    const [submitting, setSubmitting] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const [nombreFocused, setNombreFocused] = useState(false);

    const [form, setForm] = useState({
        nombre: "",
        descripcion: "",
        codigo: "",
        categoria_padre_id: null,
        activa: true,
    });
    const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

    const codigoAutoRef = useRef(false); // en edición el código ya existe, no auto-generar

    // Pre-llenar formulario cuando lleguen las categorías
    useEffect(() => {
        if (loaded || loadingCategorias || !categorias.length) return;
        const cat = categorias.find((c) => String(c.id) === String(id));
        if (!cat) return;
        setForm({
            nombre: cat.nombre ?? "",
            descripcion: cat.descripcion ?? "",
            codigo: cat.codigo ?? "",
            categoria_padre_id: cat.categoria_padre_id ?? cat.categoriaPadreId ?? null,
            activa: cat.activa ?? true,
        });
        setLoaded(true);
    }, [categorias, loadingCategorias, id, loaded]);

    const regenerarCodigo = () => {
        codigoAutoRef.current = true;
        set("codigo", generarCodigo(form.nombre || "CAT"));
    };

    const handleCodigoChange = (valor) => {
        codigoAutoRef.current = false;
        set("codigo", valor.toUpperCase());
    };

    const handleSubmit = async () => {
        if (!form.nombre.trim()) {
            toast.error("El nombre es obligatorio");
            return;
        }
        try {
            setSubmitting(true);
            await inventarioService.updateCategoria(id, form);
            toast.success("Categoría actualizada correctamente");
            router.push("/dashboard/inventario/categoria");
        } catch (error) {
            toast.error(error.message || "No se pudo actualizar la categoría");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async () => {
        try {
            setDeleting(true);
            await inventarioService.deleteCategoria(id);
            toast.success("Categoría eliminada");
            router.push("/dashboard/inventario/categoria");
        } catch (error) {
            toast.error(error.message || "No se pudo eliminar la categoría");
        } finally {
            setDeleting(false);
        }
    };

    const categoriasPadre = categorias.filter((c) => String(c.id) !== String(id));

    return (
        <PageCreateCategory
            isEdit
            loading={loadingCategorias || submitting || deleting}
            handleSubmit={handleSubmit}
            onCancel={() => router.push("/dashboard/inventario/categoria")}
            onDelete={handleDelete}
            deletingLabel={deleting ? "Eliminando..." : "Eliminar categoría"}
            form={form}
            setNombreFocused={setNombreFocused}
            nombreFocused={nombreFocused}
            set={set}
            categorias={categoriasPadre}
            regenerarCodigo={regenerarCodigo}
            handleCodigoChange={handleCodigoChange}
        />
    );
}
