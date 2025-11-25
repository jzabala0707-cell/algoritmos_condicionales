//Salario con retención del 10% si > $2,000,000

let salario = 2500000;
if (salario > 2000000) {
  let neto = salario - (salario * 0.1);
  console.log("7️⃣ Salario con retención del 10%: $" + neto);
} else {
  console.log("7️⃣ Salario sin retención: $" + salario);
}