# Graph Report - puntoventa-frontend  (2026-12-10)

## Corpus Check
- 320 files · ~152,176 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 1, .ico 1, .css 1)

## Summary
- 1348 nodes · 3556 edges · 97 communities (77 shown, 20 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 18 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0d83831a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DialogContent
- Auth & Workers Management
- almacenes/create/page.js
- app/layout.js
- TopBarNavigationDashbord.js
- react
- Project Configuration
- CajaCard.js
- Input
- API Connection Layer
- UI Library Setup
- PageInventary.js
- POS Interface
- caja/create/page.js
- Login & Auth Forms
- Dev Agent Memory
- Shadcn UI Config
- Calendar & Date Picker
- Movement Tables
- Client Tables
- Purchase Orders
- cn
- react-toastify
- Product Quick Add Drawer
- Toast Notifications
- Animated UI Components
- PosRigthPanel.js
- Company & Express API
- productos/index.js
- index.jsx
- next
- images/index.js
- Inventory Data Cards
- reportes/page.js
- ESLint Dependencies
- PageProductoDetalle.js
- lucide-react
- invitar/page.js
- API URL Config
- Build Scripts
- Title
- precios/page.js
- Button
- Client Import Template
- Client History Panel
- Credit History
- Path Aliases
- Next.js Config
- PostCSS Config
- Dev Instructions
- Brand Assets
- Project Readme
- useAuth
- File Icon
- Globe Icon
- Login Right Illustration
- Login Left Illustration
- Window Icon
- PageEditarTrabajador.js
- PageCreateTienda.js
- PageRolesPermisos.js
- tienda/[id]/page.js
- almacen/index.js
- fetchServer
- PageLogistica.js
- dashboard/page.js
- login/page.js
- app/page.js
- StepperProduct1.js
- PageVentas.js
- PageCreditos.js
- tiendas/index.js
- almacenes/[id]/page.js
- PageSemilla.js
- SeccionVariantesProductos.js
- TiendaCard.js
- eslint.config.mjs
- useTrabajadores.js
- Inventary.js
- almacenes/page.js
- PanelProductos.js
- components/SliderClientData.js
- ventas/route.js
- trabajador.service.js
- middleware.js
- categoria/route.js
- producto/route.js
- caja/page.js
- NewProductCard.js
- etiquetas/route.js
- MarketingPanel.js
- logistica.service.js

## God Nodes (most connected - your core abstractions)
1. `react` - 216 edges
2. `lucide-react` - 128 edges
3. `next` - 112 edges
4. `getSession()` - 90 edges
5. `fetchWithAuth()` - 85 edges
6. `fetchServer()` - 73 edges
7. `Button` - 66 edges
8. `cn()` - 57 edges
9. `useAuth()` - 51 edges
10. `react-toastify` - 48 edges

## Surprising Connections (you probably didn't know these)
- `getAlmacenesByTienda()` --calls--> `fetchWithAuth()`  [EXTRACTED]
  src/Connections/almacen/index.js → src/lib/fetchwithAuth.js
- `verCodigoUnion()` --calls--> `fetchWithAuth()`  [EXTRACTED]
  src/Connections/codigos-union/index.js → src/lib/fetchwithAuth.js
- `getMyEmpresa()` --calls--> `fetchWithAuth()`  [EXTRACTED]
  src/Connections/empresa/index.js → src/lib/fetchwithAuth.js
- `getProductosSemilla()` --calls--> `fetchWithAuth()`  [EXTRACTED]
  src/Connections/estandar/index.js → src/lib/fetchwithAuth.js
- `importarProductosEstandar()` --calls--> `fetchWithAuth()`  [EXTRACTED]
  src/Connections/estandar/index.js → src/lib/fetchwithAuth.js

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **PipoApp Agent Conventions (Response, Auth, Design)** — _claude_agents_pipoapp_dev_partner_response_format, _claude_agents_pipoapp_dev_partner_auth_flow, _claude_agents_pipoapp_dev_partner_design_system, _claude_agents_pipoapp_dev_partner_self_verification [EXTRACTED 1.00]
- **PipoApp Backend API Modules (Express + Spring Boot)** — _claude_agent_memory_pipoapp_dev_partner_memory_module_productos, _claude_agent_memory_pipoapp_dev_partner_memory_module_tiendas, _claude_agent_memory_pipoapp_dev_partner_memory_module_almacenes, _claude_agent_memory_pipoapp_dev_partner_memory_module_proveedores, _claude_agent_memory_pipoapp_dev_partner_memory_module_logistica_oc [INFERRED 0.85]

## Communities (97 total, 20 thin omitted)

### Community 0 - "DialogContent"
Cohesion: 0.24
Nodes (18): ModalCatalogoSemilla(), loadSemilla(), ModalImportarExcelInventario(), PREVIEW_MOCK, STEPS, DialogContent, DialogDescription, DialogFooter() (+10 more)

### Community 1 - "Auth & Workers Management"
Cohesion: 0.07
Nodes (42): ForgetPasswordPage(), EmpleadoStepper(), PASSWORD_REQS, SignUpPage(), GridSelectCardRubro(), HorizontalStepper(), STEPS, StepEmpleadoCodigo() (+34 more)

### Community 2 - "almacenes/create/page.js"
Cohesion: 0.21
Nodes (11): GET(), ALMACEN_INITIAL(), AlmacenCard(), BASE_INPUT_STYLE, Field(), generarCodigoAlmacen(), Page(), fetchTiendas() (+3 more)

### Community 3 - "app/layout.js"
Cohesion: 0.17
Nodes (12): @react-oauth/google, geistMono, geistSans, metadata, RootLayout(), GoogleProvider(), COLS, Footer() (+4 more)

### Community 4 - "TopBarNavigationDashbord.js"
Cohesion: 0.22
Nodes (13): Layout(), ButtonDropdownProfile(), getInitials(), NIVEL_LABEL, ALL_ITEMS, CommandPalette(), NIVEL_LABEL, TopBarNavigationDashbord() (+5 more)

### Community 5 - "react"
Cohesion: 0.06
Nodes (5): react, TableClientHistorial(), CardHeader(), CardMetricas(), FieldRow()

### Community 6 - "Project Configuration"
Cohesion: 0.07
Nodes (28): dependencies, class-variance-authority, clsx, @emotion/react, @emotion/styled, framer-motion, jose, jsonwebtoken (+20 more)

### Community 7 - "CajaCard.js"
Cohesion: 0.31
Nodes (9): BASE_SELECT_STYLE, CajaCard(), fetchTrabajadores(), ESTADO_CONFIG, fmt(), InfoRow(), PanelTiendas(), abrirCaja() (+1 more)

### Community 8 - "Input"
Cohesion: 0.23
Nodes (8): generateCodigo(), INITIAL, SliderFormTienda(), DatosOC(), SelectNativo(), TableClientes(), Input, TablaVariantes()

### Community 9 - "API Connection Layer"
Cohesion: 0.14
Nodes (21): getAllCajas(), getCajaById(), getSesionesActivas(), getSesionesByCaja(), getClienteSunat(), createCredito(), getCreditosByCliente(), getCreditosByEmpresa() (+13 more)

### Community 10 - "UI Library Setup"
Cohesion: 0.10
Nodes (19): name, private, version, @emotion/react, @emotion/styled, eslint, eslint-config-next, jose (+11 more)

### Community 11 - "PageInventary.js"
Cohesion: 0.35
Nodes (6): ConfirmDeleteDialog(), Page(), PathCategoryDisplay(), useInventario(), PageInventary(), CheckBox()

### Community 12 - "POS Interface"
Cohesion: 0.18
Nodes (17): fmt(), formatHoraApertura(), PagePOS(), POSContent(), fetchSesionActual(), Page(), getData(), fmt() (+9 more)

### Community 13 - "caja/create/page.js"
Cohesion: 0.29
Nodes (7): BASE_INPUT_STYLE, CreateCajaForm(), Field(), generarCodigo(), MONEDAS, PageCreateCaja(), createCaja()

### Community 14 - "Login & Auth Forms"
Cohesion: 0.16
Nodes (13): FormLogin(), InputPassword(), InputUsername(), actionTypes, addToRemoveQueue(), dispatch(), genId(), listeners (+5 more)

### Community 15 - "Dev Agent Memory"
Cohesion: 0.12
Nodes (14): PipoApp Agent Memory, fetchWithAuth Utility, Formulario Crear Orden de Compra, Formulario Crear Producto, useGenerarCodigo Hook, Módulo Almacenes (Spring Boot port 8085), Módulo Inventario Resumen, Módulo Logística OC (Spring Boot port 8085) (+6 more)

### Community 16 - "Shadcn UI Config"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 17 - "Calendar & Date Picker"
Cohesion: 0.11
Nodes (20): @radix-ui/react-popover, react-calendar, AVATAR_COLORS, CATEGORIA_BADGE, ClientCard(), getAvatarColor(), TIPO_DOC_BADGE, ButtonActive() (+12 more)

### Community 18 - "Movement Tables"
Cohesion: 0.11
Nodes (21): @mui/icons-material, NAV_ITEMS, BD_ITEMS, GRAPH_ITEMS, SkeletonRow(), arrayToDate(), fmt(), fmtDate() (+13 more)

### Community 19 - "Client Tables"
Cohesion: 0.21
Nodes (14): CATEGORIA_BADGE, HEADERS, SkeletonRows(), SortIcon(), TableClientsData(), TIPO_DOC_BADGE, Table, TableBody (+6 more)

### Community 20 - "Purchase Orders"
Cohesion: 0.20
Nodes (13): class-variance-authority, CrearOrdenCompraPage(), INITIAL_FORM, BuscadorProducto(), ResumenOC(), TablaLineasOC(), Badge(), badgeVariants (+5 more)

### Community 21 - "cn"
Cohesion: 0.13
Nodes (22): clsx, @radix-ui/react-checkbox, @radix-ui/react-dialog, @radix-ui/react-dropdown-menu, tailwind-merge, Checkbox, DropdownMenuCheckboxItem, DropdownMenuLabel (+14 more)

### Community 22 - "react-toastify"
Cohesion: 0.12
Nodes (23): react-toastify, CATEGORIAS, SliderFormEditClient(), TIPO_DOCUMENTO, CATEGORIAS, INITIAL, SliderFormNewClient(), TIPO_DOCUMENTO (+15 more)

### Community 23 - "Product Quick Add Drawer"
Cohesion: 0.29
Nodes (9): DrawerProducto(), generateCodigo(), GENEROS, INITIAL, SectionTitle(), TEMPORADAS, TIPOS_PROD, createVariante() (+1 more)

### Community 24 - "Toast Notifications"
Cohesion: 0.38
Nodes (8): Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, toastVariants, ToastViewport, Toaster()

### Community 25 - "Animated UI Components"
Cohesion: 0.17
Nodes (8): framer-motion, PanelRouteHome(), WelcomPanel(), CardRouteHome(), getRolStyle(), MenuDesplegable(), ROL_STYLES, TrabajadorCard()

### Community 26 - "PosRigthPanel.js"
Cohesion: 0.29
Nodes (11): @stomp/stompjs, COLOR_CSS, COLORES_CLAROS, esColorClaro(), fmt(), getColorCss(), normalizar(), PosRigthPanel() (+3 more)

### Community 27 - "Company & Express API"
Cohesion: 0.18
Nodes (9): getMyEmpresa(), CATEGORIA_ENDPOINTS, EMPRESA_ENDPOINTS, SEMILLA_ENDPOINTS, getProductosSemilla(), importarProductosEstandar(), MOCK_RESUMEN, useInventarioResumen() (+1 more)

### Community 28 - "productos/index.js"
Cohesion: 0.12
Nodes (19): DELETE(), PUT(), GET(), GET(), GET(), GET(), ANALYTICS_ENDPOINTS, CAJA_ENDPOINTS (+11 more)

### Community 29 - "index.jsx"
Cohesion: 0.18
Nodes (14): CATEGORIAS_CLIENTE, CreateClientePage(), TIPOS_DOCUMENTO, ConfigAvanzada(), GENEROS, TEMPORADAS, FieldLegend(), ImageUpload() (+6 more)

### Community 30 - "next"
Cohesion: 0.10
Nodes (27): next, GET(), GET(), GET(), GET(), GET(), GET(), GET() (+19 more)

### Community 31 - "images/index.js"
Cohesion: 0.60
Nodes (3): POST(), IMAGES_ENDPOINTS, uploadImage()

### Community 32 - "Inventory Data Cards"
Cohesion: 0.57
Nodes (6): barColor(), CardDataInventario(), fetchInventario(), Chip(), getInventarioByAlmacen(), getInventarioByTienda()

### Community 33 - "reportes/page.js"
Cohesion: 0.07
Nodes (38): Page(), Page(), Page(), ESTADO_LABEL, firstDayOfMonth(), formatDate(), formatDateShort(), formatMoney() (+30 more)

### Community 34 - "ESLint Dependencies"
Cohesion: 0.33
Nodes (6): devDependencies, eslint, eslint-config-next, @eslint/eslintrc, postcss, tailwindcss

### Community 35 - "PageProductoDetalle.js"
Cohesion: 0.13
Nodes (26): Page(), PageContent(), Switch(), useProductoDetalle(), calcMargen(), Card(), CardAlertas(), CardInfoGeneral() (+18 more)

### Community 36 - "lucide-react"
Cohesion: 0.12
Nodes (11): lucide-react, InventarioLayout(), OPCIONES, LogisticaLayout(), SunatLayout(), TrabajadoresLayout(), RootLayout(), NAV_LINKS (+3 more)

### Community 37 - "invitar/page.js"
Cohesion: 0.06
Nodes (53): C, Card(), DonutChart(), Empty(), GroupedVBar(), HBar(), PageInventarioResumen(), PALETTE (+45 more)

### Community 38 - "API URL Config"
Cohesion: 0.33
Nodes (5): BASE_URL, URL_CLIENTS, URL_EMPRESA, URL_SUNAT, URL_USER

### Community 39 - "Build Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 40 - "Title"
Cohesion: 0.21
Nodes (13): ProductosPage(), PageProducto(), ProductRow(), PageTienda(), InviteCard(), PageTrabajadores(), ROL_ICON_STYLES, ROLES_INFO (+5 more)

### Community 41 - "precios/page.js"
Cohesion: 0.32
Nodes (7): Cell(), FaqItem(), FAQS_PRECIOS, PLANS, PreciosPage(), TABLE_SECTIONS, TRIAL_TIMELINE

### Community 42 - "Button"
Cohesion: 0.17
Nodes (15): NegativeButton(), PrimaryButton(), SecondButton(), CATEGORIA_BADGE, InfoRow(), SliderClientData(), TIPO_DOC_BADGE, Buttonloading() (+7 more)

### Community 43 - "Client Import Template"
Cohesion: 0.50
Nodes (4): Plantilla Importar Clientes (Excel converted), Cliente Categoría Enum (REGULAR, DEUDOR, RESPONSABLE), Cliente Import Schema (columns), Tipo Documento Enum (DNI, RUC)

### Community 45 - "Credit History"
Cohesion: 0.83
Nodes (3): getHistorialCreditByIdClient(), ListHistorialCreditClient(), getDataCreditByCliente()

### Community 52 - "useAuth"
Cohesion: 0.16
Nodes (13): generarCodigo(), Page(), PageContent(), BoxIllustration(), NotFound(), QUICK_LINKS, GoogleAuthButton(), ROUTE_LABELS (+5 more)

### Community 60 - "PageEditarTrabajador.js"
Cohesion: 0.17
Nodes (16): Page(), getCajaByTienda(), getTiendasByUser(), deleteTrabajador(), getCuotaTrabajadores(), getTrabajadorById(), getTrabajadorByIdUser(), getTrabajadorRoles() (+8 more)

### Community 61 - "PageCreateTienda.js"
Cohesion: 0.23
Nodes (12): generarCodigo(), Page(), baseStyle, FocusInput(), PageCreateCategory(), DireccionInput(), PageCreateTienda(), ResponsableField() (+4 more)

### Community 62 - "PageRolesPermisos.js"
Cohesion: 0.18
Nodes (15): Page(), createRol(), deleteRol(), getAllRoles(), getRolById(), updateRol(), countEnabled(), DEFAULT_PERMISOS (+7 more)

### Community 63 - "tienda/[id]/page.js"
Cohesion: 0.23
Nodes (16): AlmacenRow(), AVATAR_COLORS, CajaRow(), EmpleadoRow(), fmtMoney(), formatDate(), formatHora(), getAvatarColor() (+8 more)

### Community 64 - "almacen/index.js"
Cohesion: 0.26
Nodes (12): checkAuth(), DELETE(), GET(), PUT(), GET(), POST(), createAlmacen(), deleteAlmacen() (+4 more)

### Community 65 - "fetchServer"
Cohesion: 0.38
Nodes (11): HANDLERS, getDeadStock(), getEstadoInventario(), getIngresosPorMetodo(), getMovimientosSemanales(), getResumenVentas(), getTopProductos(), getValorInventario() (+3 more)

### Community 66 - "PageLogistica.js"
Cohesion: 0.26
Nodes (11): Page(), useOrdenesCompra(), BADGE_STYLES, BotonAccion(), EstadoBadge(), FILTROS, PageLogistica(), SkeletonFila() (+3 more)

### Community 67 - "dashboard/page.js"
Cohesion: 0.24
Nodes (12): DAYS, fmtMoney(), formatDate(), greeting(), ModuleCard(), MODULES, MONTHS, NIVEL_LABEL (+4 more)

### Community 68 - "login/page.js"
Cohesion: 0.23
Nodes (8): ArcDecoration(), InputIcon(), LoginPage(), MarketingPanel(), PvLogo(), SLIDES, encrypt(), login()

### Community 69 - "app/page.js"
Cohesion: 0.21
Nodes (12): AppPreview(), FaqItem(), FAQS, FEATURES_MAIN, LandingPage(), MODULES, PAIN_POINTS, PLANS (+4 more)

### Community 70 - "StepperProduct1.js"
Cohesion: 0.28
Nodes (9): AlmacenCard(), EmptyState(), Skeleton(), StepperProduct1(), TiendaCard(), tiendaNombre(), PageCreateProducto(), Stepper() (+1 more)

### Community 71 - "PageVentas.js"
Cohesion: 0.30
Nodes (9): formatearCaja(), formatearHora(), VentasController(), fetchData(), MetricCard(), esDeUnDiaAnterior(), fechaArrayADate(), fmt() (+1 more)

### Community 72 - "PageCreditos.js"
Cohesion: 0.33
Nodes (10): creditosService, ESTADO_CONFIG, EstadoBadge(), fmt(), fmtDate(), initials(), METODOS_PAGO, PageCreditos() (+2 more)

### Community 73 - "tiendas/index.js"
Cohesion: 0.33
Nodes (7): GET(), DELETE(), POST(), createTienda(), deleteTienda(), getTiendaById(), getTiendaResumen()

### Community 74 - "almacenes/[id]/page.js"
Cohesion: 0.24
Nodes (6): BASE_INPUT, generarCodigo(), LabelRow(), Page(), TIPO_ALMACEN, TIPO_LABEL

### Community 75 - "PageSemilla.js"
Cohesion: 0.33
Nodes (7): Page(), ALMACENES, CATALOGO, PageSemilla(), PanelSeleccion(), ProductCard(), TIPOS_NEGOCIO

### Community 76 - "SeccionVariantesProductos.js"
Cohesion: 0.33
Nodes (8): buildVariantes(), COLOR_HEX, COLORES_BASE, inputBase, matrixKey(), normalizeTallas(), SeccionVariantes(), TALLA_UNICA

### Community 77 - "TiendaCard.js"
Cohesion: 0.39
Nodes (8): AVATAR_COLORS, formatDate(), getAvatarColor(), getInitials(), InfoRow(), MenuItem(), StatChip(), TiendaCard()

### Community 78 - "eslint.config.mjs"
Cohesion: 0.25
Nodes (5): compat, __dirname, eslintConfig, __filename, @eslint/eslintrc

### Community 79 - "useTrabajadores.js"
Cohesion: 0.43
Nodes (6): Page(), PersonalContent(), AVATAR_COLORS, getInitials(), normalizar(), useTrabajadores()

### Community 80 - "Inventary.js"
Cohesion: 0.36
Nodes (6): AlmacenCardEditable(), generarCodigoTienda(), BASE_INPUT_STYLE, NIVEL_DOT, SORT_OPTIONS, TIPOS_ALMACEN

### Community 81 - "almacenes/page.js"
Cohesion: 0.38
Nodes (6): AlmacenCard(), C, Page(), SkeletonCard(), TIPO_COLOR, TIPO_LABEL

### Community 82 - "PanelProductos.js"
Cohesion: 0.43
Nodes (4): CardProducto(), COLOR_HEX, fmt(), PanelProductos()

### Community 83 - "components/SliderClientData.js"
Cohesion: 0.48
Nodes (6): CATEGORIA_BADGE, fmt(), fmtDate(), InfoRow(), initials(), SliderClientData()

### Community 84 - "ventas/route.js"
Cohesion: 0.53
Nodes (5): GET(), POST(), createVenta(), getVentas(), getVentasReporte()

### Community 85 - "trabajador.service.js"
Cohesion: 0.53
Nodes (4): createCodigoUnion(), desactivarCodigoUnion(), getCodigosUnion(), verCodigoUnion()

### Community 86 - "middleware.js"
Cohesion: 0.40
Nodes (5): config, esPeticionCruzada(), METODOS_SEGUROS, middleware(), RUTAS_PROTEGIDAS

### Community 87 - "categoria/route.js"
Cohesion: 0.60
Nodes (4): GET(), POST(), createCategoriasProducto(), getCategorias()

### Community 88 - "producto/route.js"
Cohesion: 0.60
Nodes (4): GET(), POST(), createProducto(), getProductosByEmpresa()

### Community 89 - "caja/page.js"
Cohesion: 0.60
Nodes (4): normalizarCaja(), PageCaja(), fetchData(), SkeletonCard()

### Community 90 - "NewProductCard.js"
Cohesion: 0.70
Nodes (3): ImageArea(), NewProductCard(), stockStatus()

## Knowledge Gaps
- **33 isolated node(s):** `@emotion/react`, `@emotion/styled`, `@mui/material`, `motion`, `react-dom` (+28 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 331 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `DialogContent`, `Auth & Workers Management`, `almacenes/create/page.js`, `app/layout.js`, `TopBarNavigationDashbord.js`, `CajaCard.js`, `Input`, `UI Library Setup`, `PageInventary.js`, `POS Interface`, `caja/create/page.js`, `Login & Auth Forms`, `Calendar & Date Picker`, `Movement Tables`, `Client Tables`, `Purchase Orders`, `cn`, `react-toastify`, `Product Quick Add Drawer`, `Toast Notifications`, `Animated UI Components`, `PosRigthPanel.js`, `Company & Express API`, `index.jsx`, `next`, `Inventory Data Cards`, `reportes/page.js`, `PageProductoDetalle.js`, `lucide-react`, `invitar/page.js`, `Title`, `precios/page.js`, `Button`, `Client History Panel`, `Credit History`, `useAuth`, `PageEditarTrabajador.js`, `PageCreateTienda.js`, `PageRolesPermisos.js`, `tienda/[id]/page.js`, `PageLogistica.js`, `dashboard/page.js`, `login/page.js`, `app/page.js`, `StepperProduct1.js`, `PageVentas.js`, `PageCreditos.js`, `almacenes/[id]/page.js`, `PageSemilla.js`, `SeccionVariantesProductos.js`, `TiendaCard.js`, `useTrabajadores.js`, `almacenes/page.js`, `PanelProductos.js`, `components/SliderClientData.js`, `caja/page.js`, `NewProductCard.js`, `MarketingPanel.js`, `logistica.service.js`?**
  _High betweenness centrality (0.354) - this node is a cross-community bridge._
- **What connects `@emotion/react`, `@emotion/styled`, `@mui/material` to the rest of the system?**
  _33 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Auth & Workers Management` be split into smaller, more focused modules?**
  _Cohesion score 0.0655367231638418 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `DialogContent`, `Auth & Workers Management`, `almacenes/create/page.js`, `app/layout.js`, `TopBarNavigationDashbord.js`, `react`, `CajaCard.js`, `Input`, `UI Library Setup`, `PageInventary.js`, `POS Interface`, `caja/create/page.js`, `Login & Auth Forms`, `Calendar & Date Picker`, `Movement Tables`, `Client Tables`, `Purchase Orders`, `cn`, `react-toastify`, `Product Quick Add Drawer`, `Toast Notifications`, `Animated UI Components`, `PosRigthPanel.js`, `index.jsx`, `Inventory Data Cards`, `reportes/page.js`, `PageProductoDetalle.js`, `invitar/page.js`, `Title`, `precios/page.js`, `Button`, `Client History Panel`, `Credit History`, `useAuth`, `PageEditarTrabajador.js`, `PageCreateTienda.js`, `PageRolesPermisos.js`, `tienda/[id]/page.js`, `PageLogistica.js`, `dashboard/page.js`, `login/page.js`, `app/page.js`, `StepperProduct1.js`, `PageVentas.js`, `PageCreditos.js`, `almacenes/[id]/page.js`, `PageSemilla.js`, `SeccionVariantesProductos.js`, `TiendaCard.js`, `Inventary.js`, `almacenes/page.js`, `PanelProductos.js`, `components/SliderClientData.js`, `caja/page.js`, `NewProductCard.js`, `MarketingPanel.js`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.06072874493927125 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Auth & Workers Management`, `almacenes/create/page.js`, `app/layout.js`, `TopBarNavigationDashbord.js`, `react`, `CajaCard.js`, `UI Library Setup`, `PageInventary.js`, `POS Interface`, `caja/create/page.js`, `Login & Auth Forms`, `Calendar & Date Picker`, `Movement Tables`, `Purchase Orders`, `Animated UI Components`, `PosRigthPanel.js`, `productos/index.js`, `index.jsx`, `images/index.js`, `Inventory Data Cards`, `reportes/page.js`, `PageProductoDetalle.js`, `lucide-react`, `invitar/page.js`, `Title`, `precios/page.js`, `useAuth`, `PageEditarTrabajador.js`, `PageCreateTienda.js`, `PageRolesPermisos.js`, `tienda/[id]/page.js`, `almacen/index.js`, `fetchServer`, `PageLogistica.js`, `dashboard/page.js`, `login/page.js`, `app/page.js`, `StepperProduct1.js`, `PageVentas.js`, `tiendas/index.js`, `almacenes/[id]/page.js`, `PageSemilla.js`, `TiendaCard.js`, `useTrabajadores.js`, `almacenes/page.js`, `PanelProductos.js`, `components/SliderClientData.js`, `ventas/route.js`, `middleware.js`, `categoria/route.js`, `producto/route.js`, `caja/page.js`, `NewProductCard.js`, `etiquetas/route.js`, `MarketingPanel.js`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **Should `Project Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._