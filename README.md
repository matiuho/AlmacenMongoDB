# Sección de comentarios para productos de un almacén

Proyecto académico de bases de datos no relacionales para la Evaluación Parcial 3 de BDY1103. El caso propone que clientes de un almacén puedan consultar productos, comentar sobre ellos, responder y dar "Me gusta".

## Alcance actual

La implementación se realiza en MongoDB Atlas y se manipula desde MongoDB Playground en VS Code. El alcance se mantiene deliberadamente pequeño: no incluye interfaz web, cuentas de usuario, autenticación ni ventas.

El archivo [`comentarios_almacen.mongodb.js`](./comentarios_almacen.mongodb.js) prepara y demuestra el modelo en la base `almacen_comentarios`.

## Modelo de datos

La base contiene dos colecciones:

- **`productos`**: documentos con `_id`, `nombre`, `categoria`, `precio` y `stock`.
- **`comentarios`**: documentos con `_id`, `productoId`, `usuario`, `texto`, `fecha`, `likes` y `respuestas`.

`productoId` referencia el producto comentado. Los comentarios están en una colección separada para permitir muchos comentarios por producto. Las respuestas se embeben en `respuestas`, junto al comentario al que pertenecen. Los likes se guardan como una lista de nombres en `likes`; `$addToSet` evita agregar el mismo valor más de una vez.

Se crea un índice compuesto `{ productoId: 1, fecha: -1 }` para consultar los comentarios de un producto ordenados del más reciente al más antiguo.

## Ejecución

1. Abrir `comentarios_almacen.mongodb.js` en VS Code con la extensión MongoDB for VS Code.
2. Conectarse al cluster de Atlas que contiene o contendrá la base `almacen_comentarios`.
3. Ejecutar el Playground completo.
4. Consultar en Atlas las colecciones `productos` y `comentarios`.

El script usa IDs fijos, `upsert` y `$addToSet` para que la carga de productos, comentarios, likes y respuesta de ejemplo pueda repetirse sin duplicarlos. También ejecuta CRUD sobre un comentario de prueba identificado con un ID reservado; elimina solamente ese documento al inicio y al final de esa demostración.

## Operaciones demostradas

- **Create:** inserta un comentario temporal de prueba.
- **Read:** consulta productos y comentarios, incluyendo likes y respuestas; además lee el comentario temporal.
- **Update:** actualiza el texto del comentario temporal.
- **Delete:** elimina el comentario temporal y comprueba que ya no existe.

La carga de ejemplo también inserta productos y comentarios con `updateOne` y `upsert`. Las operaciones de actualización de likes y respuestas se hacen con `$addToSet`, evitando duplicados al repetir el Playground.

## Tecnologías

- MongoDB Atlas
- MongoDB Playground en VS Code
- JavaScript para las operaciones MongoDB

## Trabajo pendiente para el informe

- [ ] Describir el contexto del almacén, la problemática y los datos procesados.
- [ ] Explicar las bases relacionales y no relacionales, sus diferencias, ventajas y desventajas.
- [ ] Comparar cuándo conviene cada enfoque y relacionarlo con este caso.
- [ ] Describir brevemente tipos de modelos NoSQL y justificar MongoDB documental para el proyecto.
- [ ] Documentar el modelo implementado, sus colecciones, campos, referencias e información embebida.
- [ ] Incluir ejemplos CRUD y capturas reales de resultados de Atlas/Playground.
- [ ] Explicar desafíos encontrados; por ejemplo, seleccionar la base correcta en Playground y distinguir una consulta vacía de una conexión a otra base.
- [ ] Redactar conclusión, impacto para el almacén y recomendaciones futuras.
- [ ] Incluir el código completo y un diagrama del modelo como anexos.
- [ ] Revisar formato, portada, integrantes, referencias y requisitos de entrega con el docente.

## Trabajo pendiente para la presentación

- [ ] Presentar el problema y su relevancia para el almacén.
- [ ] Mostrar los datos que se procesan y la información que se obtiene.
- [ ] Explicar diferencias entre bases relacionales y no relacionales con ventajas y desventajas.
- [ ] Justificar el modelo documental y las decisiones de embedding/referencia.
- [ ] Demostrar las operaciones CRUD con resultados visibles.
- [ ] Cerrar con conclusiones y estar preparados para explicar el modelo y las consultas.
- [ ] Preparar diapositivas concisas con un diagrama y capturas legibles; practicar el tiempo disponible.

## Límites conocidos

- Los nombres de usuario son texto de ejemplo, no identidades autenticadas.
- Los likes usan nombres de usuario como valores; no hay gestión de cuentas ni interfaz visual.
- Los comentarios y las respuestas no implementan reglas de moderación o validación de contenido.
- La demostración CRUD es un script de base de datos, no una aplicación interactiva para clientes.
