'use client'
import React, { useState, useEffect, useRef } from 'react'
import { QrCode, BarChart2, X, Printer, ArrowRight, Loader2, Check, Package } from 'lucide-react'
import { inventarioService } from '../service/inventario.service'

// ─── Helpers ─────────────────────────────────────────────────────────────────
const C = { navy: '#1F2F57', blue: '#3960A9', teal: '#198E7B', texto: 'rgba(31,47,87,0.5)' }

function qrUrl(code, size = 110) {
    return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(code)}&bgcolor=ffffff&color=1F2F57&qzone=1`
}

// Expande una etiqueta del backend en filas individuales (una por variante si aplica)
function expandirEtiquetas(etiquetas) {
    const rows = []
    etiquetas.forEach(e => {
        if (e.tieneVariantes && e.variantes?.length > 0) {
            e.variantes.forEach(v => {
                rows.push({
                    nombre:    e.nombre,
                    subtitulo: [v.talla, v.color].filter(Boolean).join(' · '),
                    codigo:    v.codigoVariante ?? e.codigo,
                    barcode:   v.codigoBarras ?? e.codigoBarras ?? v.codigoVariante ?? e.codigo,
                    precio:    v.precioFinal ?? e.precioVenta,
                })
            })
        } else {
            rows.push({
                nombre:    e.nombre,
                subtitulo: null,
                codigo:    e.codigo,
                barcode:   e.codigoBarras ?? e.codigo,
                precio:    e.precioVenta,
            })
        }
    })
    return rows
}

// ─── Función de impresión en nueva ventana ────────────────────────────────────
function imprimirEtiquetas(rows, tipo) {
    const labelHTML = rows.map((r, i) => {
        const code = r.barcode || r.codigo || `PROD-${i}`
        const content = tipo === 'qr'
            ? `<img src="${qrUrl(code, 90)}" width="90" height="90" style="display:block;margin:0 auto 2mm" />`
            : `<svg id="bc-${i}" style="display:block;width:100%"></svg>`
        return `
            <div class="label">
                <p class="nombre">${r.nombre}</p>
                ${r.subtitulo ? `<p class="sub">${r.subtitulo}</p>` : ''}
                ${content}
                <p class="codigo">${r.codigo ?? ''}</p>
                <p class="precio">S/ ${Number(r.precio ?? 0).toFixed(2)}</p>
            </div>`
    }).join('')

    const barcodeScript = tipo === 'barcode'
        ? `<script src="https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js"></script>
           <script>
             window.onload = function() {
               ${rows.map((r, i) => {
                   const code = r.barcode || r.codigo || 'N/A'
                   return `try{ JsBarcode('#bc-${i}', ${JSON.stringify(code)}, {format:'CODE128',width:1.3,height:36,fontSize:8,margin:2}) }catch(e){}`
               }).join('\n')}
               setTimeout(() => window.print(), 400)
             }
           </script>`
        : `<script>window.onload = () => setTimeout(() => window.print(), 600)</script>`

    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Etiquetas</title>
        <style>
            * { box-sizing: border-box; margin: 0; padding: 0; }
            body { font-family: Arial, sans-serif; background: #fff; }
            .grid { display: flex; flex-wrap: wrap; gap: 3mm; padding: 5mm; }
            .label {
                width: 55mm; min-height: 32mm; border: 0.5px solid #ccc;
                border-radius: 2mm; padding: 2mm 2.5mm;
                display: flex; flex-direction: column; align-items: center;
                page-break-inside: avoid;
            }
            .nombre { font-size: 7.5pt; font-weight: bold; color: #1F2F57; text-align: center; word-break: break-word; max-width: 100%; }
            .sub    { font-size: 6.5pt; color: #666; margin-top: 0.5mm; text-align: center; }
            .codigo { font-size: 6pt; font-family: monospace; color: #555; margin-top: 1mm; }
            .precio { font-size: 8pt; font-weight: bold; color: #1F2F57; margin-top: 0.5mm; }
            @media print { @page { margin: 5mm; } }
        </style>
        </head><body>
        <div class="grid">${labelHTML}</div>
        ${barcodeScript}
        </body></html>`

    const win = window.open('', '_blank', 'width=900,height=700')
    if (!win) return
    win.document.open()
    win.document.write(html)
    win.document.close()
}

