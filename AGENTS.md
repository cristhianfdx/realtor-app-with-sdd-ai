# AGENTS.md - Realtor

> Guia completa y accionable para agentes de codigo que trabajan en este repositorio.
> Generado y mantenido por el flujo `sync-agent.prompt.md`.
> Fuente de verdad normativa: `.specify/memory/constitution.md` y `.specify/specs/<spec-activa>/`.

---

## 1. Resumen del proyecto

Realtor es una aplicacion web de **gestion de renta de propiedades** construida con Spec-Driven Development (SDD). Permite registrar propiedades, inquilinos y contratos de renta con persistencia local en el navegador. La aplicacion se abre directamente desde `app/index.html` con `file://`, sin requerir servidor ni pasos de build.

- **Specs:** `001-create-foundation` (implement), `002-manage-properties` (implement), `003-manage-tenants` (implement), `004-manage-rentals` (implement).
- **Repositorio:** `.specify/` es la fuente de verdad; `.github/copilot-instructions.md` define las reglas de trabajo del agente.

---

## 2. Stack y restricciones tecnicas

| Categoria | Permitido | Prohibido |
|---|---|---|
| Lenguajes | HTML, CSS, JavaScript vanilla | TypeScript, preprocesadores CSS |
| Frameworks | Ninguno | React, Vue, Angular, jQuery |
| Paquetes | Ninguno | npm, yarn, pnpm, CDN externas |
| Backend | No existe | Cualquier servidor o API |
| Persistencia | `localStorage` del navegador | IndexedDB, cookies, sessionStorage |
| Modulos JS | IIFE que expone API en `window.RealtorXxx` | `import`/`export` ESM |
| Async | Solo si es estrictamente necesario | `async/await` sin justificacion |
| Archivos | Solo dentro de `/app` | Archivos funcionales fuera de `/app` |
| Ejecucion | `file://` directo sobre `app/index.html` | Servidor local, live-server, etc. |

---

## 3. Estructura de carpetas vigente

```
/
  .github/
    copilot-instructions.md          # Reglas de trabajo del agente
    prompts/
      execute-spec.prompt.md         # Plantilla para ejecutar specs
      sync-agent.prompt.md           # Flujo de sincronizacion de AGENTS.md
  .specify/
    memory/
      constitution.md                # Constitucion del proyecto (reglas inmutables)
    specs/
      001-create-foundation/
        spec.md                      # Spec: cimientos del proyecto (implement)
        plan.md                      # Plan tecnico: arquitectura y decisiones
        tasks.md                     # Tareas (todas completadas)
      002-manage-properties/
        spec.md                      # Spec: gestion de propiedades (implement)
        plan.md                      # Plan tecnico: listado, alta, edicion
        tasks.md                     # Tareas (todas completadas)
      003-manage-tenants/
        spec.md                      # Spec: gestion de inquilinos (implement)
        plan.md                      # Plan tecnico
        tasks.md                     # Tareas (todas completadas)
      004-manage-rentals/
        spec.md                      # Spec: gestion de rentas (implement)
        plan.md                      # Plan tecnico
        tasks.md                     # Tareas (todas completadas)
  app/
    index.html                       # Punto de entrada principal (dashboard)
    css/
      styles.css                     # Design system completo (tokens, layout, componentes)
    js/
      app.js                         # Bootstrap, routing y handlers CRUD
      storage.js                     # Capa unica de persistencia (localStorage)
      ui.js                          # Render reutilizable (shell, cards, forms, alerts)
      properties.js                  # Dominio de propiedades (CRUD + validacion)
      tenants.js                     # Dominio de inquilinos (CRUD + validacion)
      rentals.js                     # Dominio de rentas (CRUD + validacion)
    pages/
      properties.html                # Lista de propiedades con filtro por estado
      add-property.html              # Formulario: nueva propiedad (incluye imagen)
      edit-property.html             # Formulario: editar propiedad
      tenants.html                   # Lista de inquilinos
      add-tenant.html                # Formulario: nuevo inquilino
      edit-tenant.html               # Formulario: editar inquilino
      rent-property.html             # Formulario: registrar renta
```

---

## 4. Modulos clave y responsabilidades

### 4.1 `app.js` — `window.RealtorApp`

Bootstrap, inicializacion y orquestacion de la aplicacion.

