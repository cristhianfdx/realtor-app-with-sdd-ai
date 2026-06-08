# Realtor — Gestión de Renta de Propiedades

> Aplicación web de gestión de renta de propiedades construida con **Spec-Driven Development (SDD)** e **Inteligencia Artificial**.

---

## ¿Qué es este proyecto?

Realtor es una aplicación web completa para administrar propiedades en renta, inquilinos y contratos. Permite:

- **Gestionar propiedades**: registrar, editar, filtrar por estado y visualizar en un grid responsive.
- **Gestionar inquilinos**: registrar, editar, buscar por nombre y validar unicidad de documento de identidad.
- **Gestionar rentas**: registrar contratos de renta con validación de fechas, montos y actualización automática del estado de la propiedad.

Todo con persistencia local en el navegador, sin necesidad de servidor ni backend.

---

## Stack Tecnológico

| Categoría | Tecnología |
|---|---|
| **Lenguajes** | HTML5, CSS3, JavaScript vanilla |
| **Frameworks** | Ninguno (prohibido por diseño) |
| **Persistencia** | `localStorage` del navegador |
| **Estilos** | CSS custom properties (design system propio) |
| **Iconografía** | SVG inline (outline) |
| **Build** | Ninguno — se abre directamente con `file://` |

### Restricciones arquitectónicas

- Sin frameworks (React, Vue, Angular, jQuery).
- Sin gestores de paquetes (npm, yarn, pnpm).
- Sin TypeScript ni preprocesadores CSS.
- Sin backend ni APIs externas.
- Módulos JS como **IIFE** que exponen API en `window.RealtorXxx`.
- Solo `storage.js` accede a `localStorage`.

---

## Cómo ejecutar

1. Clona o descarga el repositorio.
2. Abre `app/index.html` directamente en tu navegador (doble clic).
3. No requiere servidor web ni pasos de build.

```bash
# Opcional: abrir desde terminal
open app/index.html        # macOS
xdg-open app/index.html    # Linux
start app/index.html       # Windows
```

---

## Estructura del proyecto

```
realtor/
├── .github/
│   ├── copilot-instructions.md      # Reglas de trabajo para el agente de IA
│   └── prompts/
│       ├── execute-spec.prompt.md   # Plantilla para ejecutar specs
│       └── sync-agent.prompt.md     # Flujo de sincronización de AGENTS.md
├── .specify/
│   ├── memory/
│   │   └── constitution.md        # Reglas inmutables del proyecto
│   └── specs/
│       ├── 001-create-foundation/   # Cimientos (implementado)
│       ├── 002-manage-properties/   # Gestión de propiedades (implementado)
│       ├── 003-manage-tenants/      # Gestión de inquilinos (implementado)
│       └── 004-manage-rentals/      # Gestión de rentas (implementado)
├── app/
│   ├── index.html                   # Dashboard / punto de entrada
│   ├── css/
│   │   └── styles.css               # Design system completo
│   ├── js/
│   │   ├── app.js                   # Bootstrap, routing y handlers CRUD
│   │   ├── storage.js               # Única capa de persistencia (localStorage)
│   │   ├── ui.js                    # Componentes visuales reutilizables
│   │   ├── properties.js            # Dominio: propiedades
│   │   ├── tenants.js               # Dominio: inquilinos
│   │   └── rentals.js               # Dominio: rentas
│   └── pages/
│       ├── properties.html          # Listado de propiedades
│       ├── add-property.html        # Alta de propiedad
│       ├── edit-property.html       # Edición de propiedad
│       ├── tenants.html             # Listado de inquilinos
│       ├── add-tenant.html          # Alta de inquilino
│       ├── edit-tenant.html         # Edición de inquilino
│       └── rent-property.html       # Registro de renta
└── AGENTS.md                        # Guía para agentes de código (IA)
```

---

## Spec-Driven Development (SDD)

Este proyecto utiliza **Spec-Driven Development**, una metodología donde la especificación es la fuente de la verdad y guía todo el desarrollo.

### ¿Cómo funciona?

1. **Constitución** (`.specify/memory/constitution.md`): define las reglas inmutables del proyecto — stack, entidades, patrones, límites.
2. **Specs** (`.specify/specs/<nombre>/spec.md`): cada capacidad de negocio tiene su propia spec con criterios de aceptación.
3. **Planes** (`plan.md`): detallan la arquitectura y decisiones técnicas para implementar la spec.
4. **Tareas** (`tasks.md`): lista de trabajo ejecutable con checks pendientes (`- [ ]`) y completados (`- [x]`).

### Flujo de trabajo

```
constitution.md → spec.md → plan.md → tasks.md → código → validación
```

- Solo se trabaja sobre tareas pendientes (`- [ ]`).
- Cada tarea completada se marca `- [x]` **solo cuando realmente está terminada**.
- Si no hay tareas pendientes, se valida consistencia en lugar de reimplementar.
- Todo conflicto se resuelve con: `constitution.md` > `spec.md` > `plan.md`.

---

## Inteligencia Artificial en el flujo de desarrollo

Este proyecto está diseñado para ser desarrollado y mantenido por **agentes de código con IA** (como GitHub Copilot). La IA opera dentro de un marco estricto:

### Instrucciones para la IA

- `.github/copilot-instructions.md`: reglas de trabajo obligatorias.
- `AGENTS.md`: guía completa con APIs, flujos y convenciones.
- Prompts reutilizables en `.github/prompts/`:
  - `execute-spec.prompt.md`: ejecuta una spec leyendo sus documentos y completando tareas.
  - `sync-agent.prompt.md`: mantiene `AGENTS.md` sincronizado con el estado real del repo.

### ¿Qué hace la IA?

1. Lee la spec activa y sus documentos en orden.
2. Inspecciona el estado actual del código.
3. Implementa solo las tareas pendientes.
4. Marca tareas como completadas.
5. Actualiza `AGENTS.md` para reflejar cambios.
6. Valida consistencia entre código y documentos.

### Ventajas de este enfoque

- **Trazabilidad**: cada línea de código tiene una spec y una tarea asociada.
- **Consistencia**: la IA no inventa funcionalidades fuera de la spec.
- **Mantenibilidad**: `AGENTS.md` permite que cualquier agente entienda el proyecto rápidamente.
- **Evolución gradual**: las specs se implementan una a una, sin reescribir código existente.

---

## Funcionalidades implementadas

| Spec | Capacidad | Estado |
|---|---|---|
| `001-create-foundation` | Cimientos: design system, persistencia, seed, shell | ✅ Implementado |
| `002-manage-properties` | CRUD de propiedades, filtro por estado, grid 3 columnas | ✅ Implementado |
| `003-manage-tenants` | CRUD de inquilinos, búsqueda por nombre, validación de email y documento | ✅ Implementado |
| `004-manage-rentals` | Registro de rentas, contexto visual de propiedad, warning de contrato activo | ✅ Implementado |

---

## Datos de prueba

Al primer inicio, si no hay datos en `localStorage`, se genera automáticamente:

- **6 propiedades** con estados variados (`disponible`, `rentada`, `en mantenimiento`).
- **3 inquilinos** con datos realistas.
- **2 rentas activas** que vinculan propiedades e inquilinos.

Las imágenes son deterministas vía `https://picsum.photos/seed/<id>/800/500`.

---

## Licencia

MIT — Uso libre para fines educativos y comerciales.

---

> Generado y mantenido con **Spec-Driven Development** e **Inteligencia Artificial**.
