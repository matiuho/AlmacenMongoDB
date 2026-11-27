/* global db, ObjectId */
// Ejecuta este archivo desde un MongoDB Playground conectado a tu cluster.
// Todas las operaciones usan explícitamente la base almacen_comentarios.

const almacen = db.getSiblingDB('almacen_comentarios');
const productos = almacen.getCollection('productos');
const comentarios = almacen.getCollection('comentarios');

// 1. IDs fijos para que la carga de ejemplo no duplique documentos.
const arrozId = ObjectId('000000000000000000000001');
const lecheId = ObjectId('000000000000000000000002');
const comentarioArrozId = ObjectId('000000000000000000000101');
const comentarioLecheId = ObjectId('000000000000000000000102');

// 2. Productos de ejemplo.
productos.updateOne(
  { _id: arrozId },
  {
    $setOnInsert: {
      nombre: 'Arroz grado 1 - 1 kg',
      categoria: 'Abarrotes',
      precio: 1490,
      stock: 25
    }
  },
  { upsert: true }
);

productos.updateOne(
  { _id: lecheId },
  {
    $setOnInsert: {
      nombre: 'Leche entera - 1 L',
      categoria: 'Lácteos',
      precio: 1190,
      stock: 18
    }
  },
  { upsert: true }
);

// 3. Comentarios de ejemplo. Las respuestas se guardan dentro del comentario.
comentarios.updateOne(
  { _id: comentarioArrozId },
  {
    $setOnInsert: {
      productoId: arrozId,
      usuario: 'Camila',
      texto: 'Buen precio y buena calidad.',
      fecha: new Date('2026-11-20T12:00:00Z'),
      likes: [],
      respuestas: []
    }
  },
  { upsert: true }
);

comentarios.updateOne(
  { _id: comentarioLecheId },
  {
    $setOnInsert: {
      productoId: lecheId,
      usuario: 'Diego',
      texto: '¿Este producto tiene fecha de vencimiento visible?',
      fecha: new Date('2026-11-21T15:30:00Z'),
      likes: [],
      respuestas: []
    }
  },
  { upsert: true }
);

// 4. Interacciones. $addToSet evita duplicar likes y respuestas al repetir el script.
comentarios.updateOne(
  { _id: comentarioArrozId },
  { $addToSet: { likes: 'Diego' } }
);

comentarios.updateOne(
  { _id: comentarioLecheId },
  {
    $addToSet: {
      likes: 'Camila',
      respuestas: {
        id: 'respuesta-leche-1',
        usuario: 'Camila',
        texto: 'Sí, aparece impresa en el envase.',
        fecha: new Date('2026-11-21T16:00:00Z')
      }
    }
  }
);

// 5. Índice para consultar los comentarios de un producto desde el más reciente.
comentarios.createIndex({ productoId: 1, fecha: -1 });

// 6. Lectura de productos y comentarios, incluyendo likes y respuestas.
const productosDeEjemplo = productos.find(
  {},
  { nombre: 1, categoria: 1, precio: 1, stock: 1 }
).toArray();

const comentariosDeEjemplo = comentarios.find(
  { productoId: { $in: [arrozId, lecheId] } },
  { productoId: 1, usuario: 1, texto: 1, fecha: 1, likes: 1, respuestas: 1 }
).sort({ fecha: -1 }).toArray();

console.log('Productos:', JSON.stringify(productosDeEjemplo, null, 2));
console.log('Comentarios, likes y respuestas:', JSON.stringify(comentariosDeEjemplo, null, 2));

// 7. Demostración CRUD con un comentario temporal.
// Se limpia únicamente el ID reservado para esta prueba, para poder repetirla.
const comentarioPruebaId = ObjectId('000000000000000000000199');
comentarios.deleteOne({ _id: comentarioPruebaId });

const resultadoCrear = comentarios.insertOne({
  _id: comentarioPruebaId,
  productoId: arrozId,
  usuario: 'Prueba CRUD',
  texto: 'Comentario temporal para probar Create.',
  fecha: new Date(),
  likes: [],
  respuestas: []
});

const comentarioCreado = comentarios.findOne({ _id: comentarioPruebaId });

const resultadoActualizar = comentarios.updateOne(
  { _id: comentarioPruebaId },
  { $set: { texto: 'Comentario temporal actualizado para probar Update.' } }
);

const comentarioActualizado = comentarios.findOne({ _id: comentarioPruebaId });
const resultadoEliminar = comentarios.deleteOne({ _id: comentarioPruebaId });
const comentarioDespuesDeEliminar = comentarios.findOne({ _id: comentarioPruebaId });

const resultadosCRUD = {
  crear: resultadoCrear,
  leer: comentarioCreado,
  actualizar: resultadoActualizar,
  leerDespuesDeActualizar: comentarioActualizado,
  eliminar: resultadoEliminar,
  leerDespuesDeEliminar: comentarioDespuesDeEliminar
};

console.log('Resultados CRUD:', JSON.stringify(resultadosCRUD, null, 2));
resultadosCRUD;