| Metodo | Descripcion |
|---|---|
| `init()` | Inicializa `RealtorStorage` (seed si no hay datos) |
| `renderDashboard()` | Renderiza dashboard con metricas, quick actions, propiedades recientes y rentas activas |
| `renderPropertiesList()` | Lista propiedades con filtro por estado (query string `?status=`) |
| `filterByStatus(status)` | Navega a `properties.html?status=<valor>` |
| `renderAddProperty()` | Formulario para crear propiedad (incluye campo de imagen opcional) |
| `handleAddProperty(event)` | Valida y persiste nueva propiedad |
| `renderEditProperty()` | Formulario para editar propiedad (lee `?id=` de query string) |
| `handleEditProperty(event, id)` | Valida y actualiza propiedad existente |
| `deleteProperty(id)` | Elimina propiedad con confirmacion |
| `renderTenantsList()` | Lista inquilinos con búsqueda por nombre (query string `?search=`) |
| `searchTenants(query)` | Navega a `tenants.html?search=<valor>` |
| `renderAddTenant()` | Formulario para crear inquilino |
| `handleAddTenant(event)` | Valida y persiste nuevo inquilino |
| `renderEditTenant()` | Formulario para editar inquilino (lee `?id=`) |
| `handleEditTenant(event, id)` | Valida y actualiza inquilino existente |
| `deleteTenant(id)` | Elimina inquilino con confirmacion |
| `renderRentProperty()` | Formulario para registrar renta (selects de propiedad e inquilino, contexto visual de propiedad, warning si contrato activo) |
| `handleAddRental(event)` | Valida, confirma y persiste nueva renta |
| `onPropertyChange(propertyId)` | Actualiza contexto visual y warning al cambiar propiedad en formulario de renta |

### 4.2 `storage.js` — `window.RealtorStorage`

**Unica capa autorizada** para leer y escribir en `localStorage`. Ningun otro modulo accede directamente.

| API | Descripcion |
|---|---|
| `KEYS` | `{ PROPERTIES, TENANTS, RENTALS, FLASH }` — claves namespaced |
| `PROPERTY_STATUS` | `{ AVAILABLE: 'disponible', RENTED: 'rentada', MAINTENANCE: 'en mantenimiento' }` |
| `CONTRACT_STATUS` | `{ ACTIVE: 'activo', PENDIENTE: 'pendiente', FINALIZADO: 'finalizado' }` |
| `generateId()` | Genera ID unico `id-<timestamp>-<random>` |
| `createSeedPhotoUrl(id)` | Genera URL `https://picsum.photos/seed/<id>/800/500` |
| `init()` | Inicializa datos: seed si no existen, limpia flash |
| `getProperties()` / `getPropertyById(id)` | Lectura de propiedades |
| `saveProperty(prop)` | Upsert de propiedad (crea si no tiene `id`, actualiza si tiene) |
| `deleteProperty(id)` | Elimina propiedad por ID |
| `getTenants()` / `getTenantById(id)` | Lectura de inquilinos |
| `saveTenant(tenant)` | Upsert de inquilino |
| `deleteTenant(id)` | Elimina inquilino por ID |
| `getRentals()` / `getRentalById(id)` | Lectura de rentas |
| `saveRental(rental)` | Upsert de renta |
| `deleteRental(id)` | Elimina renta por ID |
| `setFlash(message)` / `getFlash()` | Mensajeria flash entre paginas (consume y limpia) |

**Claves de localStorage:**
- `realtor.properties` — array de propiedades
- `realtor.tenants` — array de inquilinos
- `realtor.rentals` — array de rentas
- `realtor.flash` — string o null (mensaje entre paginas)

**Seed inicial:** 6 propiedades (estados variados), 3 inquilinos, 2 rentas activas. Imagenes deterministas via `picsum.photos/seed/<id>`.

### 4.3 `ui.js` — `window.RealtorUI`

Render reutilizable de componentes visuales. No accede a `localStorage` directamente (usa `RealtorStorage.getFlash()`).

| API | Descripcion |
|---|---|
| `ICONS` | Objeto con todos los iconos SVG outline (dashboard, home, plus, users, bed, bath, dollar, mapPin, calendar, edit, trash, check, x, alert, info, image, arrowLeft, mail, phone, idCard) |
| `renderBadge(status, type)` | Badge de estado (`'property'` o `'contract'`) |
| `renderAlert(message, type)` | Alerta (`'info'` o `'error'`) |
| `renderFlash()` | Mensaje flash desde `RealtorStorage.getFlash()` |
| `renderMetricCard(icon, label, value, accent)` | Tarjeta de metrica |
| `renderPropertyCard(prop)` | Card de propiedad con imagen, badge, meta y acciones |
| `renderTenantCard(tenant)` | Card de inquilino con avatar, info y acciones |
| `renderRentalCard(rental)` | Card de renta con propiedad, inquilino, fechas y monto |
| `mountShell(activeKey)` | Shell completo: sidebar + main. Resuelve rutas dinamicamente (`pages/` desde raiz, relativas desde `pages/`). `activeKey` en `['dashboard','properties','add-property','rent-property']` |
| `renderFormField(label, name, type, value, required, placeholder)` | Campo de formulario (`text`, `number`, `email`, `date`, `textarea`, `select`) |
| `confirmAction(message, onConfirm)` | Dialogo de confirmacion via `window.confirm()` |
| `renderPageHeader(title, subtitle, backHref)` | Encabezado de pagina con boton de volver opcional |
| `renderEmptyState(icon, message)` | Estado vacio |

