let empleados = [
  { nombre: "Carlos", departamento: "Ventas", salario: 900, experiencia: 1 },
  { nombre: "Sofía", departamento: "Sistemas", salario: 1500, experiencia: 6 },
  { nombre: "Diego", departamento: "Finanzas", salario: 1200, experiencia: 3 },
  { nombre: "Elena", departamento: "Sistemas", salario: 2000, experiencia: 10 }
];

const calcularSalarioPromedio = (empleados) => {
  let suma = 0;
  for (let i = 0; i < empleados.length; i++) {
    suma = suma + empleados[i].salario;
  }
  return suma / empleados.length;
};

console.log("Salario promedio: $" + calcularSalarioPromedio(empleados).toFixed(2));

let empleadoMayorSalario = empleados[0];
for (let i = 1; i < empleados.length; i++) {
  if (empleados[i].salario > empleadoMayorSalario.salario) {
    empleadoMayorSalario = empleados[i];
  }
}

console.log("\nEmpleado con mayor salario:");
console.log(empleadoMayorSalario.nombre + " - $" + empleadoMayorSalario.salario);

console.log("\nClasificación según experiencia:");
for (let i = 0; i < empleados.length; i++) {
  let anios = empleados[i].experiencia;
  let clasificacion = "";

  if (anios < 2) {
    clasificacion = "Junior";
  } else if (anios < 7) {
    clasificacion = "Semi-senior";
  } else {
    clasificacion = "Senior";
  }

  console.log(empleados[i].nombre + " (" + anios + " años): " + clasificacion);
}
