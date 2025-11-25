//Descuento del 20% si compra > $100.000

let compra = 150000;
if (compra > 100000) {
  let totalPagar = compra - (compra * 0.2);
  console.log("6️⃣ Total con 20% de descuento: $" + totalPagar);
} else {
  console.log("6️⃣ No aplica descuento. Total: $" + compra);
}