Actúa como desarrollador senior experto en React, Context API y persistencia de datos en aplicaciones frontend.

Necesito corregir el comportamiento de persistencia de los datos personales de los clientes en Relatos de Papel.

Actualmente quiero que los datos personales registrados por cada cliente se conserven aunque el usuario cierre sesión y posteriormente vuelva a iniciar sesión.

Requisitos:

1. Al registrar un usuario, conservar sus datos personales en el almacenamiento local.
2. Al cerrar sesión, limpiar únicamente los datos temporales de la sesión.
3. No eliminar la información personal del usuario registrado.
4. Cuando el usuario vuelva a iniciar sesión, recuperar sus datos personales asociados a su cuenta.
5. Mantener separados los datos de sesión, los datos personales, el carrito y el historial de pedidos.
6. Evitar que los datos de un usuario sean mostrados a otro usuario.
7. Mantener la compatibilidad con el contexto de autenticación existente.
8. No almacenar contraseñas en texto plano.
9. Gestionar correctamente los casos en que no existan datos guardados o el almacenamiento local esté vacío.

No implementes backend ni base de datos. Utiliza localStorage y los mecanismos existentes en el proyecto.

Antes de realizar cambios, revisa AuthContext, los formularios de registro e inicio de sesión y los mecanismos de persistencia.

No elimines funcionalidades existentes. Al finalizar, explica cómo se conserva la información y cómo verificar el comportamiento cerrando y abriendo sesión.

## Herramienta de IA utilizada

Para apoyar el análisis y la implementación de la persistencia local de los datos personales se utilizó ChatGPT con su agente Codex integrado en Visual Studio Code (VS Code).
