//Descuento del 10% + IVA (19%) si cuesta ≥ $1,000,000

let precioPC = 1200000;
let descuento = 0;
if (precioPC >= 1000000) {
  descuento = precioPC * 0.1;
}
let precioConDescuento = precioPC - descuento;
let iva = precioConDescuento * 0.19;
let totalPago = precioConDescuento + iva;
console.log("4️⃣ Total a pagar con descuento e IVA: $" + totalPago);