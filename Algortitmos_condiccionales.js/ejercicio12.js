//Descuento por cantidad de camisas

let cantidadCamisas = 4;
let precioCamisa = 80000;
let totalCompra = cantidadCamisas * precioCamisa;
let descuentoCamisas = 0;

if (cantidadCamisas >= 3) {
  descuentoCamisas = 0.2;
} else {
  descuentoCamisas = 0.1;
}

let totalConDescuento = totalCompra - (totalCompra * descuentoCamisas);
console.log(`1️⃣2️⃣ Total a pagar por ${cantidadCamisas} camisas: $${totalConDescuento}`);
