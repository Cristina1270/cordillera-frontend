
## Objetivo

Necesito que construyas la **estructura base del frontend web** de mi proyecto **frontWeb** usando **Ionic + Angular**, y que además generes el **diseño inicial de las pantallas principales**.

⚠️ Este proyecto es **solo la web para clientes**.
No es la app móvil.
No debes mezclar funcionalidades de usuarios internos en este proyecto.

---

## Contexto funcional del sistema

Este frontend forma parte del proyecto **Grupo Cordillera**, cuya solución final ya fue definida por el equipo.

Según el diseño del proyecto:

* existe un **portal web para clientes externos**
* existe una **app móvil para operadores internos**
* el backend ya está construido
* el frontend debe basarse en ese backend real, no en una interpretación genérica del caso

La solución funcional definida por el equipo contempla para la web:

* e-commerce / catálogo de productos
* historial de compras/pedidos
* soporte al cliente
* autenticación de clientes

Y para la app móvil contempla operadores internos con roles y dashboard.
Por lo tanto, este proyecto web **no debe incluir dashboard interno**. 

---

## Alcance de este proyecto web

### Sí incluye

* Home público
* Catálogo de productos
* Detalle de producto
* Login cliente
* Registro cliente
* Recuperación de contraseña
* Perfil del cliente
* Historial de pedidos
* Tickets de soporte

### No incluye

* Dashboard ejecutivo
* Gestión de inventario
* Ventas POS
* Gestión de usuarios internos
* Finanzas
* Reportes internos
* Menú lateral tipo backoffice
* Módulos para ADMIN, CAJERO, BODEGUERO, SUPERVISOR_FINANCIERO o AGENTE_SOPORTE

---

## Backend real a consumir

Usa estas rutas reales del backend ya implementado:

### Auth

* `POST /api/auth/login`
* `POST /api/auth/logout`
* `GET /api/auth/me`

### Productos

* `GET /api/productos?q=&categoriaId=&page=&size=`
* `GET /api/productos/{id}`
* `GET /api/productos/sku/{sku}`

### Ventas / pedidos

* `POST /api/ventas`
* `GET /api/ventas/{id}`
* `GET /api/ventas/cliente/{clienteId}`

### Clientes / tickets

* `GET /api/clientes/{id}/tickets`
* `POST /api/clientes/tickets`
* `PUT /api/clientes/tickets/{id}/estado`

### Formato de respuesta del backend

Éxito:

```json
{
  "status": "success",
  "data": {},
  "timestamp": "2026-03-25T10:00:00Z"
}
```

Error:

```json
{
  "status": "error",
  "message": "...",
  "code": "ERR_CODE",
  "timestamp": "..."
}
```

Estas rutas y formatos ya existen en el backend y deben respetarse.  

---

## Reglas de autenticación

El backend maneja estos roles:

* ADMIN
* BODEGUERO
* CAJERO
* SUPERVISOR_FINANCIERO
* AGENTE_SOPORTE
* CLIENTE

### Regla para este proyecto

Solo `CLIENTE` debe poder usar esta web.

Si el login devuelve cualquier rol distinto de `CLIENTE`, debes:

* bloquear el acceso
* mostrar un mensaje claro indicando que ese perfil corresponde a otra aplicación

La autenticación debe funcionar con:

1. `POST /api/auth/login`
2. guardar token
3. `GET /api/auth/me`
4. guardar usuario autenticado
5. validar rol

El backend usa JWT y `/me` devuelve información del usuario autenticado.  

---

## Flujo esperado de la web

### Usuario no autenticado

Puede navegar por:

* `/`
* `/catalogo`
* `/producto/:id`
* `/ayuda`

### Acción privada

Si intenta:

* iniciar compra
* ver historial
* crear ticket
* entrar a perfil

debe abrirse un **modal de autenticación**.

### Login / Registro

* login por email y contraseña
* registro cliente
* posibilidad de volver al login tras registrarse

### Usuario autenticado

Puede acceder a:

