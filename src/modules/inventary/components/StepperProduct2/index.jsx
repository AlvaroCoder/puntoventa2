"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Calendar,
  Plus,
  RefreshCcw,
  Warehouse,
  FileText,
  Package,
  Tag,
  BarChart3,
  Layers3,
  ShoppingBag,
} from "lucide-react";

import Field from "@/shared/components/Field";
import InputMoney from "@/shared/components/InputMoney";
import SearchableSelect from "@/shared/components/Selectables/SearchableSelect";
import SwitcherLoader from "@/shared/components/SwitcherLoader";
import Info from "@/shared/components/Info";
import { IconInput } from "@/shared/components/IconInput";

import { useStepper2 } from "./useStepper2";
import SeccionVariantes from "../SeccionVariantesProductos";
import ConfigAvanzada from "../ConfigAvanzada";
import PanelProductos from "../PanelProductos";
import ImageUpload from "../ImageUpload";
import FieldLegend from "../FieldLegend";
import Title2 from "@/shared/components/Title2";
import CustomSelect from "@/shared/components/Selectables/CustomSelect";

const NAVY = "#1F2F57";
const BLUE = "#3960A9";

export default function StepperProduct2({
  almacenSeleccionado,
  handlePayload,
  onConfirmar,
}) {
  const [imagen, setImagen] = useState(null);
  const pathname = usePathname();

  const {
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
  } = useStepper2({ almacenSeleccionado, handlePayload });

  const ordinal = productos.length + 1;
  const fechaRegistro = new Date().toLocaleDateString("es-PE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <section className="mx-auto w-full max-w-[1600px] px-4 py-5 sm:px-6 sm:py-6 xl:px-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div
            className="mb-1 flex items-center gap-2 text-[11px] font-semibold"
            style={{ color: BLUE }}
          >
            <ShoppingBag size={13} />
            GESTIÓN DE INVENTARIO
          </div>
          <Title2>Registro de productos</Title2>
          <p
            className="mt-1 text-[12px] leading-relaxed"
            style={{ color: `${NAVY}80` }}
          >
            Completa la información y agrega los productos a tu lote de
            registro.
          </p>
        </div>

        <div
          className="flex items-center gap-2 rounded-[10px] border px-3.5 py-2.5"
          style={{ borderColor: `${BLUE}1F`, background: `${BLUE}0D` }}
        >
          <Package size={17} strokeWidth={1.8} style={{ color: BLUE }} />
          <div className="flex flex-col">
            <span
              className="text-[10px] font-medium"
              style={{ color: `${NAVY}80` }}
            >
              Productos en lote
            </span>
            <span
              className="text-[15px] font-extrabold leading-tight"
              style={{ color: BLUE }}
            >
              {productos.length}
            </span>
          </div>
        </div>
      </div>

      <div
        className="mb-5 rounded-xl border bg-white px-5 py-4 shadow-sm"
        style={{ borderColor: `${NAVY}17` }}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-0">
          <div className="flex-1 min-w-0">
            <Info
              icon={<Warehouse />}
              label="Almacén"
              value={almacenSeleccionado?.nombre ?? "—"}
              sub={almacenSeleccionado?.codigo}
            />
          </div>

          <div
            className="flex-1 min-w-0 sm:border-l sm:pl-5"
            style={{ borderColor: `${NAVY}14` }}
          >
            <Info
              icon={<Calendar />}
              label="Fecha de registro"
              value={fechaRegistro}
            />
          </div>

          {/* Referencia del lote */}
          <div
            className="flex-1 min-w-0 sm:border-l sm:pl-5"
            style={{ borderColor: `${NAVY}14` }}
          >
            <p
              className="mb-1.5 text-[10px] font-semibold uppercase tracking-widest"
              style={{ color: `${NAVY}73` }}
            >
              Referencia del lote
            </p>
            <div className="relative">
              <FileText
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: `${BLUE}99` }}
              />
              <input
                value={reference}
                placeholder="LOTE 2026-001"
                onChange={(e) => setReference(e.target.value)}
                onBlur={() => {
                  if (!reference.trim()) setReference("LOTE-20260922-001");
                }}
                className="h-10 w-full rounded-lg border pl-8 pr-3 text-sm outline-none transition-shadow focus:shadow-sm"
                style={{
                  borderColor: `${NAVY}33`,
                  color: NAVY,
                  background: "#fff",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div
        className="grid w-full items-start gap-5"
        style={{ gridTemplateColumns: "minmax(0,1fr) 360px" }}
      >
        {/* ── Formulario ── */}
        <div className="min-w-0">
          <div
            className="overflow-hidden rounded-xl border bg-white shadow-sm"
            style={{ borderColor: `${NAVY}17` }}
          >
            {/* Card header */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-6"
              style={{ borderColor: `${NAVY}12`, background: "#F8FAFC" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] border"
                  style={{
                    borderColor: `${BLUE}14`,
                    background: `${BLUE}14`,
                  }}
                >
                  <Package
                    size={19}
                    strokeWidth={1.8}
                    style={{ color: BLUE }}
                  />
                </div>
                <div>
                  <h2
                    className="text-[15px] font-extrabold"
                    style={{ color: NAVY }}
                  >
                    Nuevo producto
                  </h2>
                  <p
                    className="mt-0.5 text-[11px]"
                    style={{ color: `${NAVY}73` }}
                  >
                    Producto N.º {ordinal} del lote
                  </p>
                </div>
              </div>

              {productos.length > 0 && (
                <span
                  className="rounded-full border px-3 py-1.5 text-[11px] font-bold"
                  style={{
                    borderColor: `${BLUE}1A`,
                    background: `${BLUE}0F`,
                    color: BLUE,
                  }}
                >
                  {productos.length} agregados
                </span>
              )}
            </div>

            <div className="space-y-7 px-5 py-6 sm:px-6">
              <fieldset className="min-w-0">
                <FieldLegend
                  icon={<Tag />}
                  label="Información básica"
                  description="Datos principales del producto"
                />
                <div className="space-y-4">
                  <Field label="Imagen del producto">
                    <ImageUpload
                      value={imagen}
                      onChange={(v) => {
                        setImagen(v);
                        change("imagen", v?.file ?? null);
                        change("imagen_preview", v?.preview ?? null);
                      }}
                    />
                  </Field>

                  <Field label="Nombre del producto *">
                    <IconInput
                      value={form.nombre}
                      onChange={(e) => handleNombreChange(e.target.value)}
                      placeholder="Ej. Zapatilla Nike Air Force"
                    />
                  </Field>

                  <div className="flex items-end gap-3">
                    <div className="flex-1 min-w-0">
                      <Field label="Código *">
                        <div className="relative">
                          <IconInput
                            value={form.codigo}
                            onChange={(e) => handleCodigoChange(e.target.value)}
                          />
                          {/* Badge de verificación */}
                          {estadoCodigo === 'verificando' && (
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold animate-pulse" style={{ color: 'rgba(31,47,87,0.4)' }}>
                              verificando…
                            </span>
                          )}
                          {estadoCodigo === 'libre' && (
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold" style={{ color: '#198E7B' }}>
                              ✓ Libre
                            </span>
                          )}
                          {estadoCodigo === 'existe' && (
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold" style={{ color: '#D97706' }}>
                              ⚠ Ya existe
                            </span>
                          )}
                        </div>
                      </Field>
                    </div>
                    <button
                      type="button"
                      onClick={() => regenerarCodigo()}
                      className="flex h-11 rounded-lg shrink-0 items-center justify-center gap-2 border px-4 text-[12px] font-semibold transition-all duration-200 hover:opacity-80"
                      style={{
                        borderColor: `${BLUE}40`,
                        background: `${BLUE}0A`,
                        color: BLUE,
                        minWidth: 120,
                      }}
                    >
                      <RefreshCcw size={14} strokeWidth={1.8} />
                      Regenerar
                    </button>
                  </div>

                  {/* Aviso cuando el código ya existe */}
                  {estadoCodigo === 'existe' && (
                    <div
                      className="rounded-xl px-4 py-3 flex items-start gap-3"
                      style={{ background: 'rgba(217,119,6,0.08)', border: '1px solid rgba(217,119,6,0.25)' }}
                    >
                      <span className="text-base shrink-0 mt-0.5">⚠️</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold" style={{ color: '#92400E' }}>
                          Ya existe un producto con este código
                        </p>
                        <p className="text-xs mt-0.5 mb-2" style={{ color: 'rgba(146,64,14,0.7)' }}>
                          ¿Qué quieres hacer al confirmar el lote?
                        </p>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setAccion('RETORNAR')}
                            className="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all"
                            style={accion === 'RETORNAR'
                              ? { background: '#1F2F57', color: '#fff' }
                              : { background: 'rgba(31,47,87,0.07)', color: '#1F2F57', border: '1px solid rgba(31,47,87,0.18)' }}
                          >
                            Mantener existente
                          </button>
                          <button
                            type="button"
                            onClick={() => setAccion('ACTUALIZAR')}
                            className="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all"
                            style={accion === 'ACTUALIZAR'
                              ? { background: '#D97706', color: '#fff' }
                              : { background: 'rgba(217,119,6,0.07)', color: '#92400E', border: '1px solid rgba(217,119,6,0.3)' }}
                          >
                            Actualizar datos
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  <Field label="Categoría *">
                    <SwitcherLoader loading={loading}>
                      <SearchableSelect
                        value={form?.categoria}
                        onChange={(v) => set("categoria", v)}
                        options={categorias}
                        createLabel="Crear categoría"
                        createHref={`/dashboard/inventario/categoria/create?returnTo=${encodeURIComponent(pathname)}`}
                      />
                    </SwitcherLoader>
                  </Field>
                </div>
              </fieldset>

              {/* ── Stock y precio ── */}
              <fieldset className="min-w-0 mt-4">
                <FieldLegend
                  icon={<BarChart3 />}
                  label="Stock y precio"
                  description="Cantidades y valores comerciales"
                />
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field
                      label="Stock inicial"
                      hint={
                        form.tiene_variantes
                          ? "El stock se distribuye entre las variantes"
                          : undefined
                      }
                    >
                      <IconInput
                        type="number"
                        min="0"
                        disabled={form.tiene_variantes}
                        value={
                          form.tiene_variantes ? stock : form.stock_inicial
                        }
                        onChange={(e) =>
                          change("stock_inicial", e.target.value)
                        }
                      />
                    </Field>

                    <Field label="Unidad de medida">
                      <CustomSelect
                        value={form.unidad}
                        onChange={(v) => change("unidad", v)}
                        options={[
                          "Unidad",
                          "Par",
                          "Kg",
                          "Litro",
                          "Docena",
                          "Caja",
                        ]}
                      />
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Precio de venta *">
                      <div
                        ref={priceRef}
                        className={shake ? "animate-shake" : ""}
                      >
                        <InputMoney
                          value={form.precio_venta}
                          onChange={(v) => change("precio_venta", v)}
                          warning={missingPrice}
                        />
                        {missingPrice && (
                          <p
                            className="mt-2 text-[11px] font-medium leading-relaxed"
                            style={{ color: "#C78B22" }}
                          >
                            El precio de venta es obligatorio cuando existe
                            stock inicial.
                          </p>
                        )}
                      </div>
                    </Field>

                    <Field label="Precio de compra (opcional)">
                      <InputMoney
                        value={form.precio_compra}
                        onChange={(v) => change("precio_compra", v)}
                      />
                    </Field>
                  </div>
                </div>
              </fieldset>

              <fieldset className="min-w-0 mt-4">
                <FieldLegend
                  icon={<Layers3 />}
                  label="Tallas y colores"
                  description="Configura las variantes disponibles"
                />
                <SeccionVariantes
                  key={form.codigo}
                  categoriaId={form.categoria}
                  sistemasTallaExterno={sistemasTalla}
                  onVariantesChange={({ variantes, tieneVariantes, sistemaTallaId }) => {
                    change("variantes", variantes);
                    change("tiene_variantes", tieneVariantes);
                    change("sistema_talla_id", sistemaTallaId);
                  }}
                />
              </fieldset>

              <ConfigAvanzada form={form} change={change} />
            </div>

            <div
              className="border-t px-5 py-4 sm:px-6"
              style={{ borderColor: `${NAVY}14`, background: "#F8FAFC" }}
            >
              <button
                type="button"
                onClick={() => {
                  const ok = submit();
                  if (ok) setImagen(null);
                }}
                disabled={!form.nombre.trim() || !form.codigo.trim()}
                title={
                  missingPrice ? "Completa el precio de venta primero" : ""
                }
                className="flex h-[46px] w-full items-center justify-center gap-2.5 rounded-lg px-4 py-2 text-[13px] font-bold text-white shadow-sm transition-all duration-200 active:scale-[0.995] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
                style={{
                  background: NAVY,
                  boxShadow: "0 3px 8px rgba(31,47,87,0.14)",
                }}
                onMouseEnter={(e) => {
                  if (!e.currentTarget.disabled)
                    e.currentTarget.style.background = BLUE;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = NAVY;
                }}
              >
                <Plus size={17} strokeWidth={2} />
                Agregar al lote
              </button>
              <p
                className="mt-2.5 text-center text-[11px]"
                style={{ color: `${NAVY}66` }}
              >
                El producto se añadirá al lote actual.
              </p>
            </div>
          </div>
        </div>

        {/* ── Panel lateral ── */}
        <aside className="min-w-0">
          <div className="xl:sticky xl:top-5">
            <PanelProductos
              products={productos}
              onDelete={deleteProducto}
              onConfirmar={() => {
                confirmar();
                onConfirmar?.();
              }}
            />
          </div>
        </aside>
      </div>
    </section>
  );
}
