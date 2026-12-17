Actúa como desarrollador senior especializado en React, JavaScript y aplicaciones SPA.

Necesito ampliar las funcionalidades de Relatos de Papel conservando su arquitectura actual y sin incorporar backend ni base de datos.

Implementa los siguientes requerimientos:

### A. Registro de usuarios
- Incorporar un formulario para registrar nuevos clientes.
- Solicitar los datos personales necesarios.
- Validar los campos obligatorios.
- Comprobar que el correo no esté registrado previamente.
- Mostrar mensajes claros cuando existan errores.
- Permitir que el usuario registrado pueda iniciar sesión.

### B. Inicio de sesión
- Implementar autenticación demostrativa utilizando los usuarios registrados localmente.
- Validar las credenciales.
- Gestionar el estado de la sesión mediante el contexto de autenticación existente.
- Mantener las rutas protegidas para usuarios autenticados.
- No almacenar contraseñas en texto plano en localStorage.

### C. Búsqueda de libros
- Implementar una búsqueda dinámica por título.
- El filtrado debe actualizar los resultados mientras el usuario escribe.
- Gestionar búsquedas sin resultados.
- Ignorar diferencias entre mayúsculas y minúsculas.
- No alterar los datos originales del catálogo.

### D. Control de stock
- Incorporar una cantidad de existencias para cada libro.
- Mostrar la disponibilidad de los productos.
- Impedir que se añadan al carrito unidades superiores al stock disponible.
- Evitar que se confirme una compra cuando las cantidades superen las existencias.
- Actualizar el stock después de una compra confirmada.
- Evitar cantidades negativas.

### Condiciones técnicas
- Utilizar React y JavaScript.
- Reutilizar AuthContext y CartContext cuando corresponda.
- Mantener los componentes funcionales y hooks existentes.
- Utilizar persistencia local cuando sea necesario.
- No introducir backend, base de datos ni servicios externos.
- No romper las funcionalidades que ya están implementadas.

Inspecciona primero el código actual, identifica los componentes afectados y después implementa los cambios de manera integrada.

Al finalizar, ejecuta las comprobaciones necesarias y explica cómo probar cada funcionalidad.

### Herramienta de IA utilizada

Para apoyar el análisis y la implementación de estas funcionalidades se utilizó ChatGPT con su agente Codex integrado en Visual Studio Code (VS Code).
