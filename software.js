// software compras con IVA y retención en la fuente

let iva = 0.19;

let productos = [];

function agregarProducto(nombre, precio) {
  if (typeof nombre === "string" && typeof precio === "number") {
    productos.push({ nombre, precio });
  } else {
    console.log("Error: nombre debe ser string y precio debe ser número.");
  }
}

agregarProducto("camisa", 10000);
agregarProducto("pantalon", 40000);
agregarProducto("zapatos", 150000);
agregarProducto("computador", 1500000);
agregarProducto("paca de arroz", 30000);
agregarProducto("paca de frijoles", 50000);
agregarProducto("paca de lentejas", 60000);
agregarProducto("teblet", 800000);
agregarProducto("celular", 800000);
agregarProducto("audifonos", 150000);
agregarProducto("monitor", 560000);


function calcularSubtotal(precio, iva) {
  return precio + (precio * iva);
}


function procesarProductos() {
  let totalConIVA = 0;

  console.log("Lista de productos con IVA aplicado:");
  for (let i = 0; i < productos.length; i++) {
    let producto = productos[i];
    let subtotal = calcularSubtotal(producto.precio, iva);
    totalConIVA += subtotal;

    console.log(`- ${producto.nombre}: $${producto.precio.toLocaleString()} + IVA = $${subtotal.toLocaleString()}`);
  }

  let promedio = totalConIVA / productos.length;

  console.log(`\n Total con IVA: $${totalConIVA.toLocaleString()}`);
  console.log(` Promedio: $${promedio.toLocaleString()}`);

  if (promedio < 1000000) {
    console.log("Advertencia: se debe aplicar retención en la fuente.");
  } else {
    console.log("No se requiere aplicar retención en la fuente.");
  }
}


procesarProductos();

