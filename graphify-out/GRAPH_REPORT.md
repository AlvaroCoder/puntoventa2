# Graph Report - puntoventa-frontend  (2026-12-11)

## Corpus Check
- 321 files · ~151,826 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 1, .ico 1, .css 1)

## Summary
- 1347 nodes · 3558 edges · 105 communities (81 shown, 24 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 18 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `861c493c`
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
- PagePayment.js
- Company & Express API
- productos/index.js
- index.jsx
- next
- @mui/icons-material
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
- useInventario
- app/page.js
- inventario.service.js
- SwitcherLoader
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
- PageClientes.js
- ventas/route.js
- trabajador.service.js
- middleware.js
- categoria/route.js
- producto/route.js
- components/ClientCard.js
- lucide-react
- etiquetas/route.js
- MarketingPanel.js
- fetchwithAuth.js
- TrabajadorCard.js
- CardMetricas.js
- categoria/[id]/route.js
- productos/crear/page.js
- LandingNav.js
- TableClientHistorial.js

## God Nodes (most connected - your core abstractions)
1. `react` - 217 edges
2. `lucide-react` - 129 edges
3. `next` - 113 edges
4. `getSession()` - 90 edges
5. `fetchWithAuth()` - 85 edges
6. `fetchServer()` - 73 edges
7. `Button` - 66 edges
8. `cn()` - 57 edges
9. `useAuth()` - 51 edges
10. `react-toastify` - 48 edges

## Surprising Connections (you probably didn't know these)
- `getClienteSunat()` --calls--> `fetchWithAuth()`  [EXTRACTED]
  src/Connections/clientes/index.js → src/lib/fetchwithAuth.js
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

## Communities (105 total, 24 thin omitted)

### Community 0 - "DialogContent"
Cohesion: 0.24
Nodes (18): ModalCatalogoSemilla(), loadSemilla(), ModalImportarExcelInventario(), PREVIEW_MOCK, STEPS, DialogContent, DialogDescription, DialogFooter() (+10 more)

### Community 1 - "Auth & Workers Management"
Cohesion: 0.07
Nodes (38): ForgetPasswordPage(), EmpleadoStepper(), PASSWORD_REQS, SignUpPage(), GridSelectCardRubro(), HorizontalStepper(), STEPS, StepEmpleadoCodigo() (+30 more)

### Community 2 - "almacenes/create/page.js"
Cohesion: 0.23
Nodes (9): ALMACEN_INITIAL(), AlmacenCard(), BASE_INPUT_STYLE, Field(), generarCodigoAlmacen(), Page(), fetchTiendas(), TIPO_ALMACEN (+1 more)

### Community 3 - "app/layout.js"
Cohesion: 0.17
Nodes (12): @react-oauth/google, geistMono, geistSans, metadata, RootLayout(), GoogleProvider(), COLS, Footer() (+4 more)

### Community 4 - "TopBarNavigationDashbord.js"
Cohesion: 0.22
Nodes (13): Layout(), ButtonDropdownProfile(), getInitials(), NIVEL_LABEL, ALL_ITEMS, CommandPalette(), NIVEL_LABEL, TopBarNavigationDashbord() (+5 more)

### Community 5 - "react"
Cohesion: 0.06
Nodes (3): react, MOCK_RESUMEN, useInventarioResumen()

### Community 6 - "Project Configuration"
Cohesion: 0.07
Nodes (28): dependencies, class-variance-authority, clsx, @emotion/react, @emotion/styled, framer-motion, jose, jsonwebtoken (+20 more)

### Community 7 - "CajaCard.js"
Cohesion: 0.31
Nodes (9): BASE_SELECT_STYLE, CajaCard(), fetchTrabajadores(), ESTADO_CONFIG, fmt(), InfoRow(), PanelTiendas(), abrirCaja() (+1 more)

### Community 8 - "Input"
Cohesion: 0.22
Nodes (9): generateCodigo(), INITIAL, SliderFormTienda(), DatosOC(), SelectNativo(), TableClientes(), Input, updateTienda() (+1 more)

### Community 9 - "API Connection Layer"
Cohesion: 0.13
Nodes (22): getAlmacenesByTienda(), getAllCajas(), getCajaById(), getSesionesActivas(), getSesionesByCaja(), createCredito(), getCreditosByCliente(), getCreditosByEmpresa() (+14 more)

### Community 10 - "UI Library Setup"
Cohesion: 0.08
Nodes (25): name, private, version, clsx, @emotion/react, @emotion/styled, eslint, eslint-config-next (+17 more)

### Community 11 - "PageInventary.js"
Cohesion: 0.46
Nodes (4): PathCategoryDisplay(), PageInventary(), CheckBox(), CreateLinkButton()

### Community 12 - "POS Interface"
Cohesion: 0.13
Nodes (25): fmt(), formatHoraApertura(), PagePOS(), POSContent(), fetchSesionActual(), Page(), getData(), fmt() (+17 more)

### Community 13 - "caja/create/page.js"
Cohesion: 0.26
Nodes (8): BASE_INPUT_STYLE, CreateCajaForm(), Field(), generarCodigo(), MONEDAS, PageCreateCaja(), createCaja(), InputFillable()

### Community 14 - "Login & Auth Forms"
Cohesion: 0.09
Nodes (22): ArcDecoration(), InputIcon(), LoginPage(), MarketingPanel(), PvLogo(), SLIDES, FormLogin(), InputPassword() (+14 more)

### Community 15 - "Dev Agent Memory"
Cohesion: 0.12
Nodes (14): PipoApp Agent Memory, fetchWithAuth Utility, Formulario Crear Orden de Compra, Formulario Crear Producto, useGenerarCodigo Hook, Módulo Almacenes (Spring Boot port 8085), Módulo Inventario Resumen, Módulo Logística OC (Spring Boot port 8085) (+6 more)

### Community 16 - "Shadcn UI Config"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 17 - "Calendar & Date Picker"
Cohesion: 0.14
Nodes (16): @radix-ui/react-popover, react-calendar, AVATAR_COLORS, CATEGORIA_BADGE, ClientCard(), getAvatarColor(), TIPO_DOC_BADGE, ButtonActive() (+8 more)

### Community 18 - "Movement Tables"
Cohesion: 0.21
Nodes (14): SkeletonRow(), arrayToDate(), fmt(), fmtDate(), TablaMovimientos(), fmt(), fmtDate(), TablaSesiones() (+6 more)

### Community 19 - "Client Tables"
Cohesion: 0.30
Nodes (13): CATEGORIA_BADGE, HEADERS, SkeletonRows(), SortIcon(), TableClientsData(), TIPO_DOC_BADGE, Table, TableBody (+5 more)

### Community 20 - "Purchase Orders"
Cohesion: 0.28
Nodes (10): CrearOrdenCompraPage(), INITIAL_FORM, BuscadorProducto(), ResumenOC(), TablaLineasOC(), Badge(), badgeVariants, createOrdenCompra() (+2 more)

### Community 21 - "cn"
Cohesion: 0.19
Nodes (17): class-variance-authority, @radix-ui/react-dialog, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuShortcut(), DropdownMenuSubContent, DropdownMenuSubTrigger (+9 more)

### Community 22 - "react-toastify"
Cohesion: 0.12
Nodes (19): react-toastify, PrimaryButton(), CATEGORIAS, SliderFormEditClient(), TIPO_DOCUMENTO, CATEGORIAS, INITIAL, SliderFormNewClient() (+11 more)

### Community 23 - "Product Quick Add Drawer"
Cohesion: 0.29
Nodes (9): DrawerProducto(), generateCodigo(), GENEROS, INITIAL, SectionTitle(), TEMPORADAS, TIPOS_PROD, createVariante() (+1 more)

### Community 24 - "Toast Notifications"
Cohesion: 0.38
Nodes (8): Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, toastVariants, ToastViewport, Toaster()

### Community 25 - "Animated UI Components"
Cohesion: 0.27
Nodes (4): framer-motion, PanelRouteHome(), WelcomPanel(), CardRouteHome()

### Community 26 - "PagePayment.js"
Cohesion: 0.17
Nodes (17): Page(), Page(), PosSteps(), STEPS, Card(), initials(), METODOS, PagePayment() (+9 more)

### Community 27 - "Company & Express API"
Cohesion: 0.28
Nodes (6): getMyEmpresa(), CATEGORIA_ENDPOINTS, EMPRESA_ENDPOINTS, SEMILLA_ENDPOINTS, getProductosSemilla(), importarProductosEstandar()

### Community 28 - "productos/index.js"
Cohesion: 0.12
Nodes (18): GET(), POST(), GET(), GET(), GET(), ANALYTICS_ENDPOINTS, CAJA_ENDPOINTS, IMAGES_ENDPOINTS (+10 more)

### Community 29 - "index.jsx"
Cohesion: 0.24
Nodes (10): ConfigAvanzada(), GENEROS, TEMPORADAS, FieldLegend(), ImageUpload(), StepperProduct2(), Field(), Info() (+2 more)

### Community 30 - "next"
Cohesion: 0.09
Nodes (29): next, GET(), GET(), GET(), GET(), GET(), GET(), GET() (+21 more)

### Community 31 - "@mui/icons-material"
Cohesion: 0.18
Nodes (7): @mui/icons-material, NAV_ITEMS, BD_ITEMS, GRAPH_ITEMS, EstadoBadge(), SkeletonRow(), TableTiendas()

### Community 32 - "Inventory Data Cards"
Cohesion: 0.57
Nodes (6): barColor(), CardDataInventario(), fetchInventario(), Chip(), getInventarioByAlmacen(), getInventarioByTienda()

### Community 33 - "reportes/page.js"
Cohesion: 0.08
Nodes (33): Page(), formatearCaja(), formatearHora(), VentasController(), fetchData(), ESTADO_LABEL, firstDayOfMonth(), formatDate() (+25 more)

### Community 34 - "ESLint Dependencies"
Cohesion: 0.33
Nodes (6): devDependencies, eslint, eslint-config-next, @eslint/eslintrc, postcss, tailwindcss

### Community 35 - "PageProductoDetalle.js"
Cohesion: 0.13
Nodes (26): Page(), PageContent(), Switch(), useProductoDetalle(), calcMargen(), Card(), CardAlertas(), CardInfoGeneral() (+18 more)

### Community 36 - "lucide-react"
Cohesion: 0.24
Nodes (8): InventarioLayout(), LogisticaLayout(), SunatLayout(), TrabajadoresLayout(), RootLayout(), WrapperLink(), Text(), ContainerLayout()

### Community 37 - "invitar/page.js"
Cohesion: 0.11
Nodes (28): C, Card(), DonutChart(), Empty(), GroupedVBar(), HBar(), PageInventarioResumen(), PALETTE (+20 more)

### Community 38 - "API URL Config"
Cohesion: 0.33
Nodes (5): BASE_URL, URL_CLIENTS, URL_EMPRESA, URL_SUNAT, URL_USER

### Community 39 - "Build Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 40 - "Title"
Cohesion: 0.24
Nodes (12): normalizarCaja(), PageCaja(), fetchData(), SkeletonCard(), PageTienda(), InviteCard(), PageTrabajadores(), ROL_ICON_STYLES (+4 more)

### Community 41 - "precios/page.js"
Cohesion: 0.32
Nodes (7): Cell(), FaqItem(), FAQS_PRECIOS, PLANS, PreciosPage(), TABLE_SECTIONS, TRIAL_TIMELINE

### Community 42 - "Button"
Cohesion: 0.18
Nodes (13): NegativeButton(), SecondButton(), CATEGORIA_BADGE, InfoRow(), SliderClientData(), TIPO_DOC_BADGE, Buttonloading(), Button (+5 more)

### Community 43 - "Client Import Template"
Cohesion: 0.50
Nodes (4): Plantilla Importar Clientes (Excel converted), Cliente Categoría Enum (REGULAR, DEUDOR, RESPONSABLE), Cliente Import Schema (columns), Tipo Documento Enum (DNI, RUC)

### Community 45 - "Credit History"
Cohesion: 0.83
Nodes (3): getHistorialCreditByIdClient(), ListHistorialCreditClient(), getDataCreditByCliente()

### Community 52 - "useAuth"
Cohesion: 0.16
Nodes (14): generarCodigo(), Page(), PageContent(), BoxIllustration(), NotFound(), QUICK_LINKS, GoogleAuthButton(), ROUTE_LABELS (+6 more)

### Community 60 - "PageEditarTrabajador.js"
Cohesion: 0.17
Nodes (17): Page(), getCajaByTienda(), getAllRoles(), getTiendasByUser(), deleteTrabajador(), getCuotaTrabajadores(), getTrabajadorById(), getTrabajadorByIdUser() (+9 more)

### Community 61 - "PageCreateTienda.js"
Cohesion: 0.30
Nodes (9): baseStyle, FocusInput(), PageCreateCategory(), DireccionInput(), PageCreateTienda(), ResponsableField(), ButtonLinkSimple(), SearchableSelect() (+1 more)

### Community 62 - "PageRolesPermisos.js"
Cohesion: 0.18
Nodes (14): Page(), createRol(), deleteRol(), getRolById(), updateRol(), countEnabled(), DEFAULT_PERMISOS, getPermisos() (+6 more)

### Community 63 - "tienda/[id]/page.js"
Cohesion: 0.23
Nodes (16): AlmacenRow(), AVATAR_COLORS, CajaRow(), EmpleadoRow(), fmtMoney(), formatDate(), formatHora(), getAvatarColor() (+8 more)

### Community 64 - "almacen/index.js"
Cohesion: 0.29
Nodes (11): checkAuth(), DELETE(), GET(), PUT(), GET(), POST(), createAlmacen(), deleteAlmacen() (+3 more)

### Community 65 - "fetchServer"
Cohesion: 0.29
Nodes (13): HANDLERS, GET(), POST(), getDeadStock(), getEstadoInventario(), getIngresosPorMetodo(), getMovimientosSemanales(), getResumenVentas() (+5 more)

### Community 66 - "PageLogistica.js"
Cohesion: 0.24
Nodes (11): Page(), useOrdenesCompra(), BADGE_STYLES, BotonAccion(), EstadoBadge(), FILTROS, PageLogistica(), SkeletonFila() (+3 more)

### Community 67 - "dashboard/page.js"
Cohesion: 0.24
Nodes (12): DAYS, fmtMoney(), formatDate(), greeting(), ModuleCard(), MODULES, MONTHS, NIVEL_LABEL (+4 more)

### Community 68 - "useInventario"
Cohesion: 0.38
Nodes (6): generarCodigo(), Page(), ConfirmDeleteDialog(), Page(), ProductosPage(), useInventario()

### Community 69 - "app/page.js"
Cohesion: 0.21
Nodes (10): FaqItem(), FAQS, FEATURES_MAIN, LandingPage(), PAIN_POINTS, PLANS, STEPS, VIDEO_TL (+2 more)

### Community 70 - "inventario.service.js"
Cohesion: 0.10
Nodes (29): LotePage(), tiendaNombre(), CreateTiendaPage(), today(), PageLoader(), AlmacenCard(), C, EtiquetaPreview() (+21 more)

### Community 71 - "SwitcherLoader"
Cohesion: 0.39
Nodes (5): CATEGORIAS_CLIENTE, CreateClientePage(), TIPOS_DOCUMENTO, IconInput(), SwitcherLoader()

### Community 72 - "PageCreditos.js"
Cohesion: 0.33
Nodes (10): creditosService, ESTADO_CONFIG, EstadoBadge(), fmt(), fmtDate(), initials(), METODOS_PAGO, PageCreditos() (+2 more)

### Community 73 - "tiendas/index.js"
Cohesion: 0.33
Nodes (8): GET(), DELETE(), GET(), POST(), createTienda(), deleteTienda(), getTiendaResumen(), getTiendasByEmpresa()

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
Cohesion: 0.29
Nodes (7): AlmacenCardEditable(), generarCodigoTienda(), BASE_INPUT_STYLE, NIVEL_DOT, PASOS, SORT_OPTIONS, TIPOS_ALMACEN

### Community 81 - "almacenes/page.js"
Cohesion: 0.38
Nodes (6): AlmacenCard(), C, Page(), SkeletonCard(), TIPO_COLOR, TIPO_LABEL

### Community 82 - "PanelProductos.js"
Cohesion: 0.43
Nodes (4): CardProducto(), COLOR_HEX, fmt(), PanelProductos()

### Community 83 - "PageClientes.js"
Cohesion: 0.22
Nodes (13): EmptyState(), ImportExcelClient(), CATEGORIA_BADGE, fmt(), fmtDate(), InfoRow(), initials(), SliderClientData() (+5 more)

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

### Community 89 - "components/ClientCard.js"
Cohesion: 0.48
Nodes (5): ClientCard(), getAvatarColor(), AVATAR_COLORS, CATEGORIA_BADGE, TIPO_DOC_BADGE

### Community 90 - "lucide-react"
Cohesion: 0.33
Nodes (7): lucide-react, ImageArea(), NewProductCard(), stockStatus(), PageProducto(), ProductRow(), InputSearch()

### Community 93 - "fetchwithAuth.js"
Cohesion: 0.29
Nodes (5): getOrdenById(), getOrdenesByEmpresa(), updateOrdenCompra(), fetchWithAuthFormData(), logisticaService

### Community 97 - "TrabajadorCard.js"
Cohesion: 0.47
Nodes (4): getRolStyle(), MenuDesplegable(), ROL_STYLES, TrabajadorCard()

### Community 98 - "CardMetricas.js"
Cohesion: 0.60
Nodes (3): CardHeader(), CardMetricas(), FieldRow()

### Community 99 - "categoria/[id]/route.js"
Cohesion: 0.60
Nodes (4): DELETE(), PUT(), deleteCategoriasProducto(), updateCategoriasProducto()

## Knowledge Gaps
- **33 isolated node(s):** `@emotion/react`, `@emotion/styled`, `@mui/material`, `motion`, `react-dom` (+28 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 331 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `DialogContent`, `Auth & Workers Management`, `almacenes/create/page.js`, `app/layout.js`, `TopBarNavigationDashbord.js`, `CajaCard.js`, `Input`, `UI Library Setup`, `PageInventary.js`, `POS Interface`, `caja/create/page.js`, `Login & Auth Forms`, `Calendar & Date Picker`, `Movement Tables`, `Client Tables`, `Purchase Orders`, `cn`, `react-toastify`, `Product Quick Add Drawer`, `Toast Notifications`, `Animated UI Components`, `PagePayment.js`, `index.jsx`, `next`, `@mui/icons-material`, `Inventory Data Cards`, `reportes/page.js`, `PageProductoDetalle.js`, `lucide-react`, `invitar/page.js`, `Title`, `precios/page.js`, `Button`, `Client History Panel`, `Credit History`, `useAuth`, `PageEditarTrabajador.js`, `PageCreateTienda.js`, `PageRolesPermisos.js`, `tienda/[id]/page.js`, `PageLogistica.js`, `dashboard/page.js`, `useInventario`, `app/page.js`, `inventario.service.js`, `SwitcherLoader`, `PageCreditos.js`, `almacenes/[id]/page.js`, `PageSemilla.js`, `SeccionVariantesProductos.js`, `TiendaCard.js`, `useTrabajadores.js`, `Inventary.js`, `almacenes/page.js`, `PanelProductos.js`, `PageClientes.js`, `components/ClientCard.js`, `lucide-react`, `MarketingPanel.js`, `TrabajadorCard.js`, `CardMetricas.js`, `WelcomeCard.js`, `productos/crear/page.js`, `LandingNav.js`, `elements/index.js`, `TableClientHistorial.js`?**
  _High betweenness centrality (0.341) - this node is a cross-community bridge._
- **What connects `@emotion/react`, `@emotion/styled`, `@mui/material` to the rest of the system?**
  _33 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Auth & Workers Management` be split into smaller, more focused modules?**
  _Cohesion score 0.07207792207792207 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `DialogContent`, `Auth & Workers Management`, `almacenes/create/page.js`, `app/layout.js`, `TopBarNavigationDashbord.js`, `react`, `CajaCard.js`, `Input`, `UI Library Setup`, `PageInventary.js`, `POS Interface`, `caja/create/page.js`, `Login & Auth Forms`, `Calendar & Date Picker`, `Client Tables`, `Purchase Orders`, `cn`, `react-toastify`, `Product Quick Add Drawer`, `Toast Notifications`, `Animated UI Components`, `PagePayment.js`, `index.jsx`, `@mui/icons-material`, `Inventory Data Cards`, `reportes/page.js`, `PageProductoDetalle.js`, `lucide-react`, `invitar/page.js`, `Title`, `precios/page.js`, `Button`, `Client History Panel`, `Credit History`, `useAuth`, `PageEditarTrabajador.js`, `PageCreateTienda.js`, `PageRolesPermisos.js`, `tienda/[id]/page.js`, `PageLogistica.js`, `dashboard/page.js`, `useInventario`, `app/page.js`, `inventario.service.js`, `SwitcherLoader`, `PageCreditos.js`, `almacenes/[id]/page.js`, `PageSemilla.js`, `SeccionVariantesProductos.js`, `TiendaCard.js`, `Inventary.js`, `almacenes/page.js`, `PanelProductos.js`, `PageClientes.js`, `components/ClientCard.js`, `MarketingPanel.js`, `TrabajadorCard.js`, `CardMetricas.js`, `productos/crear/page.js`, `LandingNav.js`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.0625 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Auth & Workers Management`, `almacenes/create/page.js`, `app/layout.js`, `TopBarNavigationDashbord.js`, `react`, `CajaCard.js`, `UI Library Setup`, `PageInventary.js`, `POS Interface`, `caja/create/page.js`, `Login & Auth Forms`, `Calendar & Date Picker`, `Purchase Orders`, `Animated UI Components`, `PagePayment.js`, `productos/index.js`, `index.jsx`, `@mui/icons-material`, `Inventory Data Cards`, `reportes/page.js`, `PageProductoDetalle.js`, `lucide-react`, `invitar/page.js`, `Title`, `precios/page.js`, `useAuth`, `PageEditarTrabajador.js`, `PageCreateTienda.js`, `PageRolesPermisos.js`, `tienda/[id]/page.js`, `almacen/index.js`, `fetchServer`, `PageLogistica.js`, `dashboard/page.js`, `useInventario`, `app/page.js`, `inventario.service.js`, `SwitcherLoader`, `tiendas/index.js`, `almacenes/[id]/page.js`, `PageSemilla.js`, `TiendaCard.js`, `useTrabajadores.js`, `almacenes/page.js`, `PanelProductos.js`, `PageClientes.js`, `ventas/route.js`, `middleware.js`, `categoria/route.js`, `producto/route.js`, `components/ClientCard.js`, `lucide-react`, `etiquetas/route.js`, `MarketingPanel.js`, `CardMetricas.js`, `categoria/[id]/route.js`, `WelcomeCard.js`, `productos/crear/page.js`, `LandingNav.js`?**
  _High betweenness centrality (0.148) - this node is a cross-community bridge._
- **Should `Project Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._