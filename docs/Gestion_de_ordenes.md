Actúa como desarrollador senior especializado en React, JavaScript y gestión de estado local.

Necesito mejorar el funcionamiento del módulo de órdenes de compra de Relatos de Papel.

Actualmente existen pedidos de prueba o ficticios que se muestran en el perfil del usuario. Quiero reemplazar ese comportamiento por un registro real de las compras que se realizan durante el uso de la aplicación, sin implementar backend ni base de datos.

Requisitos:

1. Cuando un usuario confirme una compra desde el checkout, debe generarse un registro de pedido.
2. Cada pedido debe quedar asociado al usuario que realizó la compra.
3. El pedido debe almacenar:
   - Identificador único.
   - Fecha de compra.
   - Productos adquiridos.
   - Cantidades.
   - Precios unitarios.
   - Total de la compra.
   - Identificador o correo del cliente.
4. El historial del perfil debe mostrar únicamente los pedidos correspondientes al usuario autenticado.
5. Eliminar los pedidos ficticios o estáticos que actualmente aparecen como historial de compras.
6. Mantener el funcionamiento del carrito y del checkout.
7. Conservar los pedidos mediante almacenamiento local para que no desaparezcan al recargar la aplicación.

No implementes servicios externos, API ni backend. Utiliza los mecanismos de persistencia local existentes y respeta la arquitectura actual del proyecto.

Antes de modificar, inspecciona los contextos y componentes relacionados con autenticación, carrito, checkout y perfil.

Al finalizar, informa los archivos modificados y las pruebas realizadas.

## Herramienta de IA utilizada

Para apoyar el análisis y la implementación de la gestión de órdenes se utilizó ChatGPT con su agente Codex integrado en Visual Studio Code (VS Code).
