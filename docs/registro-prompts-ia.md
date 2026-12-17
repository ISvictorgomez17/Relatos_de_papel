# Registro de uso de IA

Este documento registra únicamente prompts cuyo contenido está disponible en el historial de trabajo consultado. No reconstruye ni inventa instrucciones anteriores.

## Herramienta de IA utilizada

Durante el desarrollo y la documentación de los cambios registrados se utilizó ChatGPT con su agente Codex integrado en Visual Studio Code (VS Code).

## Alcance y limitaciones

- El historial disponible permite documentar algunas solicitudes realizadas durante la revisión y los cambios de interfaz de Relatos de Papel.
- No contiene los prompts originales que se pudieron utilizar para crear o estilizar el resto del proyecto, ni los prompts que generaron `src/data/books.js` o `src/styles/global.css`.
- Por ese motivo, este registro no permite atribuir a IA archivos, líneas, porcentajes de acierto o tiempo ahorrado que no estén documentados con evidencias originales.
- La auditoría solicitada por el usuario incluye el texto completo de sus requisitos. Para evitar duplicar un documento extenso, se registra su propósito y se conserva como evidencia el archivo adjunto original si sigue disponible en el entorno del autor.

## Prompts disponibles

| Fecha / contexto | Prompt disponible | Resultado relacionado | Evidencia / observación |
|---|---|---|---|
| Conversación de trabajo, fecha exacta no disponible | “en lectura destacada quitar el boton detalle, solo debe quedar en catalogo.” | Se condicionó el botón “Ver detalle” mediante una propiedad y se habilitó en el catálogo. | Cambios en `src/components/books/BookCard.jsx`, `src/components/books/BookGrid.jsx` y `src/pages/Catalog.jsx`. La fecha exacta no se puede confirmar aquí. |
| Conversación de trabajo, fecha exacta no disponible | Solicitud de revisar el cumplimiento de los requisitos mostrados en una imagen, con la instrucción “no cambies nada sin autorizacion”. | Se revisó el flujo de detalle, carrito, checkout y perfil sin modificar archivos en esa respuesta. | La imagen describe los criterios funcionales; se conserva en el historial de la conversación. |
| Conversación de trabajo, fecha exacta no disponible | “Ok, la idea es guardar por cliente registrado las compras que haga, como se deberia hacer, teniendo en cuenta que toda esa informacion se guarda en orders.js” | Se explicó que un módulo estático no es almacenamiento dinámico y se propuso persistencia local para la simulación. | Respuesta conceptual; no se modificó código. |
| 2026-12-17 | “Si, realiza por ahora solo ese cambio de version” | Se cambió React Router de la versión 7 a la rama 6. | `package.json` y `package-lock.json`; la versión resuelta quedó en `6.30.6`. |
| 2026-12-17 | “Ok, perfecto. entonces apliquemos eso. y quitemos las orders que tiene informacion ficticia.” | Se eliminaron los pedidos de muestra y se implementó el registro local de pedidos asociados al correo del cliente; el perfil muestra sus cinco pedidos recientes. | `src/data/orders.js`, `src/context/OrdersContext.jsx`, `src/main.jsx`, `src/pages/Checkout.jsx` y `src/pages/Profile.jsx`. |
| 2026-12-17 | “Ok, esa es la idea, que no se agregue backend pero que se haga todas esas funcionalidades. realizalas.” | Se implementaron registro e inicio de sesión local con validación de cuenta, búsqueda por título y restricciones de inventario en detalle y carrito. Las contraseñas se guardan como huellas con sal en `localStorage`. | `src/context/AuthContext.jsx`, `src/pages/Login.jsx`, `src/components/common/ProtectedRoute.jsx`, `src/pages/Catalog.jsx`, `src/context/CartContext.jsx`, `src/pages/BookDetail.jsx`, `src/pages/Cart.jsx` y `src/components/cart/CartItem.jsx`. |
| 2026-12-17 | “Los datos de compra se mantienen y guardan, pero los datos personales una vez guardados se cierra sesion y se vuelve a iniciar sesion se borran en cambio los de pedidos se mantienen” | Se corrigió la persistencia del perfil para asociar los datos personales a la cuenta local y restaurarlos al volver a iniciar sesión. | `src/context/AuthContext.jsx`. Los datos que se habían perdido antes de la corrección debían volver a ingresarse. |
| 2026-12-17 | “Esta es la imagen que vamos a cambiar por BookOpen” (imagen adjunta: `logo_relatos_de_papel.png`) | Se sustituyó el icono del encabezado por la imagen proporcionada. | La imagen quedó en `public/logo_relatos_de_papel.png`; se usa en `src/components/layout/Header.jsx`. |
| 2026-12-17 | “y para colocarla como favicon en la pestaña” | Se configuró la misma imagen como favicon. | `index.html` enlaza `/logo_relatos_de_papel.png`. |
| Conversación de trabajo, fecha exacta no disponible | Solicitud extensa titulada “AUDITORÍA TÉCNICA Y FUNCIONAL – RELATOS DE PAPEL”, con instrucción explícita de auditar el código real y no implementar cambios. | Se generó una auditoría técnica y funcional del proyecto, incluyendo revisión de build. | El texto íntegro fue proporcionado como adjunto por el usuario; no se reproduce completo en este registro. |
| 2026-12-17 | “podemos solucionar el registro de IA, llevar un historial de prompts que se utilizaron para crear este proyecto.” | Se documenta este registro inicial y se explicitan sus límites históricos. | Este documento. |

## Pendiente para completar el historial de creación

Para documentar el uso de IA en la creación original del proyecto, añadir aquí los prompts originales o exportaciones de las conversaciones donde se generaron o revisaron:

- Los estilos de `src/styles/global.css`.
- Los datos simulados de `src/data/books.js` y `src/data/orders.js`.
- Los componentes, páginas, contextos y hooks iniciales.
- Las iteraciones y correcciones efectuadas a partir de respuestas de IA.

Las solicitudes de implementación de la tabla anterior documentan cambios recientes. No sustituyen el historial original de creación del proyecto ni permiten atribuir automáticamente el CSS o los datos simulados a IA.

Por cada evidencia añadida, registrar la fecha aproximada, el prompt real, el resultado utilizado y los cambios humanos posteriores. Si el prompt original no está disponible, indicar “no disponible” en vez de reconstruirlo.

## Métricas para la vídeo-memoria

No se estiman todavía líneas generadas con IA, porcentajes de respuestas correctas o incorrectas, ni tiempo ahorrado. Esas métricas requieren revisar las conversaciones y comparar sus resultados con el código final. Deben calcularse a partir de esa evidencia y etiquetarse como estimaciones.
