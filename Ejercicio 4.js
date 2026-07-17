let libros = [
  { titulo: "Cien años de soledad", autor: "Gabriel García Márquez", anio: 1967, disponible: true },
  { titulo: "El Principito", autor: "Antoine de Saint-Exupéry", anio: 1943, disponible: false },
  { titulo: "1984", autor: "George Orwell", anio: 1949, disponible: true },
  { titulo: "El amor en los tiempos del cólera", autor: "Gabriel García Márquez", anio: 1985, disponible: true }
];

function buscarPorAutor(libros, autorBuscado) {
  return libros.filter(libro => libro.autor === autorBuscado);
}

console.log("Libros de Gabriel García Márquez:");
let resultadoBusqueda = buscarPorAutor(libros, "Gabriel García Márquez");
for (let i = 0; i < resultadoBusqueda.length; i++) {
  console.log(resultadoBusqueda[i].titulo);
}

let disponibles = libros.filter(libro => libro.disponible === true);

console.log("\nLibros disponibles:");
for (let i = 0; i < disponibles.length; i++) {
  console.log(disponibles[i].titulo);
}

let anioActual = 2026;

console.log("\nClasificación por antigüedad:");
for (let i = 0; i < libros.length; i++) {
  let antiguedad = anioActual - libros[i].anio;
  let clasificacion = "";

  if (antiguedad > 50) {
    clasificacion = "Clásico";
  } else if (antiguedad > 20) {
    clasificacion = "Antiguo";
  } else {
    clasificacion = "Reciente";
  }

  console.log(libros[i].titulo + " (" + libros[i].anio + "): " + clasificacion);
}
