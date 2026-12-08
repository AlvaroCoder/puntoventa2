import ButtonLinkSimple from '@/shared/components/ButtonLinkSimple';
import Field from '@/shared/components/Field';
import InputFillable from '@/shared/components/InputFillable';
import SearchableSelect from '@/shared/components/Selectables/SearchableSelect';
import SwitcherLoader from '@/shared/components/SwitcherLoader';
import Toggle from '@/shared/components/Toggle';
import { ChevronRight, RefreshCcw, Trash2 } from 'lucide-react';
import React from 'react'

const NAVY = "#1F2F57";
const BLUE = "#3960A9";

const baseStyle = {
    border: "1px solid rgba(31,47,87,0.18)",
    color: NAVY,
    background: "#fff",
};

function FocusInput({ value, onChange, placeholder, ...rest }) {
    return (
        <input
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full h-11 rounded-lg px-3.5 text-sm outline-none transition-all"
            style={baseStyle}
            onFocus={(e) => {
                e.target.style.borderColor = BLUE;
                e.target.style.boxShadow = "0 0 0 3px rgba(57,96,169,0.1)";
            }}
            onBlur={(e) => {
                e.target.style.borderColor = "rgba(31,47,87,0.18)";
                e.target.style.boxShadow = "none";
            }}
            {...rest}
        />
    );
}

export default function PageCreateCategory({
    isEdit = false,
    loading,
    handleSubmit,
    onCancel,
    onDelete,
    deletingLabel,
    form,
    setNombreFocused,
    nombreFocused,
    set,
    categorias,
    regenerarCodigo,
    handleCodigoChange,
}) {
    return (
        <div className="min-h-screen bg-[#E1E7F0]">

            {/* ── Top bar ── */}
            <div
                className="bg-white px-6 py-4"
                style={{ borderBottom: "0.5px solid rgba(31,47,87,0.1)" }}
            >
                <div className="flex items-center justify-between gap-4 max-w-4xl mx-auto w-full">
                    <nav
                        className="flex items-center gap-1.5 text-xs"
                        style={{ color: "rgba(31,47,87,0.45)" }}
                    >
                        <ButtonLinkSimple href="/dashboard/inventario">
                            Inventario
                        </ButtonLinkSimple>
                        <ChevronRight size={12} />
                        <ButtonLinkSimple href="/dashboard/inventario/categoria">
                            Categorías de productos
                        </ButtonLinkSimple>
                        <ChevronRight size={12} />
                        <span className="font-semibold" style={{ color: NAVY }}>
                            {isEdit ? (form.nombre || "Editar categoría") : (form.nombre || "Nueva categoría")}
                        </span>
                    </nav>

                    <SwitcherLoader loading={loading}>
                        <div className="flex items-center gap-2">
                            {isEdit && onDelete && (
                                <button
                                    type="button"
                                    onClick={onDelete}
                                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors hover:bg-red-50"
                                    style={{ border: "0.5px solid rgba(192,57,43,0.3)", color: "#C0392B" }}
                                >
                                    <Trash2 size={13} />
                                    {deletingLabel || "Eliminar"}
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={onCancel}
                                className="px-4 py-2 rounded-lg text-xs font-medium transition-colors hover:bg-gray-50"
                                style={{ border: "0.5px solid rgba(31,47,87,0.2)", color: NAVY }}
                            >
                                Cancelar
                            </button>
                            <button
                                type="button"
                                className="px-5 py-2 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90"
                                style={{ background: NAVY }}
                                onClick={handleSubmit}
                            >
                                {isEdit ? "Actualizar" : "Guardar"}
                            </button>
                        </div>
                    </SwitcherLoader>
                </div>
            </div>

            {/* ── Form ── */}
            <div className="px-6 py-6 max-w-4xl mx-auto w-full">
                <div
                    className="bg-white rounded-xl"
                    style={{ border: "0.5px solid rgba(31,47,87,0.12)" }}
                >
                    <div className="px-8 py-7 flex flex-col gap-6">

                        {/* Nombre */}
                        <div>
                            <p
                                className="text-xs font-semibold uppercase tracking-wider mb-2"
                                style={{ color: "rgba(31,47,87,0.4)" }}
                            >
                                Categoría
                            </p>
                            <InputFillable
                                value={form.nombre}
                                keyValue="nombre"
                                set={set}
                                onFocus={() => setNombreFocused(true)}
                                onBlur={() => setNombreFocused(false)}
                                placeholder="Nombre de la categoría"
                                nombreFocused={nombreFocused}
                            />
                        </div>

                        {/* Código + Regenerar */}
                        <Field label="Código" hint="Se genera automáticamente desde el nombre. Puedes editarlo.">
                            <div className="flex items-center gap-2">
                                <FocusInput
                                    value={form.codigo}
                                    onChange={(e) => handleCodigoChange?.(e.target.value)}
                                    placeholder="Ej: CALZ01"
                                />
                                <button
                                    type="button"
                                    onClick={regenerarCodigo}
                                    className="flex h-11 shrink-0 items-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-all hover:opacity-80"
                                    style={{
                                        borderColor: `${BLUE}40`,
                                        background: `${BLUE}0A`,
                                        color: BLUE,
                                        minWidth: 120,
                                    }}
                                >
                                    <RefreshCcw size={13} strokeWidth={1.8} />
                                    Regenerar
                                </button>
                            </div>
                        </Field>

                        {/* Categoría padre */}
                        <Field label="Categoría padre" hint="Organiza en jerarquías">
                            <SwitcherLoader>
                                <SearchableSelect
                                    value={form.categoria_padre_id}
                                    onChange={(v) => set("categoria_padre_id", v)}
                                    options={categorias}
                                    placeholder="Sin categoría padre"
                                />
                            </SwitcherLoader>
                        </Field>

                        {/* Descripción */}
                        <Field label="Descripción">
                            <div>
                                <textarea
                                    value={form.descripcion}
                                    onChange={(e) => set("descripcion", e.target.value.slice(0, 300))}
                                    placeholder="Descripción breve de esta categoría..."
                                    rows={3}
                                    className="w-full px-3.5 py-3 rounded-lg text-sm outline-none resize-none transition-all"
                                    style={baseStyle}
                                    onFocus={(e) => {
                                        e.target.style.borderColor = BLUE;
                                        e.target.style.boxShadow = "0 0 0 3px rgba(57,96,169,0.1)";
                                    }}
                                    onBlur={(e) => {
                                        e.target.style.borderColor = "rgba(31,47,87,0.18)";
                                        e.target.style.boxShadow = "none";
                                    }}
                                />
                                <div
                                    className="text-right text-[11px] mt-1"
                                    style={{ color: "rgba(31,47,87,0.35)" }}
                                >
                                    {form.descripcion.length}/300
                                </div>
                            </div>
                        </Field>

                        {/* Estado */}
                        <Field label="Estado">
                            <Toggle
                                value={form.activa}
                                onChange={(v) => set("activa", v)}
                            />
                        </Field>

                    </div>
                </div>
            </div>
        </div>
    );
}
