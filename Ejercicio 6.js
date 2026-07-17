function Cuenta(titular, saldo, tipoCuenta) {
  this.titular = titular;
  this.saldo = saldo;
  this.tipoCuenta = tipoCuenta;

  this.depositar = function (monto) {
    this.saldo = this.saldo + monto;
    console.log("Depósito de $" + monto + " realizado. Nuevo saldo: $" + this.saldo);
  };

  this.retirar = function (monto) {
    if (monto > this.saldo) {
      console.log("Fondos insuficientes para retirar $" + monto);
    } else {
      this.saldo = this.saldo - monto;
      console.log("Retiro de $" + monto + " realizado. Nuevo saldo: $" + this.saldo);
    }
  };

  this.consultar = function () {
    console.log("Titular: " + this.titular + " | Tipo: " + this.tipoCuenta + " | Saldo: $" + this.saldo);
  };
}

let cuenta1 = new Cuenta("Andrea Torres", 500, "Ahorros");

cuenta1.consultar();
cuenta1.depositar(200);
cuenta1.retirar(100);
cuenta1.retirar(1000);
cuenta1.consultar();
