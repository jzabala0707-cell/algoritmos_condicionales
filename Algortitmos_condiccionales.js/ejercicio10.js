//Descuento 10% si PC cuesta ≥ $1,000,000 (versión genérica)

let precioComputadora = 900000;
let descuento2 = 0;

if (precioComputadora >= 1000000) {
  descuento2 = precioComputadora * 0.1;
}

let precioFinal = precioComputadora - descuento2;
let iva2 = precioFinal * 0.19;
let totalFinal = precioFinal + iva2;

console.log("🔟 Total a pagar por la computadora: $" + totalFinal);