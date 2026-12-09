"use client";

import React, { useState, useEffect, useRef } from "react";
import { Plus, X, Check, Layers3, Package } from "lucide-react";
import Toggle from "@/shared/components/Toggle";
import SearchableSelect from "@/shared/components/Selectables/SearchableSelect";
import { inventarioService } from "@/modules/inventary/service/inventario.service";

const TALLA_UNICA = { id: null, nombre: "Talla Única", tallas: ["Único"] };

const COLORES_BASE = ["Negro", "Blanco", "Marrón", "Azul", "Rojo", "Gris"];
const COLOR_HEX = {
    Negro: "#1F2F57", Blanco: "#E5E7EB", Marrón: "#92400E",
    Azul: "#2563EB", Rojo: "#DC2626", Gris: "#6B7280",
};

const matrixKey = (color, talla) => `${color}||${talla}`;

function normalizeTallas(raw = []) {
    return raw.map(t => (typeof t === "string" ? t : (t.valor ?? t.nombre ?? String(t))));
}

function buildVariantes(tallas, colores, matrix) {
    const ts = tallas.length ? tallas : [""];
    const cs = colores.length ? colores : [""];
    return cs.flatMap(color =>
        ts.map(talla => ({
            id: matrixKey(color, talla),
            talla,
            color,
            stock_inicial: matrix[matrixKey(color, talla)] ?? "",
            precio_adicional: "",
            codigo_barras: "",
        }))
    );
}

const inputBase = [
    "rounded-[9px]",
    "border border-[#1F2F57]/[0.14]",
    "bg-white",
    "text-[12px] font-medium text-[#1F2F57]",
    "placeholder:text-[#1F2F57]/35",
    "outline-none transition-all duration-200",
    "hover:border-[#3960A9]/35",
    "focus:border-[#3960A9]/70 focus:ring-[3px] focus:ring-[#3960A9]/[0.09]",
].join(" ");