// ─── MODAL ────────────────────────────────────────────────────────────────────
export default function EtiquetasModal({ cantidadProductos, idsCreados, onCerrar, onIrInventario }) {
    const [fase,      setFase]      = useState('ask')   // 'ask' | 'loading' | 'preview'
    const [tipo,      setTipo]      = useState(null)    // 'qr' | 'barcode'
    const [etiquetas, setEtiquetas] = useState([])
    const [error,     setError]     = useState(null)

    const rows = expandirEtiquetas(etiquetas)

    const handleSeleccionar = async (tipoElegido) => {
        setTipo(tipoElegido)
        setFase('loading')
        setError(null)
        try {
            const data = await inventarioService.generarEtiquetas(idsCreados)
            setEtiquetas(Array.isArray(data) ? data : [])
            setFase('preview')
        } catch {
            setError('No se pudieron cargar las etiquetas. Intenta de nuevo.')
            setFase('ask')
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(10,15,30,0.55)', backdropFilter: 'blur(3px)' }}
        >
            <div
                className="bg-white rounded-2xl w-full flex flex-col overflow-hidden"
                style={{ maxWidth: 760, maxHeight: '90vh', border: '0.5px solid rgba(31,47,87,0.1)', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}
            >

                {/* ── Header ── */}
                <div
                    className="flex items-center justify-between px-6 py-4 shrink-0"
                    style={{ borderBottom: '0.5px solid rgba(31,47,87,0.08)' }}
                >
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(25,142,123,0.1)' }}>
                            <Package size={15} style={{ color: C.teal }} />
                        </div>
                        <div>
                            <p className="text-sm font-bold" style={{ color: C.navy }}>
                                {fase === 'ask'     && `${cantidadProductos} producto${cantidadProductos !== 1 ? 's' : ''} creado${cantidadProductos !== 1 ? 's' : ''} correctamente`}
                                {fase === 'loading' && 'Generando etiquetas...'}
                                {fase === 'preview' && `${rows.length} etiqueta${rows.length !== 1 ? 's' : ''} listas para imprimir`}
                            </p>
                            <p className="text-xs" style={{ color: C.texto }}>
                                {fase === 'ask'     && '¿Deseas generar etiquetas para estos productos?'}
                                {fase === 'loading' && 'Consultando datos al servidor'}
                                {fase === 'preview' && (tipo === 'qr' ? 'Código QR' : 'Código de barras')}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onCerrar}
                        className="p-2 rounded-lg transition-colors hover:bg-gray-50"
                        style={{ color: C.texto }}
                    >
                        <X size={16} />
                    </button>
                </div>

                {/* ── Fase: ask ── */}
                {fase === 'ask' && (
                    <div className="flex flex-col items-center gap-6 px-8 py-10">

                        {error && (
                            <p className="text-xs px-4 py-2 rounded-lg w-full text-center" style={{ background: 'rgba(239,68,68,0.07)', color: '#DC2626' }}>
                                {error}
                            </p>
                        )}

                        <div className="flex gap-4 w-full justify-center">
                            {/* QR */}
                            <button
                                onClick={() => handleSeleccionar('qr')}
                                className="flex flex-col items-center gap-3 px-8 py-6 rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                                style={{ border: `2px solid ${C.navy}`, background: 'rgba(31,47,87,0.03)', minWidth: 160 }}
                            >
                                <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: C.navy }}>
                                    <QrCode size={28} color="#fff" />
                                </div>
                                <div className="text-center">
                                    <p className="text-sm font-bold" style={{ color: C.navy }}>Código QR</p>
                                    <p className="text-xs mt-0.5" style={{ color: C.texto }}>Escaneable con cámara</p>
                                </div>
                            </button>

                            {/* Barcode */}
                            <button
                                onClick={() => handleSeleccionar('barcode')}
                                className="flex flex-col items-center gap-3 px-8 py-6 rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                                style={{ border: `2px solid ${C.blue}`, background: 'rgba(57,96,169,0.03)', minWidth: 160 }}
                            >
                                <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: C.blue }}>
                                    <BarChart2 size={28} color="#fff" />
                                </div>
                                <div className="text-center">
                                    <p className="text-sm font-bold" style={{ color: C.blue }}>Código de barras</p>
                                    <p className="text-xs mt-0.5" style={{ color: C.texto }}>Para lectoras de barras</p>
                                </div>
                            </button>
                        </div>

                        <button
                            onClick={onIrInventario}
                            className="text-xs font-semibold flex items-center gap-1.5 transition-opacity hover:opacity-70"
                            style={{ color: C.texto }}
                        >
                            No, ir al inventario <ArrowRight size={13} />
                        </button>
                    </div>
                )}

                {/* ── Fase: loading ── */}
                {fase === 'loading' && (
                    <div className="flex flex-col items-center gap-4 py-20">
                        <Loader2 size={32} className="animate-spin" style={{ color: C.teal }} />
                        <p className="text-sm" style={{ color: C.texto }}>Preparando etiquetas...</p>
                    </div>
                )}

                {/* ── Fase: preview ── */}
                {fase === 'preview' && (
                    <>
                        {/* Toggle tipo */}
                        <div
                            className="flex items-center gap-3 px-6 py-3 shrink-0"
                            style={{ borderBottom: '0.5px solid rgba(31,47,87,0.07)', background: 'rgba(31,47,87,0.02)' }}
                        >
                            <span className="text-xs" style={{ color: C.texto }}>Tipo:</span>
                            {[
                                { key: 'qr',      Icon: QrCode,    label: 'QR' },
                                { key: 'barcode', Icon: BarChart2, label: 'Código de barras' },
                            ].map(({ key, Icon, label }) => (
                                <button
                                    key={key}
                                    onClick={() => setTipo(key)}
                                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                                    style={{
                                        background: tipo === key ? C.navy : 'transparent',
                                        color:      tipo === key ? '#fff' : C.texto,
                                        border:     tipo === key ? 'none' : '0.5px solid rgba(31,47,87,0.2)',
                                    }}
                                >
                                    <Icon size={12} /> {label}
                                </button>
                            ))}
                        </div>

                        {/* Grid preview */}
                        <div className="overflow-y-auto flex-1 p-5">
                            <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }}>
                                {rows.map((r, i) => (
                                    <EtiquetaPreview key={i} row={r} tipo={tipo} index={i} />
                                ))}
                            </div>
                        </div>

                        {/* Footer */}
                        <div
                            className="flex items-center justify-between px-6 py-4 shrink-0"
                            style={{ borderTop: '0.5px solid rgba(31,47,87,0.08)' }}
                        >
                            <button
                                onClick={onIrInventario}
                                className="text-xs font-medium px-4 py-2 rounded-lg transition-colors hover:bg-gray-50"
                                style={{ color: C.texto, border: '0.5px solid rgba(31,47,87,0.18)' }}
                            >
                                Ir al inventario
                            </button>
                            <button
                                onClick={() => imprimirEtiquetas(rows, tipo)}
                                className="flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90"
                                style={{ background: C.navy }}
                            >
                                <Printer size={13} />
                                Imprimir etiquetas
                            </button>
                        </div>
                    </>
                )}

            </div>
        </div>
    )
}

