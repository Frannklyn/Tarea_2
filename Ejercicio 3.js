function Vehiculo(placa, marca, anio, kilometraje) {
  this.placa = placa;
  this.marca = marca;
  this.anio = anio;
  this.kilometraje = kilometraje;
}

let vehiculos = [
  new Vehiculo("ABC-123", "Toyota", 2015, 85000),
  new Vehiculo("XYZ-789", "Chevrolet", 2020, 20000),
  new Vehiculo("JKL-456", "Kia", 2010, 150000),
  new Vehiculo("MNO-321", "Nissan", 2023, 5000)
];

let vehiculoMayorKm = vehiculos[0];
for (let i = 1; i < vehiculos.length; i++) {
  if (vehiculos[i].kilometraje > vehiculoMayorKm.kilometraje) {
    vehiculoMayorKm = vehiculos[i];
  }
}

console.log("Vehículo con mayor kilometraje:");
console.log(vehiculoMayorKm.marca + " (" + vehiculoMayorKm.placa + ") - " + vehiculoMayorKm.kilometraje + " km");

let anioActual = 2026;

console.log("\nClasificación por antigüedad:");
for (let i = 0; i < vehiculos.length; i++) {
  let antiguedad = anioActual - vehiculos[i].anio;
  let clasificacion = "";

  if (antiguedad <= 3) {
    clasificacion = "Nuevo";
  } else if (antiguedad <= 10) {
    clasificacion = "Semi-nuevo";
  } else {
    clasificacion = "Antiguo";
  }

  console.log(vehiculos[i].marca + " (" + vehiculos[i].anio + "): " + clasificacion);
}
