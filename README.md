# Rilakkuma Store

Aplicación de tienda en línea construida con React, Vite y Firebase. Permite explorar productos, gestionar un carrito y consultar información del equipo.

## Requisitos

- Node.js y npm
- Un proyecto de Firebase con Authentication y Cloud Firestore habilitados

## Instalación y ejecución

```bash
npm install
npm run dev
```

Vite muestra en la terminal la dirección local para abrir la aplicación.

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la compilación de producción |
| `npm run lint` | Ejecuta Oxlint |

## Firebase

La inicialización de Firebase está en `src/firebase/config.js`. Para usar otro proyecto, actualiza allí la configuración de la aplicación web y habilita Authentication y Cloud Firestore en Firebase Console.

La autenticación utiliza correo electrónico y contraseña. El rol de cada cuenta se consulta en el documento `usuarios/{uid}`:

```json
{
  "rol": "admin"
}
```

Las cuentas sin documento de usuario reciben el rol `user`. La aplicación oculta las funciones administrativas a otros roles; configura también las reglas de Firestore para proteger las escrituras y los datos. No publiques credenciales de cuentas de servicio en el cliente.

### Colecciones de Firestore

- **`Productos nacionales`**: productos con campos como `nombre`, `precio`, `stock`, `imagen`, `categoria` y `descuentoPorcentaje`. El campo `oferta` identifica los productos que aparecen en ofertas.
- **`nosotros`**: integrantes del equipo; usa `nombre`, `puesto`, `email` y `foto`.
- **`cupones`**: cupones con `codigo` y `porcentaje`. `productosIds` limita los artículos elegibles; si está vacío, el cupón se considera para todos. `aplicarEnOferta` determina si también se admite en productos en oferta.
- **`usuarios`**: documentos identificados por el UID de Firebase Authentication, con el campo `rol`.

## Funcionalidades

- Catálogo, detalle de productos y ofertas.
- Carrito con imágenes, control de cantidad según stock y aplicación de cupones elegibles.
- Checkout de prueba con opciones **Tarjeta (prueba)** y **Mercado Pago (prueba)**. No realiza cobros reales; al completar una compra descuenta el stock de Firestore.
- Inicio de sesión, registro y perfil de usuario.
- Gestión administrativa de productos y cupones.
- Sección Nosotros con datos leídos desde Firestore.

## Rutas principales

| Ruta | Contenido |
| --- | --- |
| `/` | Inicio y productos en oferta |
| `/productos` | Catálogo |
| `/productos/:id` | Detalle de producto |
| `/nosotros` | Equipo |
| `/carrito` | Carrito de compras |
| `/pago` | Medios de pago de prueba |
| `/login` y `/registro` | Acceso y creación de cuenta |
| `/perfil` | Perfil de usuario autenticado |
| `/gestion` | Gestión de productos para administradores |
| `/admin/cupones` | Gestión de cupones para administradores |
