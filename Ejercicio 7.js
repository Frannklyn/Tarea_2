let ciudades = [
  { nombre: "Quito", temperatura: 15 },
  { nombre: "Guayaquil", temperatura: 30 },
  { nombre: "Cuenca", temperatura: 12 },
  { nombre: "Manta", temperatura: 27 }
];

let maxima = ciudades[0].temperatura;
for (let i = 1; i < ciudades.length; i++) {
  if (ciudades[i].temperatura > maxima) {
    maxima = ciudades[i].temperatura;
  }
}

let minima = ciudades[0].temperatura;
for (let i = 1; i < ciudades.length; i++) {
  if (ciudades[i].temperatura < minima) {
    minima = ciudades[i].temperatura;
  }
}

const calcularPromedio = (ciudades) => {
  let suma = 0;
  for (let i = 0; i < ciudades.length; i++) {
    suma = suma + ciudades[i].temperatura;
  }
  return suma / ciudades.length;
};

console.log("Temperatura máxima: " + maxima + "°C");
console.log("Temperatura mínima: " + minima + "°C");
console.log("Temperatura promedio: " + calcularPromedio(ciudades).toFixed(1) + "°C");

console.log("\nClasificación y recomendaciones:");
for (let i = 0; i < ciudades.length; i++) {
  let temp = ciudades[i].temperatura;
  let clima = "";

  if (temp < 15) {
    clima = "Frío";
  } else if (temp <= 25) {
    clima = "Templado";
  } else {
    clima = "Caluroso";
  }

  let recomendacion = "";
  switch (clima) {
    case "Frío":
      recomendacion = "Usa abrigo y ropa gruesa";
      break;
    case "Templado":
      recomendacion = "Ropa cómoda, lleva una chaqueta ligera";
      break;
    case "Caluroso":
      recomendacion = "Usa ropa ligera e hidrátate bien";
      break;
    default:
      recomendacion = "Sin recomendación disponible";
  }

  console.log(ciudades[i].nombre + ": " + temp + "°C - " + clima + " - " + recomendacion);
}
