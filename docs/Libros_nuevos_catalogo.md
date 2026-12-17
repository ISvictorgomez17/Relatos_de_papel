# PROMPT – GENERACIÓN DE 500 LIBROS PARA EL CATÁLOGO DE RELATOS DE PAPEL

Actúa como desarrollador senior especializado en React, JavaScript y generación de datos simulados para aplicaciones de comercio electrónico.

Estoy desarrollando una tienda virtual de libros denominada **Relatos de Papel**, utilizando React y Vite.

Necesito ampliar el catálogo de libros de la aplicación para disponer de un conjunto de 500 libros de prueba, con información estructurada y suficientemente variada para simular el funcionamiento de una librería virtual real.

## 1. Objetivo

Generar un catálogo de 500 libros utilizando JavaScript, integrándolo con el componente `Catalog.jsx` y respetando la arquitectura actual del proyecto.

Los registros deben ser variados, coherentes y suficientemente realistas para permitir probar:
- Visualización del catálogo.
- Búsqueda por título.
- Navegación al detalle de cada libro.
- Visualización de precios.
- Disponibilidad y control de stock.
- Incorporación de libros al carrito desde su vista de detalle.

## 2. Información de cada libro

Cada registro debe contener, como mínimo:

- `id`: identificador único.
- `title`: título del libro.
- `author`: nombre del autor.
- `description`: descripción o sinopsis.
- `price`: precio de venta.
- `category`: categoría literaria.
- `image`: URL o referencia de imagen.
- `stock`: cantidad de unidades disponibles.
- `isbn`: código ISBN de prueba, con formato coherente.

Los datos deben mantener una estructura uniforme para evitar errores al recorrerlos y mostrarlos en React.

## 3. Variedad del catálogo

Genera libros de diferentes géneros y categorías, por ejemplo:

- Novela.
- Literatura clásica.
- Ciencia ficción.
- Fantasía.
- Misterio y suspense.
- Romance.
- Historia.
- Filosofía.
- Desarrollo personal.
- Ciencia y tecnología.
- Literatura infantil.
- Literatura juvenil.
- Educación.

Distribuye los 500 registros entre estas categorías para evitar que el catálogo esté concentrado en un solo género.

Utiliza títulos y autores variados. Evita duplicados innecesarios y descripciones repetitivas.

## 4. Integración con React

Antes de modificar el proyecto:

1. Inspecciona `Catalog.jsx`.
2. Identifica de dónde obtiene actualmente los libros.
3. Revisa la estructura de los objetos de libros.
4. Comprueba cómo funciona la búsqueda por título.
5. Revisa cómo se navega hacia el detalle de cada libro.
6. Comprueba cómo se utiliza la información del libro en el carrito y en el control de stock.

Genera los datos de manera que sean compatibles con los componentes existentes.

Si es conveniente, separa los 500 registros en un archivo JavaScript de datos simulados, por ejemplo `books.js`, ubicado en la carpeta de datos del proyecto.

No dupliques innecesariamente la información dentro de `Catalog.jsx`.

## 5. Compatibilidad funcional

Es indispensable que los nuevos datos sean compatibles con las funcionalidades existentes:

- La búsqueda debe funcionar por título.
- Cada libro debe tener un identificador único.
- Al seleccionar un libro debe abrirse su detalle correspondiente.
- Los precios deben ser valores numéricos.
- El stock debe ser un valor numérico entero y no negativo.
- Las imágenes deben tener referencias válidas o utilizar imágenes de respaldo.
- El carrito debe poder identificar correctamente cada libro.

No modifiques la lógica de otras funcionalidades si no es necesario.

## 6. Calidad de los datos

Verifica que:

- Existan exactamente 500 libros.
- No existan identificadores duplicados.
- Los campos obligatorios estén completos.
- Los precios sean positivos.
- Las cantidades de stock sean válidas.
- Los títulos no estén duplicados innecesariamente.
- Los datos puedan ser recorridos sin errores mediante React.

## 7. Restricciones

- No implementar backend.
- No implementar base de datos.
- No realizar peticiones HTTP para obtener los libros.
- Utilizar datos simulados en JavaScript.
- Mantener React y Vite.
- Respetar los estilos y componentes actuales.
- No romper las funcionalidades existentes.

## 8. Resultado esperado

Entregar un catálogo de 500 libros integrado correctamente con Relatos de Papel.

Al finalizar:
1. Indica dónde quedaron almacenados los datos.
2. Confirma cuántos libros se generaron.
3. Explica cómo se integraron con `Catalog.jsx`.
4. Comprueba la búsqueda por título.
5. Verifica la navegación hacia el detalle.
6. Comprueba la compatibilidad con el carrito y el stock.
7. Ejecuta las pruebas o verificaciones disponibles.

No reemplaces funcionalidades existentes sin justificación. Prioriza la compatibilidad con la arquitectura actual del proyecto.

## Herramienta de IA utilizada

Para apoyar la preparación e integración de los datos simulados del catálogo se utilizó ChatGPT con su agente Codex integrado en Visual Studio Code (VS Code).