**Sidebar:** 5 entradas — Dashboard, Mis propiedades, Inquilinos, Nueva propiedad, Registrar renta. Estado activo por `activeKey`.

### 4.4 `properties.js` — `window.RealtorProperties`

Dominio de propiedades. Delega persistencia a `RealtorStorage`.

| API | Descripcion |
|---|---|
| `getAll()` | Todas las propiedades |
| `getById(id)` | Una propiedad por ID |
| `create(data)` | Crea propiedad (valida + persiste, asigna imagen determinista si no se proporciona) |
| `update(id, data)` | Actualiza propiedad existente |
| `remove(id)` | Elimina propiedad |
| `validate(data)` | Retorna array de errores (titulo, direccion, precio > 0, bedrooms >= 0, bathrooms >= 0) |
| `listByStatus(status)` | Filtra propiedades por estado; sin parametro retorna todas |
| `countByStatus()` | Conteo por estado `{ disponible, rentada, 'en mantenimiento' }` |

### 4.5 `tenants.js` — `window.RealtorTenants`

Dominio de inquilinos. Delega persistencia a `RealtorStorage`.

| API | Descripcion |
|---|---|
| `getAll()` | Todos los inquilinos |
| `getById(id)` | Un inquilino por ID |
| `create(data)` | Crea inquilino |
| `update(id, data)` | Actualiza inquilino existente |
| `remove(id)` | Elimina inquilino |
| `validate(data, excludeId)` | Retorna array de errores (nombre, email con regex, telefono, documento, unicidad de documentId) |
| `findByDocumentId(documentId)` | Busca inquilino por documento de identidad |
| `listTenants(search)` | Filtra inquilinos por nombre; sin parametro retorna todos |

### 4.6 `rentals.js` — `window.RealtorRentals`

Dominio de rentas. Delega persistencia a `RealtorStorage`.

| API | Descripcion |
|---|---|
| `getAll()` | Todas las rentas |
| `getById(id)` | Una renta por ID |
| `create(data)` | Crea renta y actualiza estado de propiedad a `rentada` si el contrato es `activo` |
| `update(id, data)` | Actualiza renta existente |
| `remove(id)` | Elimina renta |
| `validate(data)` | Retorna array de errores (propertyId, tenantId, fechas, monto > 0, startDate < endDate) |
| `getRentalsByProperty(propertyId)` | Rentas de una propiedad |
| `getRentalsByTenant(tenantId)` | Rentas de un inquilino |
| `countByStatus()` | Conteo por estado `{ activo, pendiente, finalizado }` |

---

## 5. Entidades de dominio

### Propiedad
`id`, `title`, `address`, `price`, `description`, `status`, `bedrooms`, `bathrooms`, `image`, `createdAt`, `updatedAt`

Estados: `disponible` | `rentada` | `en mantenimiento`

### Inquilino
`id`, `name`, `email`, `phone`, `documentId`, `notes`, `createdAt`, `updatedAt`

### Renta
`id`, `propertyId`, `tenantId`, `startDate`, `endDate`, `rentAmount`, `contractStatus`, `createdAt`

Estados de contrato: `activo` | `pendiente` | `finalizado`

---

## 6. Flujos operativos del agente

### 6.1 Como contribuir cambios

1. Identificar la spec activa en `.specify/specs/`.
2. Leer en orden: `constitution.md` → `spec.md` → `plan.md` → `tasks.md`.
3. Trabajar solo sobre checks pendientes (`- [ ]`) en `tasks.md`.
4. Implementar tarea por tarea, marcando cada check al completarse realmente.
5. No implementar funcionalidades fuera de `spec.md`.
6. Todo el codigo funcional va dentro de `/app`.
7. Respetar el patron IIFE y la separacion de responsabilidades.
8. Toda persistencia debe pasar por `storage.js`.

### 6.2 Como validar cambios

1. Verificar que `app/index.html` abre correctamente con `file://`.
2. Confirmar que no se introdujeron `import`/`export` ESM.
3. Confirmar que solo `storage.js` accede a `localStorage`.
4. Verificar que las claves de localStorage usan el prefijo `realtor.`.
5. Confirmar que no hay dependencias externas (npm, CDN, frameworks).
6. Validar consistencia entre codigo y documentos `.specify`.

### 6.3 Como mantener la consistencia

1. Si no hay tareas pendientes en `tasks.md`, no reimplementar.
2. En su lugar, validar consistencia entre constitucion, spec, plan, tasks y codigo existente.
3. Ejecutar `sync-agent.prompt.md` para mantener `AGENTS.md` actualizado.
4. Ante cualquier conflicto, `constitution.md` prevalece sobre `spec.md`, que prevalece sobre `plan.md`.