// ─── Preview individual de etiqueta ──────────────────────────────────────────
function EtiquetaPreview({ row, tipo, index }) {
    const svgRef = useRef(null)
    const code   = row.barcode || row.codigo || `PROD-${index}`

    // Renderizar barcode en SVG cuando el tipo cambia a barcode
    useEffect(() => {
        if (tipo !== 'barcode' || !svgRef.current) return

        const renderBarcode = () => {
            if (typeof window !== 'undefined' && window.JsBarcode) {
                try {
                    window.JsBarcode(svgRef.current, code, {
                        format: 'CODE128', width: 1.2, height: 32, fontSize: 8, margin: 2,
                        displayValue: false,
                    })
                } catch {}
            }
        }

        if (window.JsBarcode) {
            renderBarcode()
        } else {
            const script = document.createElement('script')
            script.src = 'https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js'
            script.onload = renderBarcode
            document.head.appendChild(script)
        }
    }, [tipo, code])

    return (
        <div
            className="flex flex-col items-center gap-1.5 p-3 rounded-xl"
            style={{ border: '0.5px solid rgba(31,47,87,0.12)', background: '#fff' }}
        >
            <p className="text-[11px] font-semibold text-center leading-tight" style={{ color: C.navy }}>
                {row.nombre}
            </p>
            {row.subtitulo && (
                <p className="text-[10px] text-center" style={{ color: C.texto }}>{row.subtitulo}</p>
            )}

            {tipo === 'qr' ? (
                <img src={qrUrl(code, 80)} width={80} height={80} alt="QR" className="rounded" />
            ) : (
                <svg ref={svgRef} style={{ width: '100%', maxHeight: 36 }} />
            )}

            <p className="text-[10px] font-mono" style={{ color: C.texto }}>{row.codigo}</p>
            <div
                className="px-2 py-0.5 rounded text-[10px] font-bold w-full text-center"
                style={{ background: 'rgba(31,47,87,0.06)', color: C.navy }}
            >
                S/ {Number(row.precio ?? 0).toFixed(2)}
            </div>
        </div>
    )
}
