function Producto(codigo, nombre, categoria, precio, cantidad) {
  this.codigo = codigo;
  this.nombre = nombre;
  this.categoria = categoria;
  this.precio = precio;
  this.cantidad = cantidad;
}

let inventario = [];

function registrarProducto(codigo, nombre, categoria, precio, cantidad) {
  let nuevoProducto = new Producto(codigo, nombre, categoria, precio, cantidad);
  inventario.push(nuevoProducto);
}

const calcularValorTotal = (inventario) => {
  let total = 0;
  for (let i = 0; i < inventario.length; i++) {
    total = total + (inventario[i].precio * inventario[i].cantidad);
  }
  return total;
};

function productosBajoStock(inventario) {
  return inventario.filter(producto => producto.cantidad < 5);
}

registrarProducto(1, "Mouse", "Accesorios", 8.5, 10);
registrarProducto(2, "Teclado", "Accesorios", 15, 3);
registrarProducto(3, "Monitor", "Pantallas", 120, 2);
registrarProducto(4, "Laptop", "Computadoras", 650, 8);

console.log("Inventario completo:");
for (let i = 0; i < inventario.length; i++) {
  console.log(
    inventario[i].codigo + " - " +
    inventario[i].nombre + " - " +
    inventario[i].categoria + " - $" +
    inventario[i].precio + " - Cantidad: " +
    inventario[i].cantidad
  );
}

console.log("\nValor total del inventario: $" + calcularValorTotal(inventario));

console.log("\nProductos con cantidad menor a 5:");
let bajoStock = productosBajoStock(inventario);
for (let i = 0; i < bajoStock.length; i++) {
  console.log(bajoStock[i].nombre + " - Cantidad: " + bajoStock[i].cantidad);
}