---

## 7. Reglas de Spec-Driven Development (SDD)

1. `.specify/` es la **fuente de la verdad**. Ningun cambio se implementa sin estar descrito en la spec activa.
2. La **constitucion** (`.specify/memory/constitution.md`) contiene las reglas inmutables. Ninguna spec, plan o tarea puede contradecirla.
3. El **plan** (`plan.md`) detalla arquitectura y decisiones tecnicas. No redefine restricciones de la constitucion.
4. Las **tareas** (`tasks.md`) son la lista de trabajo ejecutable. Solo se trabaja sobre items `- [ ]`.
5. Cada tarea completada se marca `- [x]` **solo cuando realmente esta terminada**.
6. Despues de cada cambio, se explica que tarea se completo y que archivos se modificaron.
7. Si no hay tareas pendientes, se valida consistencia en lugar de reimplementar.

---

## 8. Archivos criticos y su proposito

| Archivo | Proposito |
|---|---|
| `.specify/memory/constitution.md` | Reglas inmutables del proyecto (stack, estructura, patrones, entidades) |
| `.specify/specs/001-create-foundation/spec.md` | Spec: cimientos del proyecto (implement) |
| `.specify/specs/001-create-foundation/plan.md` | Plan tecnico: arquitectura, decisiones, trazabilidad |
| `.specify/specs/001-create-foundation/tasks.md` | Lista de tareas ejecutables (todas completadas) |
| `.specify/specs/002-manage-properties/spec.md` | Spec: gestion de propiedades (implement) |
| `.specify/specs/002-manage-properties/plan.md` | Plan tecnico: listado, alta, edicion, filtro |
| `.specify/specs/002-manage-properties/tasks.md` | Tareas de propiedades (todas completadas) |
| `.specify/specs/003-manage-tenants/spec.md` | Spec: gestion de inquilinos (implement) |
| `.specify/specs/003-manage-tenants/plan.md` | Plan tecnico de inquilinos |
| `.specify/specs/003-manage-tenants/tasks.md` | Tareas de inquilinos (todas completadas) |
| `.specify/specs/004-manage-rentals/spec.md` | Spec: gestion de rentas (implement) |
| `.specify/specs/004-manage-rentals/plan.md` | Plan tecnico de rentas |
| `.specify/specs/004-manage-rentals/tasks.md` | Tareas de rentas (todas completadas) |
| `.github/copilot-instructions.md` | Instrucciones de trabajo para el agente en este repo |
| `.github/prompts/execute-spec.prompt.md` | Plantilla reutilizable para ejecutar specs |
| `.github/prompts/sync-agent.prompt.md` | Flujo que mantiene este `AGENTS.md` sincronizado |
| `app/index.html` | Punto de entrada de la aplicacion |
| `app/css/styles.css` | Design system completo (tokens CSS, layout, componentes) |
| `app/js/storage.js` | Capa unica de persistencia en localStorage |
| `app/js/ui.js` | Componentes visuales reutilizables |
| `app/js/app.js` | Orquestacion, routing y handlers CRUD |
| `app/js/properties.js` | Dominio de propiedades |
| `app/js/tenants.js` | Dominio de inquilinos |
| `app/js/rentals.js` | Dominio de rentas |

---

## 9. Ultima sincronizacion

- **Fecha:** 2026-06-08
- **Accion:** Actualizacion post-implementacion de specs 003 y 004
- **Cambios detectados:**
  - Spec `003-manage-tenants` implementada: 18/18 tareas completadas.
    - `tenants.js`: nuevas funciones `findByDocumentId`, `listTenants`, `validate` con regex de email y unicidad de `documentId`.
    - `app.js`: barra de busqueda por nombre en `renderTenantsList`, `searchTenants`, confirmacion en `handleEditTenant`.
    - `ui.js`: nueva entrada "Inquilinos" en sidebar.
    - `css`: estilos `.filter-bar__search`.
  - Spec `004-manage-rentals` implementada: 9/9 tareas completadas.
    - `rentals.js`: `create()` ahora actualiza estado de propiedad a `rentada` cuando el contrato es `activo`.
    - `app.js`: `renderRentProperty` con contexto visual de propiedad, warning de contrato activo, preseleccion por `?id=`, confirmacion en `handleAddRental`.
  - Todas las 4 specs (001-004) estan en estado `implement`.
- **Archivos considerados:** 26 archivos (`.specify/specs/` con 4 specs, `/app` con 6 JS, 1 CSS, 7 HTML, `.github/` con 3 archivos).
- **Alineacion:** Confirmada con `.specify/memory/constitution.md`, specs 001/002/003/004, y `.github/copilot-instructions.md`.
