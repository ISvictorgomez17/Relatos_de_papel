# Relatos de Papel

Relatos de Papel es una aplicación web de demostración para explorar un catálogo de libros, consultar sus detalles y formatos, y simular una compra. Está construida como una SPA con React y Vite. El catálogo, la cuenta y los pedidos no están conectados a un servicio de servidor: la aplicación usa datos incluidos en el repositorio y almacenamiento local del navegador.

## Tabla de contenido

- [Alcance y estado](#alcance-y-estado)
- [Tecnologías](#tecnologías)
- [Arquitectura](#arquitectura)
- [Funcionalidades](#funcionalidades)
- [Rutas](#rutas)
- [Datos, estado y persistencia](#datos-estado-y-persistencia)
- [Seguridad y limitaciones](#seguridad-y-limitaciones)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Convenciones observadas](#convenciones-observadas)
- [Hoja de ruta posible](#hoja-de-ruta-posible)
- [Aspectos no verificables](#aspectos-no-verificables)

## Alcance y estado

La interfaz permite navegar por una portada, catálogo y detalle de libros; filtrar el catálogo; mantener un carrito entre recargas; iniciar una sesión demostrativa; y consultar un perfil con pedidos de ejemplo. El flujo termina en una confirmación simulada y el vaciado del carrito.

| Estado | Funcionalidades |
| --- | --- |
| Implementadas en el frontend | Portada, catálogo estático, búsqueda por título, filtro por género, detalle de libro, selección de formato/cantidad, carrito persistente, pantalla conjunta de login y registro demostrativos, y rutas protegidas para checkout y perfil. |
| Simuladas o con datos de ejemplo | Autenticación y alta de cuenta; confirmación de compra; catálogo y pedidos del perfil. |
| Parciales | Perfil: muestra identidad de la sesión local y tres pedidos precargados; el checkout resume el carrito, pero no recoge dirección ni datos de pago. Las cuentas registradas solo se reconocen durante la sesión en memoria de la aplicación. |
| Pendientes en el código revisado | Backend/API, persistencia real de usuarios y pedidos, recuperación de contraseña, pago, edición de cuenta, inventario consultado en servidor y gestión real de novedades. |

## Tecnologías

Las versiones siguientes corresponden a las entradas resueltas en `package-lock.json` al momento de la inspección. `package.json` usa `latest` para varias dependencias, por lo que una futura regeneración del lockfile podría cambiar esas versiones.

| Tecnología | Versión bloqueada | Uso |
| --- | --- | --- |
| React | 19.3.1 | Componentes e interfaz. |
| React DOM | 19.3.1 | Montaje de React en el DOM. |
| Vite | 8.4.2 | Servidor de desarrollo y compilación. |
| `@vitejs/plugin-react` | 6.3.1 | Integración de React con Vite. |
| React Router DOM | 7.18.7 | Enrutamiento en el navegador. |
| Lucide React | 1.91.0 | Iconos. |
| JavaScript (ES modules) | — | Lenguaje de la aplicación; no se configura TypeScript. |
| CSS | — | Estilos globales, diseño adaptable y componentes visuales. |

Las tipografías DM Sans y Playfair Display se solicitan a Google Fonts desde `index.html` y `src/styles/global.css`, por lo que dependen de acceso a ese servicio.

## Arquitectura

La aplicación es una SPA. `src/main.jsx` monta React, configura `BrowserRouter` y envuelve la aplicación en `AuthProvider` y `CartProvider`. `App.jsx` declara las rutas, agrupadas dentro del layout compartido. Las vistas leen datos de `src/data` y estado compartido de los contextos; `useLocalStorage` sincroniza parte de ese estado con el almacenamiento del navegador.

```mermaid
flowchart TD
    HTML["index.html"] --> Main["src/main.jsx"]
    Main --> Router["BrowserRouter"]
    Router --> Auth["AuthProvider"]
    Auth --> Cart["CartProvider"]
    Cart --> App["App.jsx: rutas"]
    App --> Layout["Layout: Header + Outlet + Footer"]
    Layout --> Pages["Páginas: Landing, Login, Catalog, BookDetail, Cart, Checkout, Profile, NotFound"]
    Pages --> Components["Componentes de libros, carrito y comunes"]
    Pages --> Data["src/data: libros y pedidos de ejemplo"]
    Auth --> Storage["useLocalStorage → localStorage: rp_user"]
    Cart --> Storage2["useLocalStorage → localStorage: rp_cart"]
    App --> Guard["ProtectedRoute → Checkout y Profile"]
```

### Componentes y estado

- **Layout:** `Header`, `Outlet` y `Footer` se comparten en las rutas, incluida la vista 404.
- **Libros:** `BookGrid` presenta `BookCard`; `BookCover` dibuja una cubierta estilizada con CSS; `SearchBar` controla el campo de búsqueda.
- **Carrito:** `CartItem` presenta y modifica una línea; `CartSummary` calcula la presentación del subtotal, descuento fijo de cero y total.
- **Estado global:** `AuthContext` comparte usuario, login y logout. `CartContext` comparte líneas, operaciones de carrito, conteo y total. Ambos exponen hooks (`useAuth` y `useCart`) basados en `useContext`.
- **Estado local de vistas:** `useState` controla, entre otros, búsqueda, género, formato, cantidad, mensajes del formulario y estado del botón de checkout. `useMemo` se usa para filtrar libros y calcular el total del carrito.
- **Hook propio:** `useLocalStorage` inicializa estado desde `localStorage`, maneja errores de lectura JSON y escribe cada cambio. Los hooks de React visibles en el código incluyen `useState`, `useEffect`, `useContext`, `useMemo`; se usan también hooks de React Router como `useNavigate`, `useLocation` y `useParams`.

## Funcionalidades

### Portada

- **Objetivo:** presentar la librería y dirigir al catálogo.
- **Funcionamiento:** `Landing` muestra contenido promocional, enlaces al catálogo y los primeros tres libros del arreglo estático.
- **Elementos:** `Landing`, `BookGrid`, `BookCard`, `BookCover`, `Header` y `Footer`.
- **Datos y límites:** usa `books` de `src/data/books.js`. El contenido promocional es estático.
- **Estado:** implementada como vista de frontend.

### Inicio de sesión y registro

- **Objetivo:** crear el estado de usuario que habilita las vistas protegidas.
- **Objetivo:** dar acceso a una cuenta demostrativa o crear una cuenta desde la misma pantalla.
- **Funcionamiento:** `Login` muestra dos paneles simultáneos en escritorio. El acceso valida campos obligatorios y formato de correo; acepta cualquier contraseña no vacía, crea un usuario genérico (o el nombre registrado en la sesión actual) y navega a la ruta solicitada o a `/perfil`. El registro valida nombre y apellido, correo, contraseña de al menos ocho caracteres y confirmación; rechaza correos ya registrados durante la sesión actual, activa esa cuenta y muestra confirmación con acceso al perfil. “¿Olvidaste tu contraseña?” informa que la recuperación estará disponible al integrar autenticación.
- **Elementos:** `Login`, `AuthContext`, `useLocalStorage` y `ProtectedRoute`. El encabezado y pie se mantienen mediante `Layout`.
- **Datos y límites:** la contraseña nunca se persiste ni se valida en un servidor. La sesión no sensible `{ name, email }` permanece en `rp_user`; la lista de cuentas registradas existe solo en memoria y se pierde al recargar. Por ello el control de duplicados y los nombres registrados no son persistentes y el login sigue siendo demostrativo. La recuperación no envía correos.
- **Estado:** formularios implementados en frontend; identidad y autenticación simuladas.

### Catálogo y búsqueda

- **Objetivo:** explorar libros disponibles en los datos incluidos.
- **Funcionamiento:** `Catalog` filtra por coincidencia de título sin distinguir mayúsculas y por un género seleccionado. El campo de búsqueda puede limpiarse; el selector se genera a partir de los géneros presentes.
- **Elementos:** `Catalog`, `SearchBar`, `BookGrid`, `BookCard` y `BookCover`.
- **Datos y límites:** seis registros de `src/data/books.js`; no hay búsqueda por autor, paginación, ordenamiento ni consulta remota. El enlace “Novedades” del encabezado lleva al mismo catálogo sin filtro de novedades.
- **Estado:** implementado sobre datos estáticos.

### Detalle de libro

- **Objetivo:** consultar una obra y elegir formato y cantidad antes de añadirla al carrito.
- **Funcionamiento:** `BookDetail` obtiene el `id` de `/libros/:id`, busca el registro local, permite elegir formato físico o digital y cantidad mínima de uno, y agrega esa cantidad al carrito. Un identificador inexistente presenta un mensaje con enlace al catálogo.
- **Elementos:** `BookDetail`, `BookCover` y `CartContext`.
- **Datos y límites:** título, autor, género, descripción y precios físicos/digitales provienen de `books.js`. La disponibilidad mostrada es fija; no se consulta ni descuenta inventario.
- **Estado:** implementado en frontend.

### Carrito

- **Objetivo:** revisar, ajustar y eliminar productos seleccionados.
- **Funcionamiento:** las líneas se identifican por combinación de libro y formato. Añadir la misma combinación incrementa su cantidad. Se puede cambiar la cantidad (mínimo uno) o eliminar una línea; el conteo y total se calculan en el contexto.
- **Elementos:** `Cart`, `CartItem`, `CartSummary` y `CartContext`.
- **Datos y límites:** líneas guardadas bajo `rp_cart` en `localStorage`. El descuento se muestra como cero. El carrito es local al navegador y no reserva inventario ni se sincroniza entre usuarios o dispositivos.
- **Estado:** implementado en frontend con persistencia local.

### Checkout

- **Objetivo:** revisar el carrito y simular la confirmación de un pedido.
- **Funcionamiento:** requiere usuario local y carrito no vacío. Muestra las líneas, el usuario y el total; al confirmar, muestra un `alert`, vacía el carrito y vuelve al catálogo.
- **Elementos:** `Checkout`, `CartSummary`, `CartContext`, `AuthContext` y `ProtectedRoute`.
- **Datos y límites:** no hay formulario de dirección, selección de envío, pasarela de pagos ni creación persistente de pedidos. La confirmación no representa una transacción real.
- **Estado:** simulada.

### Perfil e historial de pedidos

- **Objetivo:** mostrar la identidad de la sesión y ejemplos de pedidos.
- **Funcionamiento:** `Profile` presenta nombre/correo del contexto de autenticación y los registros disponibles en `initialOrders` (tres actualmente). La etiqueta “Últimos cinco” no implica que existan cinco registros; el código limita la lista a cinco.
- **Elementos:** `Profile`, `AuthContext` y `src/data/orders.js`.
- **Datos y límites:** los pedidos son estáticos y no se filtran por usuario. Las compras realizadas desde checkout no se añaden al historial.
- **Estado:** parcial, con pedidos de ejemplo.

### Navegación y protección de rutas

`BrowserRouter` gestiona las rutas del cliente. El componente `ProtectedRoute` comprueba si existe un usuario guardado y, si no, redirige a `/login`. Se aplica a `/checkout` y `/perfil`. La página `/carrito` y las demás rutas no están protegidas. La protección depende exclusivamente del estado manipulable del navegador, así que es una restricción de interfaz y no un control de acceso seguro.

## Rutas

| Ruta | Vista | Acceso |
| --- | --- | --- |
| `/` | Portada (`Landing`) | Público |
| `/login` | Inicio de sesión y registro (`Login`) | Público |
| `/catalogo` | Catálogo (`Catalog`) | Público |
| `/libros/:id` | Detalle de libro (`BookDetail`) | Público |
| `/carrito` | Carrito (`Cart`) | Público |
| `/checkout` | Checkout (`Checkout`) | Protegido por `ProtectedRoute` |
| `/perfil` | Perfil y pedidos de ejemplo (`Profile`) | Protegido por `ProtectedRoute` |
| Cualquier otra | 404 (`NotFound`) | Público |

Las rutas están dentro de `Layout`, por lo que comparten encabezado y pie. Al acceder a una ruta protegida sin usuario, se redirige a `/login`; el login usa el estado de navegación `from` para volver a la ubicación solicitada tras el acceso demostrativo.

## Datos, estado y persistencia

- `src/data/books.js` contiene seis libros con identificador numérico, título, autor, género, descripción, precios, color de cubierta y campo `available`.
- `src/data/orders.js` contiene tres pedidos de muestra, con fecha, estado, total e items descriptivos.
- `rp_user` almacena el objeto de usuario de demostración (solo nombre y correo) o `null`.
- Las cuentas creadas durante la sesión de ejecución se mantienen en memoria dentro de `AuthContext`; no persisten tras recargar y no incluyen contraseñas.
- `rp_cart` almacena las líneas del carrito. Cada línea contiene la clave, el libro, formato, precio y cantidad.
- No existe un servicio API ni base de datos referenciado por la aplicación. Los cambios de pedidos no se persisten.

## Seguridad y limitaciones

La autenticación es demostrativa: el login acepta cualquier correo válido y contraseña no vacía. El registro comprueba duplicados solo contra cuentas creadas en la memoria de la sesión actual (y el usuario activo); no hay registro remoto. La contraseña se usa únicamente para validar el formulario y nunca se almacena. El nombre y correo de sesión se guardan en `localStorage`, que no ofrece protección de secretos frente a scripts del mismo origen o acceso al perfil del navegador. El carrito también se guarda allí.

`ProtectedRoute` mejora la navegación de la interfaz, pero no protege datos ni operaciones de backend; no hay backend en este proyecto. No se identificaron gestión de tokens, autorización del servidor, procesamiento de pagos ni validación de pedidos en servidor. Por tanto, esta implementación no debe considerarse autenticación ni comercio electrónico listo para producción.

## Estructura del proyecto

```text
relatos-de-papel/
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── books/
    │   │   ├── BookCard.jsx
    │   │   ├── BookGrid.jsx
    │   │   └── SearchBar.jsx
    │   ├── cart/
    │   │   ├── CartItem.jsx
    │   │   └── CartSummary.jsx
    │   ├── common/
    │   │   ├── BookCover.jsx
    │   │   └── ProtectedRoute.jsx
    │   └── layout/
    │       ├── Footer.jsx
    │       ├── Header.jsx
    │       └── Layout.jsx
    ├── context/
    │   ├── AuthContext.jsx
    │   └── CartContext.jsx
    ├── data/
    │   ├── books.js
    │   └── orders.js
    ├── hooks/
    │   └── useLocalStorage.js
    ├── pages/
    │   ├── BookDetail.jsx
    │   ├── Cart.jsx
    │   ├── Catalog.jsx
    │   ├── Checkout.jsx
    │   ├── Landing.jsx
    │   ├── Login.jsx
    │   ├── NotFound.jsx
    │   └── Profile.jsx
    └── styles/
        └── global.css
```

- **`src/pages/`**: vistas asociadas a las rutas.
- **`src/components/`**: piezas reutilizables organizadas por dominio (`books`, `cart`, `common`, `layout`).
- **`src/context/`**: estado compartido de autenticación demostrativa y carrito.
- **`src/hooks/`**: hook para sincronización con `localStorage`.
- **`src/data/`**: catálogo y pedidos estáticos de muestra.
- **`src/styles/global.css`**: estilos globales, paleta, tipografía, componentes y breakpoints responsive.
- **`src/main.jsx` y `src/App.jsx`**: montaje/configuración global y mapa de rutas.
- **`vite.config.js`**: configuración de Vite con el plugin de React.
- **`index.html`**: documento HTML inicial, idioma español, metadatos y punto de montaje.
- **`.gitignore`**: excluye dependencias, compilación, variables `.env` y archivos del sistema/editor indicados.

La hoja de estilos define adaptaciones para anchos menores de 850 px y 600 px. La navegación principal se oculta en el breakpoint de 850 px; el CSS inspeccionado no muestra un menú alternativo para sustituir esos enlaces.

## Instalación y ejecución

### Requisitos previos

- Ubuntu 24.04 en WSL 2, Visual Studio Code y una terminal Bash, según el entorno de desarrollo previsto.
- Node.js **20.19 o superior de la rama 20**, o **22.12 o superior**, según los requisitos declarados por Vite y su plugin en el lockfile.
- npm, incluido con Node.js.

Comprueba las versiones instaladas:

```bash
node --version
npm --version
```

### Instalar dependencias

Desde la raíz del repositorio:

```bash
npm ci
```

`npm ci` utiliza las versiones fijadas en `package-lock.json`. No hay scripts de instalación propios.

### Desarrollo

```bash
npm run dev
```

Vite imprime en la terminal la dirección local del servidor. Ábrela en el navegador; por defecto suele ser `http://localhost:5173`.

### Compilar para producción

```bash
npm run build
```

El script ejecuta `vite build` y genera los archivos estáticos de producción en `dist/`.

### Previsualizar la compilación

```bash
npm run preview
```

Este script ejecuta `vite preview` para servir localmente la compilación existente. No es un servidor de producción.

Los scripts reales declarados en `package.json` son `dev`, `build` y `preview`. No se declaran scripts de pruebas, lint ni formato.

## Convenciones observadas

- Componentes React funcionales con exportación por defecto; contextos y hook propio con exportaciones nombradas.
- Vistas en `pages`, componentes agrupados por área y datos locales bajo `data`.
- Nombres de componentes y archivos en PascalCase; hooks con prefijo `use`.
- Navegación declarativa con `Link`/`NavLink` y parámetros de ruta con React Router.
- No se encontró configuración de TypeScript, pruebas automatizadas, ESLint o Prettier en los archivos revisados.

## Hoja de ruta posible

Estos puntos son mejoras potenciales, no funciones existentes:

- Conectar catálogo, usuarios, pedidos e inventario a una API y base de datos.
- Sustituir el login demostrativo por autenticación de servidor y autorización real.
- Implementar captura de dirección, envío y pago con un proveedor adecuado.
- Persistir pedidos generados y relacionarlos con la cuenta autenticada.
- Completar búsqueda por autor y otros criterios, además de definir el comportamiento real de “Novedades”.
- Añadir pruebas, lint y formato automatizados; documentar accesibilidad y despliegue cuando existan.
- Añadir una navegación móvil equivalente cuando se defina el comportamiento deseado.

## Aspectos no verificables

No se encontró backend, configuración de despliegue, variables de entorno de ejemplo, pruebas automatizadas ni documentación externa de API. No es posible verificar comportamiento de pagos, persistencia remota, disponibilidad real de libros o gestión de cuentas porque esas integraciones no aparecen en el código inspeccionado. La compilación de producción se comprobó con `npm run build`; no hay pruebas automatizadas configuradas ni se realizó una validación manual en navegador.
