let habitaciones = [
  { numero: 101, tipo: "Simple", precio: 30, disponible: true },
  { numero: 102, tipo: "Doble", precio: 45, disponible: false },
  { numero: 103, tipo: "Suite", precio: 80, disponible: true },
  { numero: 104, tipo: "Simple", precio: 30, disponible: false }
];

function mostrarDisponibles(habitaciones) {
  let disponibles = habitaciones.filter(habitacion => habitacion.disponible === true);

  console.log("Habitaciones disponibles:");
  for (let i = 0; i < disponibles.length; i++) {
    console.log(
      "Número " + disponibles[i].numero +
      " - " + disponibles[i].tipo +
      " - $" + disponibles[i].precio
    );
  }
}

mostrarDisponibles(habitaciones);
