let capital = 1000000; // ejemplo: $1,000,000
let ganancia = capital * 0.02; // 2% mensual
let total = capital + ganancia;
console.log("1️⃣ Ganancia después de un mes: $" + ganancia + " - Total: $" + total);
capital = total;
ganancia = capital * 0.02;
total = capital + ganancia;
console.log("2️⃣ Ganancia después de dos meses: $" + ganancia + " - Total: $" + total);
capital = total;