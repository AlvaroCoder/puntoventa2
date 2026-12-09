"use client";
import React, { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/Context/AuthContext";
import { toast } from "react-toastify";
import PageCreateCategory from "@/modules/inventary/PageCreateCategory";
import useInventario from "@/modules/inventary/hooks/useInventario";
import { inventarioService } from "@/modules/inventary/service/inventario.service";

function generarCodigo(nombre) {
    const words = (nombre || "CAT").trim().split(/\s+/).filter(Boolean);
    const prefix = words
        .map((w) => w[0]?.toUpperCase() ?? "")
        .join("")
        .slice(0, 4)
        .padEnd(2, "X");
    const num = String(Math.floor(Math.random() * 900) + 100);
    return `${prefix}${num}`;
}

function PageContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const returnTo = searchParams.get("returnTo") || "/dashboard/inventario/categoria";

    const { categorias, loading: loadingCategorias } = useInventario();
    const [submitting, setSubmitting] = useState(false);
    const { user } = useAuth();
    const [nombreFocused, setNombreFocused] = useState(false);

    const [form, setForm] = useState({
        nombre: "",
        descripcion: "",
        codigo: "",
        categoria_padre_id: null,
        activa: true,
    });
    const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

    const codigoAutoRef = useRef(true);

    useEffect(() => {
        if (!codigoAutoRef.current) return;
        set("codigo", form.nombre.trim() ? generarCodigo(form.nombre) : "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [form.nombre]);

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
            toast.error("El nombre de la categoría es obligatorio");
            return;
        }
        try {
            setSubmitting(true);
            await inventarioService.createCategoria({
                empresa_id: user?.empresa_id,
                ...form,
            });
            toast.success("Categoría creada correctamente");
            router.push(returnTo);
        } catch (error) {
            toast.error(error.message || "No se pudo crear la categoría");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <PageCreateCategory
            loading={loadingCategorias || submitting}
            handleSubmit={handleSubmit}
            onCancel={() => router.push(returnTo)}
            form={form}
            setNombreFocused={setNombreFocused}
            nombreFocused={nombreFocused}
            set={set}
            categorias={categorias}
            regenerarCodigo={regenerarCodigo}
            handleCodigoChange={handleCodigoChange}
        />
    );
}

export default function Page() { return <Suspense><PageContent /></Suspense> }
