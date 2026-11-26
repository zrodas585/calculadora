const productos = [
  {
    id: 1,
    nombre: "Zapatillas Urbanas Rosa Pastel",
    precio: "$45.000",
    imagen: "https://via.placeholder.com/300x200/ffd6e7/333333?text=Producto+1",
    descripcion: "Livianas y cómodas para uso diario."
  },
  {
    id: 2,
    nombre: "Alpargatas Clásicas",
    precio: "$32.000",
    imagen: "https://via.placeholder.com/300x200/ffe6f0/333333?text=Producto+2",
    descripcion: "Ideales para tardes de primavera y verano."
  },
  {
    id: 3,
    nombre: "Botas de Cuero Sintético",
    precio: "$68.000",
    imagen: "https://via.placeholder.com/300x200/f8bbd0/333333?text=Producto+3",
    descripcion: "Suela antideslizante y diseño resistente."
  },
  {
    id: 4,
    nombre: "Sandalias Plataforma",
    precio: "$39.500",
    imagen: "https://via.placeholder.com/300x200/f48fb1/333333?text=Producto+4",
    descripcion: "Estilo moderno con plantilla acolchada."
  },
  {
    id: 5,
    nombre: "Zapatos de Danza Folclórica",
    precio: "$54.000",
    imagen: "https://via.placeholder.com/300x200/fce4ec/333333?text=Producto+5",
    descripcion: "Firmeza y buen agarre para ensayo y escenario."
  },
  {
    id: 6,
    nombre: "Mocasines Clásicos",
    precio: "$49.000",
    imagen: "https://via.placeholder.com/300x200/f3e5f5/333333?text=Producto+6",
    descripcion: "Elegantes y versátiles para cualquier ocasión."
  }
];

let indiceActual = 0;

const imgProducto = document.getElementById("producto-img");
const tituloProducto = document.getElementById("producto-nombre");
const precioProducto = document.getElementById("producto-precio");
const descProducto = document.getElementById("producto-desc");
const contadorProducto = document.getElementById("producto-contador");

const btnAnterior = document.getElementById("btn-anterior");
const btnSiguiente = document.getElementById("btn-siguiente");
const btnCarrito = document.getElementById("btn-carrito");
const btnTema = document.getElementById("btn-tema");

function renderizarProducto() {
  const item = productos[indiceActual];
  if (!item) return;

  if (imgProducto) {
    imgProducto.src = item.imagen;
    imgProducto.alt = item.nombre;
  }
  if (tituloProducto) tituloProducto.textContent = item.nombre;
  if (precioProducto) precioProducto.textContent = item.precio;
  if (descProducto) descProducto.textContent = item.descripcion;
  if (contadorProducto) {
    contadorProducto.textContent = `Producto ${indiceActual + 1} de ${productos.length}`;
  }
}

if (btnAnterior) {
  btnAnterior.addEventListener("click", () => {
    indiceActual = (indiceActual - 1 + productos.length) % productos.length;
    renderizarProducto();
  });
}

if (btnSiguiente) {
  btnSiguiente.addEventListener("click", () => {
    indiceActual = (indiceActual + 1) % productos.length;
    renderizarProducto();
  });
}

if (btnCarrito) {
  btnCarrito.addEventListener("click", () => {
    const item = productos[indiceActual];
    alert(`Agregaste "${item.nombre}" (${item.precio}) al carrito.`);
  });
}

if (btnTema) {
  btnTema.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const esOscuro = document.body.classList.contains("dark-theme");
    btnTema.textContent = esOscuro ? "Tema claro" : "Tema oscuro";
  });
}

renderizarProducto();
