//Artículo con clave de descuento

let nombreArticulo = "Mouse inalámbrico";
let clave = "02";
let precioOriginal = 50000;
let descuentoArticulo = 0;

if (clave === "01") {
  descuentoArticulo = 0.1;
} else if (clave === "02") {
  descuentoArticulo = 0.2;
}

let precioDescuento = precioOriginal - (precioOriginal * descuentoArticulo);
console.log(`1️⃣1️⃣ Artículo: ${nombreArticulo}, Clave: ${clave}, Precio final: $${precioDescuento}`);