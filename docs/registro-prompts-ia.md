# Registro de uso de IA

Este documento registra únicamente prompts cuyo contenido está disponible en el historial de trabajo consultado. No reconstruye ni inventa instrucciones anteriores.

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
| Conversación de trabajo, fecha exacta no disponible | Solicitud extensa titulada “AUDITORÍA TÉCNICA Y FUNCIONAL – RELATOS DE PAPEL”, con instrucción explícita de auditar el código real y no implementar cambios. | Se generó una auditoría técnica y funcional del proyecto, incluyendo revisión de build. | El texto íntegro fue proporcionado como adjunto por el usuario; no se reproduce completo en este registro. |
| 2026-12-17 | “podemos solucionar el registro de IA, llevar un historial de prompts que se utilizaron para crear este proyecto.” | Se documenta este registro inicial y se explicitan sus límites históricos. | Este documento. |

## Pendiente para completar el historial de creación

Para documentar el uso de IA en la creación original del proyecto, añadir aquí los prompts originales o exportaciones de las conversaciones donde se generaron o revisaron:

- Los estilos de `src/styles/global.css`.
- Los datos simulados de `src/data/books.js` y `src/data/orders.js`.
- Los componentes, páginas, contextos y hooks iniciales.
- Las iteraciones y correcciones efectuadas a partir de respuestas de IA.

Por cada evidencia añadida, registrar la fecha aproximada, el prompt real, el resultado utilizado y los cambios humanos posteriores. Si el prompt original no está disponible, indicar “no disponible” en vez de reconstruirlo.

## Métricas para la vídeo-memoria

No se estiman todavía líneas generadas con IA, porcentajes de respuestas correctas o incorrectas, ni tiempo ahorrado. Esas métricas requieren revisar las conversaciones y comparar sus resultados con el código final. Deben calcularse a partir de esa evidencia y etiquetarse como estimaciones.