* `/client/home`
* `/client/pedidos`
* `/client/pedidos/:id`
* `/client/tickets`
* `/client/tickets/nuevo`
* `/client/perfil`

### Navegación pública

Aunque esté autenticado, el cliente puede seguir navegando por:

* `/`
* `/catalogo`
* `/producto/:id`

### Logout

Debe:

* eliminar token
* limpiar sesión
* restringir acceso a rutas privadas

---

## Estructura de carpetas que debes crear

Quiero que crees esta estructura dentro de `src/app/`:

```text
src/app/
  public/
    home/
    catalogo/
    producto-detalle/
    ayuda/

  auth/
    client-login/
    register-client/
    forgot-password/
    components/
      client-auth-modal/

  client/
    shell/
    home/
    pedidos/
    pedido-detalle/
    tickets/
    ticket-nuevo/
    perfil/

  core/
    guards/
      auth.guard.ts
      guest.guard.ts
      role.guard.ts

    interceptors/
      auth.interceptor.ts

    services/
      auth.service.ts
      session.service.ts
      user.service.ts
      productos.service.ts
      pedidos.service.ts
      tickets.service.ts

    models/
      auth.models.ts
      user.models.ts
      role.models.ts
      producto.models.ts
      pedido.models.ts
      ticket.models.ts
      api-response.models.ts

  shared/
    components/
      app-logo/
      loading-spinner/
      empty-state/
      page-header/
      product-card/
      auth-required-banner/
```

---

## Diseño visual que debes generar

Diseño visual que debes generar

Quiero un diseño visual inspirado en una tienda premium de tecnología y hogar inteligente, con una estética moderna, comercial y aspiracional.

La referencia visual debe transmitir:

innovación
tecnología accesible
hogar inteligente
productos premium
interfaz limpia y atractiva para cliente final
Estilo visual general

El diseño debe seguir estas reglas:

Look comercial, no administrativo
Hero principal oscuro con sensación premium
Cards blancas flotantes para destacar productos y promociones
Tipografía grande y contundente en títulos principales
Botones redondeados y bien visibles
Gradientes suaves en CTAs y zonas destacadas
Microdetalles visuales como badges, etiquetas de stock, descuentos y rating
Grilla o patrón técnico sutil en el fondo del hero para reforzar el concepto tecnológico
Sensación general de “smart living / hogar conectado / gadgets premium”

### Lineamientos visuales

* estilo limpio y profesional
* responsive
* orientado a cliente final
* nada de look “sistema interno”
* usar componentes de Ionic
* layout claro con buen espacio visual
* formularios con validaciones visibles
* cards de productos agradables
* navegación simple

### Pantallas a diseñar inicialmente

1. Home público
2. Catálogo
3. Detalle de producto
4. Modal de login/registro
5. Login cliente
6. Registro cliente
7. Home del cliente autenticado
8. Pedidos
9. Tickets
10. Perfil

---

## Qué necesito exactamente

Quiero que hagas esto por pasos:

### Paso 1

Genera la estructura completa de carpetas y archivos base del proyecto.

### Paso 2

Genera el routing base.

### Paso 3

Genera los models.

### Paso 4

Genera services:

* auth
* session
* user
* productos
* pedidos
* tickets

### Paso 5

Genera:

* auth guard
* guest guard
* role guard
* auth interceptor

### Paso 6

Genera el diseño base de:

* home
* catálogo
* detalle producto
* login
* registro
* modal auth
* pedidos
* tickets
* perfil

---

## Reglas de implementación

* No cambies la arquitectura indicada
* No agregues módulos internos
* No incluyas dashboard ni sidemenu corporativo
* No crees carpetas fuera de esta estructura sin justificarlo
* Usa buenas prácticas Angular/Ionic
* Incluye imports completos
* Usa TypeScript tipado
* Mantén separación clara entre UI y lógica
* Código limpio y modular

---

## Forma de respuesta esperada

Quiero que respondas:

1. archivo por archivo
2. indicando la ruta exacta
3. con el contenido completo
4. sin saltarte imports
5. respetando la estructura ya definida

Empieza por el **Paso 1: estructura completa + archivos base**.