export default function SeccionVariantes({ setVariantes, onVariantesChange, categoriaId, sistemasTallaExterno }) {
    const [tieneVariantes, setTieneVariantes] = useState(true);
    // Inicializa con los sistemas externos si llegan antes del primer render
    const [sistemas, setSistemas] = useState(() => sistemasTallaExterno?.length ? sistemasTallaExterno : [TALLA_UNICA]);
    const [sistemaActual, setSistemaActual] = useState(() => (sistemasTallaExterno?.length ? sistemasTallaExterno[0] : TALLA_UNICA));
    const [tallasDisponibles, setTallasDisponibles] = useState(() => normalizeTallas(sistemasTallaExterno?.length ? (sistemasTallaExterno[0].tallas ?? []) : TALLA_UNICA.tallas));
    const [loadingSistemas, setLoadingSistemas] = useState(false);

    const [tallasSeleccionadas, setTallas] = useState([]);
    const [coloresSeleccionados, setColores] = useState([]);
    const [stockMatrix, setMatrix] = useState({});

    const [showCustomTalla, setShowCT] = useState(false);
    const [customTalla, setCT] = useState("");
    const [colorInput, setCI] = useState("");

    // Ref para acceder al estado actual en emit sin re-suscribir effects
    const stateRef = useRef({});
    stateRef.current = { tieneVariantes, tallasSeleccionadas, coloresSeleccionados, stockMatrix, sistemaActual };

    const emit = (tallas, colores, matrix, sistemaId, tieneVar) => {
        const variantes = tieneVar ? buildVariantes(tallas, colores, matrix) : [];
        setVariantes?.(variantes);
        onVariantesChange?.({ variantes, tieneVariantes: tieneVar, sistemaTallaId: tieneVar ? (sistemaId ?? null) : null });
    };

    // Cuando llegan sistemas externos (empresa-wide) y no hay categoría seleccionada, usarlos
    useEffect(() => {
        if (!sistemasTallaExterno?.length) return
        // Solo actualizar si aún estamos con el fallback TALLA_UNICA
        setSistemas(prev => (prev.length === 1 && prev[0].id === null) ? sistemasTallaExterno : prev)
        setSistemaActual(prev => prev.id === null ? sistemasTallaExterno[0] : prev)
        setTallasDisponibles(prev => (prev.length === 1 && prev[0] === 'Único')
            ? normalizeTallas(sistemasTallaExterno[0].tallas ?? [])
            : prev
        )
    }, [sistemasTallaExterno]) // eslint-disable-line react-hooks/exhaustive-deps

    // Cargar sistemas por categoría cuando el usuario elige una
    useEffect(() => {
        setTallas([]);
        setMatrix({});
        setShowCT(false);

        if (!categoriaId) {
            // Volver a los sistemas externos si existen, si no TALLA_UNICA
            const base = sistemasTallaExterno?.length ? sistemasTallaExterno : [TALLA_UNICA]
            setSistemas(base);
            const primero = base[0]
            setSistemaActual(primero);
            setTallasDisponibles(normalizeTallas(primero.tallas ?? []));
            return;
        }

        setLoadingSistemas(true);
        inventarioService.getSistemasTalla(categoriaId).then(data => {
            // Si la categoría tiene sistemas propios úsalos; si no, usar empresa-wide o TALLA_UNICA
            const fallback = sistemasTallaExterno?.length ? sistemasTallaExterno : [TALLA_UNICA]
            const list = data.length > 0 ? data : fallback;
            setSistemas(list);
            const primero = list[0];
            setSistemaActual(primero);
            const tallas = normalizeTallas(primero.tallas ?? []);
            setTallasDisponibles(tallas);
            const { tieneVariantes: tv, coloresSeleccionados: cs } = stateRef.current;
            emit([], cs, {}, primero.id ?? null, tv);
        }).finally(() => setLoadingSistemas(false));
    }, [categoriaId]); // eslint-disable-line react-hooks/exhaustive-deps

    const handleTieneVariantes = (v) => {
        setTieneVariantes(v);
        const { tallasSeleccionadas: ts, coloresSeleccionados: cs, stockMatrix: sm, sistemaActual: sa } = stateRef.current;
        emit(ts, cs, sm, sa?.id ?? null, v);
    };

    const handleSistemaChange = (id) => {
        // id viene directo del SearchableSelect (número o null)
        const sistema = sistemas.find(s => s.id === id) ?? sistemas[0];
        if (!sistema) return;
        setSistemaActual(sistema);
        const tallas = normalizeTallas(sistema.tallas ?? []);
        setTallasDisponibles(tallas);
        setTallas([]);
        setMatrix({});
        const { tieneVariantes: tv, coloresSeleccionados: cs } = stateRef.current;
        emit([], cs, {}, sistema.id ?? null, tv);
    };

    const toggleTalla = (talla) => {
        const next = tallasSeleccionadas.includes(talla)
            ? tallasSeleccionadas.filter(x => x !== talla)
            : [...tallasSeleccionadas, talla];
        setTallas(next);
        const { tieneVariantes: tv, coloresSeleccionados: cs, stockMatrix: sm, sistemaActual: sa } = stateRef.current;
        emit(next, cs, sm, sa?.id ?? null, tv);
    };

    const addCustomTalla = () => {
        const talla = customTalla.trim();
        if (talla && !tallasSeleccionadas.includes(talla)) {
            const next = [...tallasSeleccionadas, talla];
            setTallas(next);
            const { tieneVariantes: tv, coloresSeleccionados: cs, stockMatrix: sm, sistemaActual: sa } = stateRef.current;
            emit(next, cs, sm, sa?.id ?? null, tv);
        }
        setCT("");
        setShowCT(false);
    };

    const toggleColor = (color) => {
        const next = coloresSeleccionados.includes(color)
            ? coloresSeleccionados.filter(x => x !== color)
            : [...coloresSeleccionados, color];
        setColores(next);
        const { tieneVariantes: tv, tallasSeleccionadas: ts, stockMatrix: sm, sistemaActual: sa } = stateRef.current;
        emit(ts, next, sm, sa?.id ?? null, tv);
    };

    const addCustomColor = () => {
        const color = colorInput.trim();
        if (color && !coloresSeleccionados.some(x => x.toLowerCase() === color.toLowerCase())) {
            const next = [...coloresSeleccionados, color];
            setColores(next);
            const { tieneVariantes: tv, tallasSeleccionadas: ts, stockMatrix: sm, sistemaActual: sa } = stateRef.current;
            emit(ts, next, sm, sa?.id ?? null, tv);
        }
        setCI("");
    };

    const updateStock = (key, value) => {
        const next = { ...stockMatrix, [key]: value };
        setMatrix(next);
        const { tieneVariantes: tv, tallasSeleccionadas: ts, coloresSeleccionados: cs, sistemaActual: sa } = stateRef.current;
        emit(ts, cs, next, sa?.id ?? null, tv);
    };

    const hasTallas = tallasSeleccionadas.length > 0;
    const hasColores = coloresSeleccionados.length > 0;
    const showMatrix = tieneVariantes && (hasTallas || hasColores);
    const variantes = showMatrix ? buildVariantes(tallasSeleccionadas, coloresSeleccionados, stockMatrix) : [];
    const totalStock = variantes.reduce((t, v) => t + (Number(v.stock_inicial) || 0), 0);
    const customTallas = tallasSeleccionadas.filter(t => !tallasDisponibles.includes(t));
    const customColors = coloresSeleccionados.filter(c => !COLORES_BASE.includes(c));

    return (
        <div className="rounded-xl border border-[#1F2F57]/[0.08] bg-[#F8FAFD]/70 p-4 sm:p-5 space-y-5">
            <div className="flex items-center justify-between gap-4">
                <div>
                    <p className="text-[13px] font-semibold" style={{ color: "#1F2F57" }}>
                        ¿Tiene variantes?
                    </p>
                    <p className="mt-0.5 text-[11px]" style={{ color: "rgba(31,47,87,0.5)" }}>
                        {tieneVariantes
                            ? "Configura tallas y colores disponibles"
                            : "Producto estándar sin variantes"}
                    </p>
                </div>
                <Toggle value={tieneVariantes} onChange={handleTieneVariantes} />
            </div>

            {tieneVariantes && (
                <>
                    <div className="h-px bg-[#1F2F57]/[0.07]" />

                    <section className="space-y-2.5">
                        <label
                            className="text-[11px] font-bold uppercase tracking-[0.10em] text-[#1F2F57]/55"
                        >
                            Sistema de tallas
                        </label>
                        {loadingSistemas ? (
                            <div className="h-11 animate-pulse rounded-lg bg-[#1F2F57]/[0.06]" />
                        ) : (
                            <SearchableSelect
                                value={sistemaActual?.id ?? null}
                                onChange={handleSistemaChange}
                                options={sistemas.map(s => ({ ...s, id: s.id ?? null }))}
                                labelKey="nombre"
                                valueKey="id"
                                placeholder="Selecciona un sistema de tallas"
                            />
                        )}
                    </section>

                    <div className="h-px bg-[#1F2F57]/[0.07]" />

                    <section className="space-y-3">
                        <div className="flex items-center justify-between">
                            <label className="text-[11px] font-bold uppercase tracking-[0.10em] text-[#1F2F57]/55">
                                Tallas
                            </label>
                            {hasTallas && (
                                <span className="rounded-md bg-[#3960A9]/[0.07] px-2 py-0.5 text-[10px] font-semibold text-[#3960A9]">
                                    {tallasSeleccionadas.length} seleccionadas
                                </span>
                            )}
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {tallasDisponibles.map(talla => {
                                const selected = tallasSeleccionadas.includes(talla);
                                return (
                                    <button
                                        key={talla}
                                        type="button"
                                        onClick={() => toggleTalla(talla)}
                                        className={`flex h-9 min-w-[43px] items-center justify-center rounded-[9px] px-3 text-[12px] font-semibold transition-all duration-200 focus-visible:outline-none ${
                                            selected ? "text-white shadow-sm" : "bg-white text-[#1F2F57]/70"
                                        }`}
                                        style={selected
                                            ? { background: "#1F2F57", border: "1px solid #3960A9" }
                                            : { border: "1px solid rgba(31,47,87,0.12)" }
                                        }
                                    >
                                        {talla}
                                    </button>
                                );
                            })}

                            {customTallas.map(talla => (
                                <button
                                    key={talla}
                                    type="button"
                                    onClick={() => toggleTalla(talla)}
                                    className="flex h-9 items-center gap-2 rounded-[9px] px-3 text-[12px] font-semibold text-white transition-all"
                                    style={{ background: "#3960A9", border: "1px solid #3960A9" }}
                                >
                                    {talla}
                                    <X size={12} />
                                </button>
                            ))}

                            {!showCustomTalla ? (
                                <button
                                    type="button"
                                    onClick={() => setShowCT(true)}
                                    className="flex h-9 items-center gap-1.5 rounded-[9px] border border-dashed border-[#3960A9]/35 bg-white px-3 text-[12px] font-semibold text-[#3960A9] transition-all hover:border-[#3960A9]/65 hover:bg-[#3960A9]/[0.04]"
                                >
                                    <Plus size={13} />
                                    Otra
                                </button>
                            ) : (
                                <div className="flex items-center gap-1.5">
                                    <input
                                        autoFocus
                                        value={customTalla}
                                        onChange={e => setCT(e.target.value)}
                                        onKeyDown={e => {
                                            if (e.key === "Enter") { e.preventDefault(); addCustomTalla(); }
                                            if (e.key === "Escape") { setShowCT(false); setCT(""); }
                                        }}
                                        placeholder="Ej. 44"
                                        className={`${inputBase} h-9 w-[75px] px-2 text-center`}
                                    />
                                    <button type="button" onClick={addCustomTalla}
                                        className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-[#3960A9] text-white hover:bg-[#315393]">
                                        <Check size={15} />
                                    </button>
                                    <button type="button" onClick={() => { setShowCT(false); setCT(""); }}
                                        className="flex h-9 w-9 items-center justify-center rounded-[9px] text-[#1F2F57]/45 hover:bg-[#1F2F57]/[0.05]">
                                        <X size={15} />
                                    </button>
                                </div>
                            )}
                        </div>
                    </section>

                    <div className="h-px bg-[#1F2F57]/[0.07]" />

                    {/* ── Colores ── */}
                    <section className="space-y-3">
                        <div className="flex items-center justify-between">
                            <label className="text-[11px] font-bold uppercase tracking-[0.10em] text-[#1F2F57]/55">
                                Colores
                            </label>
                            {hasColores && (
                                <span className="rounded-md bg-[#3960A9]/[0.07] px-2 py-0.5 text-[10px] font-semibold text-[#3960A9]">
                                    {coloresSeleccionados.length} seleccionados
                                </span>
                            )}
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {COLORES_BASE.map(color => {
                                const selected = coloresSeleccionados.includes(color);
                                return (
                                    <button
                                        key={color}
                                        type="button"
                                        onClick={() => toggleColor(color)}
                                        className={`flex h-9 items-center gap-2 rounded-full px-3 text-[12px] font-semibold transition-all duration-200 focus-visible:outline-none ${
                                            selected ? "text-white shadow-sm" : "bg-white text-[#1F2F57]/70"
                                        }`}
                                        style={selected
                                            ? { background: "#3960A9", border: "1px solid #3960A9" }
                                            : { border: "1px solid rgba(31,47,87,0.12)" }
                                        }
                                    >
                                        <span
                                            className="h-3.5 w-3.5 shrink-0 rounded-full border"
                                            style={{
                                                background: COLOR_HEX[color] ?? "#94A3B8",
                                                borderColor: selected ? "rgba(255,255,255,0.45)" : "rgba(31,47,87,0.12)",
                                            }}
                                        />
                                        {color}
                                        {selected && <Check size={12} strokeWidth={2.5} />}
                                    </button>
                                );
                            })}

                            {customColors.map(color => (
                                <button
                                    key={color}
                                    type="button"
                                    onClick={() => toggleColor(color)}
                                    className="flex h-9 items-center gap-2 rounded-full px-3 text-[12px] font-semibold text-white"
                                    style={{ background: "#3960A9", border: "1px solid #3960A9" }}
                                >
                                    <span className="h-3.5 w-3.5 rounded-full border border-white/40" style={{ background: "#94A3B8" }} />
                                    {color}
                                    <X size={12} />
                                </button>
                            ))}

                            <div className="flex items-center gap-1.5">
                                <input
                                    value={colorInput}
                                    onChange={e => setCI(e.target.value)}
                                    onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); addCustomColor(); } }}
                                    placeholder="+ Agregar color"
                                    className={`${inputBase} h-9 w-36 rounded-full border-dashed px-3`}
                                />
                                {colorInput.trim() && (
                                    <button type="button" onClick={addCustomColor}
                                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3960A9] text-white hover:bg-[#315393]">
                                        <Plus size={15} />
                                    </button>
                                )}
                            </div>
                        </div>
                    </section>

                    {showMatrix && (
                        <>
                            <div className="h-px bg-[#1F2F57]/[0.07]" />
                            <section className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <div className="flex items-center gap-2">
                                        <Layers3 size={15} strokeWidth={1.8} className="text-[#3960A9]" />
                                        <h3 className="text-[11px] font-bold uppercase tracking-[0.10em] text-[#1F2F57]/65">
                                            Stock por combinación
                                        </h3>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="rounded-md border border-[#3960A9]/[0.10] bg-[#3960A9]/[0.05] px-2.5 py-1 text-[11px] font-semibold text-[#3960A9]">
                                            {variantes.length} variantes
                                        </span>
                                        <span className="flex items-center gap-1.5 rounded-md border border-[#1EB3B2]/[0.15] bg-[#1EB3B2]/[0.07] px-2.5 py-1 text-[11px] font-bold text-[#168B89]">
                                            <Package size={12} />
                                            {totalStock} unid.
                                        </span>
                                    </div>
                                </div>

                                <div className="overflow-x-auto rounded-xl border border-[#1F2F57]/[0.10] bg-white">
                                    <table className="w-full border-collapse text-[12px]">
                                        <thead>
                                            <tr className="border-b border-[#1F2F57]/[0.08] bg-[#F3F6FB]">
                                                <th className="min-w-[110px] px-3 py-3 text-left text-[11px] font-bold text-[#1F2F57]/60">
                                                    {hasColores && hasTallas ? "Color / Talla" : hasColores ? "Color" : "Variante"}
                                                </th>
                                                {(hasTallas ? tallasSeleccionadas : [""]).map(talla => (
                                                    <th key={talla || "__notalla"} className="min-w-[68px] px-2 py-3 text-center text-[11px] font-bold text-[#1F2F57]">
                                                        {talla || "Cant."}
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {(hasColores ? coloresSeleccionados : [""]).map((color, idx) => (
                                                <tr key={color || "__nocolor"} className={`transition-colors hover:bg-[#3960A9]/[0.025] ${idx > 0 ? "border-t border-[#1F2F57]/[0.06]" : ""}`}>
                                                    <td className="px-3 py-2.5 font-semibold text-[#1F2F57]">
                                                        {color ? (
                                                            <div className="flex items-center gap-2 whitespace-nowrap">
                                                                <span className="h-3 w-3 shrink-0 rounded-full border border-[#1F2F57]/10" style={{ background: COLOR_HEX[color] ?? "#94A3B8" }} />
                                                                {color}
                                                            </div>
                                                        ) : (
                                                            <span className="text-[#1F2F57]/35">—</span>
                                                        )}
                                                    </td>
                                                    {(hasTallas ? tallasSeleccionadas : [""]).map(talla => {
                                                        const key = matrixKey(color, talla);
                                                        return (
                                                            <td key={talla || "__notalla"} className="px-2 py-2 text-center">
                                                                <input
                                                                    type="number" min="0" step="1" inputMode="numeric"
                                                                    value={stockMatrix[key] ?? ""}
                                                                    onChange={e => updateStock(key, e.target.value)}
                                                                    placeholder="0"
                                                                    className={`${inputBase} h-9 w-[58px] px-1 text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
                                                                />
                                                            </td>
                                                        );
                                                    })}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                <p className="text-[11px] leading-relaxed text-[#1F2F57]/45">
                                    Ingresa las unidades disponibles para cada combinación. Puedes dejar el stock en cero y actualizarlo después.
                                </p>
                            </section>
                        </>
                    )}
                </>
            )}
        </div>
    );
}
