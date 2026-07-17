let estudiantes = [
  { nombre: "Ana", notas: [8, 7, 9], asistencia: 90 },
  { nombre: "Luis", notas: [5, 6, 4], asistencia: 70 },
  { nombre: "Marta", notas: [10, 9, 10], asistencia: 95 },
  { nombre: "Pedro", notas: [3, 5, 4], asistencia: 60 }
];

const calcularPromedio = (notas) => {
  let suma = 0;
  for (let i = 0; i < notas.length; i++) {
    suma = suma + notas[i];
  }
  return suma / notas.length;
};

let promedios = estudiantes.map(estudiante => calcularPromedio(estudiante.notas));

console.log("Promedios de cada estudiante:");
for (let i = 0; i < estudiantes.length; i++) {
  console.log(estudiantes[i].nombre + ": " + promedios[i].toFixed(2));
}

let aprobados = estudiantes.filter(estudiante => calcularPromedio(estudiante.notas) >= 7);

console.log("\nEstudiantes aprobados:");
for (let i = 0; i < aprobados.length; i++) {
  console.log(aprobados[i].nombre);
}

console.log("\nClasificación de rendimiento:");
for (let i = 0; i < estudiantes.length; i++) {
  let promedio = calcularPromedio(estudiantes[i].notas);
  let clasificacion = "";

  if (promedio >= 9) {
    clasificacion = "Excelente";
  } else {
    if (promedio >= 7) {
      clasificacion = "Bueno";
    } else {
      if (promedio >= 5) {
        clasificacion = "Regular";
      } else {
        clasificacion = "Reprobado";
      }
    }
  }

  console.log(estudiantes[i].nombre + ": " + clasificacion);
}

console.log("\nNotas de Ana (recorrido con for):");
let notasAna = estudiantes[0].notas;
for (let i = 0; i < notasAna.length; i++) {
  console.log("Nota " + (i + 1) + ": " + notasAna[i]);
}

console.log("\nNotas de Ana (recorrido con while):");
let j = 0;
while (j < notasAna.length) {
  console.log("Nota " + (j + 1) + ": " + notasAna[j]);
  j++;
}
