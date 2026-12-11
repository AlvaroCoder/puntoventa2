import { ArrowRight, Lock, TrendingUp, TriangleAlert } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

const MODULES = [
  {
    key: "inventario",
    title: "Inventario",
    sub: "Productos y stock por talla",
    img: "/assets/Iconos/icon-inventario.png",
    chips: ["Productos", "Ingresar stock", "Reportes"],
    badge: null,
  },
  {
    key: "venta",
    title: "Punto de venta",
    sub: "Cajas, ventas y clientes",
    img: "/assets/Iconos/icon-punto-venta.png",
    chips: ["Vender", "Cajas", "Créditos"],
    badge: null,
  },
  {
    key: "logistica",
    title: "Logística",
    sub: "Compras y mercadería que llega",
    img: "/assets/Iconos/icon-logistica.png",
    chips: ["Órdenes de compra", "Recibir"],
    badge: null,
  },
  {
    key: "personal",
    title: "Personal",
    sub: "Empleados, roles y accesos",
    img: "/assets/Iconos/icon-personal.png",
    chips: ["Empleados", "Roles", "Solicitudes"],
    badge: null,
  },
];

export default function AppPreview() {
    const card = { background: '#fff', borderRadius: 16, boxShadow: '0 4px 20px rgba(28, 54, 110, 0.08)', border: '1px solid rgba(227, 233, 243, 0.7)' }
    const kpiIcon = (bg, color)=>({flexShrink : 0, width : 42, height : 42, display : 'grid', placeItems : 'center', borderRadius : 11, background : bg, color})
  return (
    <div
      className="rounded-t-2xl overflow-hidden"
      style={{
        boxShadow: "0 -8px 60px rgba(30,179,178,0.14)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderBottom: "none",
      }}
    >
      <div className="[zoom:0.8] sm:[zoom:0.75] lg:[zoom:0.65]">
        <div
          style={{
            background:
              "linear-gradient(180deg,#e9eff8 0%,#eef2f9 60%,#f1f4fa 100%)",
            fontFamily: '"Inter","Segoe UI",system-ui,sans-serif',
            color: "#12224a",
            WebkitFontSmoothing: "antialiased",
          }}
        >
          <header
            className="h-[60px] sm:h-[70px] px-4 sm:px-6 flex flex-row justify-between items-center gap-4 sm:gap-5"
            style={{
              background: "#14295a",
              color: "#fff",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Image
                src="https://res.cloudinary.com/uu5mvjaq/image/upload/v1797010858/positivo.png"
                width={32}
                height={32}
                alt="Logo Punto de Venta"
              />
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                }}
              >
                Punto de Venta{" "}
                <strong style={{ color: "#2ed3d3", fontWeight: 700 }}>
                  360
                </strong>
              </span>
            </div>

            <div
              className="hidden md:flex flex-1 max-w-[800px]"
              style={{
                height: 40,
                alignItems: "center",
                gap: 10,
                padding: "0 16px",
                borderRadius: 11,
                background: "#fff",
                color: "#6b7590",
                fontSize: 13,
                boxShadow: "0 2px 10px rgba(0,0,0,0.12)",
              }}
            >
              <svg
                width={15}
                height={15}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <span className="flex-1">Buscar funcionalidad...</span>
              <div style={{ display: "flex", gap: 5 }}>
                {["⌘", "K"].map((k) => (
                  <kbd
                    key={k}
                    style={{
                      minWidth: 20,
                      height: 20,
                      display: "grid",
                      placeItems: "center",
                      fontSize: 10,
                      color: "#8a93a8",
                      border: "1px solid #dfe4ee",
                      borderRadius: 4,
                      background: "#f7f9fc",
                      fontFamily: "inherit",
                    }}
                  >
                    {k}
                  </kbd>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  position: "relative",
                  width: 36,
                  height: 36,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <svg
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  strokeWidth={2}
                  strokeLinecap="round"
                >
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                </svg>
                <span
                  style={{
                    position: "absolute",
                    top: 6,
                    right: 6,
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: "#ff8a1f",
                    border: "2px solid #14295a",
                  }}
                />
              </div>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  background: "#1b3570",
                  border: "1px solid rgba(255,255,255,0.15)",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                AFP
              </div>
            </div>
          </header>

          {/* ── Main ── */}
          <div className="px-4 pt-5 pb-6 sm:px-8 sm:pt-7 sm:pb-9">
            {/* Page header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 16,
                flexWrap: "wrap",
                marginBottom: 10,
              }}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                  <h1
                    className="text-[24px] sm:text-[30px]"
                    style={{
                      margin: 0,
                      fontWeight: 800,
                      color: "#12224a",
                    }}
                  >
                    Bienvenido, otra vez
                  </h1>
                  <span
                    style={{
                      padding: "4px 12px",
                      fontSize: 12,
                      fontWeight: 600,
                      border: "1.5px solid #c9d2e3",
                      borderRadius: 999,
                      background: "rgba(255,255,255,0.65)",
                    }}
                  >
                    Usuario
                  </span>
                </div>
                <p
                  className="flex flex-wrap"
                  style={{
                    margin: 0,
                    alignItems: "center",
                    gap: 7,
                    fontSize: 13,
                    color: "#5f6b85",
                  }}
                >
                  Miércoles 9 de diciembre
                  <span style={{ color: "#9aa4b8" }}>·</span>
                  <span
                    style={{
                      fontWeight: 600,
                      color: "#0fa3a3",
                      display: "flex",
                      alignItems: "center",
                      gap: 3,
                    }}
                  >
                    Tienda Principal
                    <svg
                      width={13}
                      height={13}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  style={{
                    height: 42,
                    padding: "0 16px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 7,
                    borderRadius: 11,
                    fontSize: 13,
                    fontWeight: 700,
                    background: "#fff",
                    border: "1px solid #e3e9f3",
                    boxShadow: "0 2px 8px rgba(28,54,110,0.08)",
                    color: "#12224a",
                    cursor: "default",
                  }}
                >
                  <svg
                    width={15}
                    height={15}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Nuevo producto
                </button>
                <button
                  style={{
                    height: 44,
                    padding: "0 16px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    borderRadius: 11,
                    fontSize: 13,
                    fontWeight: 700,
                    background: "#14295a",
                    color: "#fff",
                    boxShadow: "0 6px 18px rgba(20,41,90,0.28)",
                    cursor: "default",
                  }}
                >
                  <svg
                    width={16}
                    height={16}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <circle cx="9" cy="20" r="1.4" />
                    <circle cx="18" cy="20" r="1.4" />
                    <path d="M2.5 3h2.6l2.4 11.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L21.5 7H6" />
                  </svg>
                  Ir a vender
                  <span
                    style={{
                      padding: "2px 6px",
                      fontSize: 10,
                      fontWeight: 600,
                      borderRadius: 5,
                      background: "rgba(255,255,255,0.14)",
                      border: "1px solid rgba(255,255,255,0.22)",
                    }}
                  >
                    F2
                  </span>
                </button>
              </div>
            </div>

            <div className="w-full flex flex-row items-center py-2 ">
              <p
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: "#5d6986",
                  textTransform: "uppercase",
                }}
              >
                Hoy en tu tienda
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-8">
              {/* Ventas */}
              <div
                style={{
                  ...card,
                }}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-4 sm:py-4 sm:pl-0 sm:pr-4"
              >
                <section className="p-3 sm:p-4 bg-azulClaro/10 rounded-xl sm:ml-4">
                  <TrendingUp />
                </section>
                <div className="flex-1 flex flex-col items-start">
                  <span style={{ fontSize: 14, color: "#5f6b85" }}>
                    Ventas de hoy
                  </span>
                  <strong
                    className="text-[20px] sm:text-[25px]"
                    style={{
                      display: "block",
                      fontWeight: 800,
                      letterSpacing: "-0.01em",
                      color: "#12224a",
                      lineHeight: 1.1,
                      marginTop: 2,
                    }}
                  >
                    S/ 12,840.00
                  </strong>
                  <span
                    style={{ fontSize: 14, color: "#12a150", fontWeight: 700 }}
                  >
                    ▲ +8.4% vs ayer
                  </span>
                </div>
              </div>

              {/* Caja */}
              <div
                style={{
                  ...card,
                }}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-4 sm:py-4 sm:pl-0 sm:pr-4"
              >
                <div className="sm:ml-4 p-3 sm:p-4 rounded-xl flex items-center justify-center bg-[#e5f7f6] text-[#12a5a2]">
                  <Lock />
                </div>
                <div className="flex-1 flex flex-col items-start">
                  <span style={{ fontSize: 14, color: "#5f6b85" }}>
                    Caja - Tienda PIPO
                  </span>

                  <strong
                    className="text-[20px] sm:text-[25px]"
                    style={{
                      display: "block",
                      fontWeight: 800,
                      letterSpacing: "-0.01em",
                      color: "#12224a",
                      lineHeight: 1.1,
                      marginTop: 2,
                    }}
                  >
                    S/ 3,250.00
                  </strong>
                  <span
                    style={{ fontSize: 14, color: "#12a150", fontWeight: 700 }}
                  >
                    Efectivo
                  </span>
                </div>
              </div>

              {/* Por reponer */}
              <div
                style={{
                  ...card,
                }}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-4 sm:py-4 sm:pl-0 sm:pr-4"
              >
                <div className="sm:ml-4 p-3 sm:p-4 rounded-xl flex items-center justify-center bg-[#fff1e6] text-[#f06a0f]">
                  <TriangleAlert />
                </div>
                <div className="flex-1 flex flex-col items-start">
                  <span style={{ fontSize: 14, color: "#5f6b85" }}>
                    Por reponer
                  </span>
                  <strong
                    className="text-[20px] sm:text-[25px]"
                    style={{
                      display: "block",
                      fontWeight: 800,
                      letterSpacing: "-0.01em",
                      color: "#12224a",
                      lineHeight: 1.1,
                      marginTop: 2,
                    }}
                  >
                    15 productos
                  </strong>
                  <span
                    style={{ fontSize: 14, color: "#12a150", fontWeight: 700 }}
                  >
                    Stock bajo
                  </span>
                </div>
              </div>

              {/* SUNAT */}
              <div
                style={{
                  ...card,
                }}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-4 sm:py-4 sm:pl-0 sm:pr-4"
              >
                <div className="sm:ml-4 p-3 sm:p-4 rounded-xl flex items-center justify-center bg-[#fdecee] text-[#e0313f]">
                  <TriangleAlert />
                </div>
                <div className="flex-1 flex flex-col items-start">
                  <span style={{ fontSize: 14, color: "#5f6b85" }}>SUNAT</span>
                  <strong
                    className="text-[20px] sm:text-[25px]"
                    style={{
                      display: "block",
                      fontWeight: 800,
                      letterSpacing: "-0.01em",
                      color: "#12224a",
                      lineHeight: 1.1,
                      marginTop: 2,
                    }}
                  >
                    2 alertas
                  </strong>
                  <span style={{ fontSize: 11, color: "#5f6b85" }}>
                    Ventas sin emitir
                  </span>
                </div>
              </div>
            </div>

            {/* Módulos */}
            <div className="w-full flex flex-row items-center py-2 mb-2 ">
              <h2
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: "#12224a",
                }}
              >
                ¿Qué quieres hacer hoy?
              </h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-7">
              {MODULES.map((m) => (
                <div key={m.key} style={{ ...card, overflow: "hidden" }}>
                  <div
                    className="min-h-[100px] sm:min-h-[120px] pt-8 px-3.5 pb-3.5 sm:px-[18px] sm:pb-4"
                    style={{
                      position: "relative",
                      display: "flex",
                      alignItems: "flex-end",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #edf1f7",
                    }}
                  >
                    <div className="flex-1 flex flex-col items-start">
                      <h3
                        className="text-[17px] sm:text-[20px]"
                        style={{
                          fontWeight: 700,
                          color: "#12224a",
                        }}
                      >
                        {m.title}
                      </h3>
                      <p style={{ margin: 0, fontSize: 12, color: "#5f6b85" }}>
                        {m.sub}
                      </p>
                    </div>
                    <img
                      src={m.img}
                      alt=""
                      className="hidden sm:block"
                      style={{
                        width: 90,
                        height: 76,
                        objectFit: "contain",
                        marginBottom: -6,
                        mixBlendMode: "multiply",
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        color: "#5d6986",
                      }}
                    >
                      <ArrowRight/>
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 px-3.5 py-3 sm:px-[18px] sm:py-3.5">
                    {m.chips.map((c) => (
                      <span
                        key={c}
                        style={{
                          position: "relative",
                          height: 29,
                          padding: "0 11px",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#1c3a8a",
                          border: "1px solid #dbe2ee",
                          borderRadius: 999,
                          background: "#fff",
                        }}
                      >
                        {c}
                        {m.badge === c && (
                          <span
                            style={{
                              minWidth: 17,
                              height: 17,
                              padding: "0 4px",
                              display: "grid",
                              placeItems: "center",
                              fontSize: 10,
                              fontWeight: 700,
                              color: "#fff",
                              background: "#e0222f",
                              borderRadius: 999,
                            }}
                          >
                            2
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Footer links */}
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {[
                {
                  path: (
                    <>
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                    </>
                  ),
                  label: "Configuración",
                },
                {
                  path: (
                    <>
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <path d="M2 10h20" />
                    </>
                  ),
                  label: "Mi plan",
                },
                {
                  path: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
                  label: "Ayuda por WhatsApp",
                },
              ].map((x) => (
                <span
                  key={x.label}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 11,
                    color: "#1f4fb8",
                    fontWeight: 600,
                  }}
                >
                  <svg
                    width={14}
                    height={14}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {x.path}
                  </svg>
                  {x.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};