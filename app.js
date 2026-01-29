let productos = [
  {
    id: 1,
    nombre: "MLB",
    tipo: "beisbol",
    equipo: "Gorra-Yankees",
    precio: 55000,
    imagen: "img/gorra-Yankees.jpg",
  },
  {
    id: 2,
    nombre: "MLB",
    tipo: "beisbol",
    equipo: "Gorra-Dodgers",
    precio: 45500,
    imagen: "img/gorra-dodgers.jpg",
  },
  {
    id: 3,
    nombre: "NBA",
    tipo: "basquet",
    equipo: "Gorra-Bulls",
    precio: 48000,
    imagen: "img/gorra-bulls.jpg",
  },
  {
    id: 4,
    nombre: "NBA",
    tipo: "basquet",
    equipo: "Gorra-Lakers",
    precio: 50000,
    imagen: "img/gorra-lakers.jpg",
  },
  {
    id: 5,
    nombre: "MLB",
    tipo: "beisbol",
    equipo: "Gorra-Mets",
    precio: 54500,
    imagen: "img/gorra-mets-new.jpg",
  },
  {
    id: 6,
    nombre: "NBA",
    tipo: "basquet",
    equipo: "Gorra-Celtics",
    precio: 57500,
    imagen: "img/gorra-celtics.jpg",
  },
  {
    id: 7,
    nombre: "NBA",
    tipo: "basquet",
    equipo: "Gorra-Charlotte",
    precio: 55000,
    imagen: "img/gorra-charlotte.jpg",
  },
  {
    id: 8,
    nombre: "NBA",
    tipo: "basquet",
    equipo: "Gorra-Cavaliers",
    precio: 55500,
    imagen: "img/gorra-cavaliers.jpg",
  },
  {
    id: 9,
    nombre: "MLB",
    tipo: "beisbol",
    equipo: "Gorra-Pirates",
    precio: 48000,
    imagen: "img/gorra-piratas.jpg",
  },
  {
    id: 10,
    nombre: "MLB",
    tipo: "beisbol",
    equipo: "Gorra-Texas",
    precio: 50000,
    imagen: "img/gorra-texas.jpg",
  },
  {
    id: 11,
    nombre: "MLB",
    tipo: "beisbol",
    equipo: "Gorra-White Sox",
    precio: 54500,
    imagen: "img/gorra-white sox.jpg",
  },
  {
    id: 12,
    nombre: "NBA",
    tipo: "basquet",
    equipo: "Gorra-Brooklyn",
    precio: 50000,
    imagen: "img/gorra-brooklyn.jpg",
  },
  {
    id: 13,
    nombre: "MLB",
    tipo: "beisbol",
    equipo: "Gorra-Florida Marlins",
    precio: 55000,
    imagen: "img/gorra-marlins.jpg",
  },
  {
    id: 14,
    nombre: "MLB",
    tipo: "beisbol",
    equipo: "Gorra-milwaukee brewers",
    precio: 45500,
    imagen: "img/gorra-milwaukee.jpg",
  },
  {
    id: 15,
    nombre: "Formula1",
    tipo: "Automovilismo",
    equipo: "Gorra-hass f1",
    precio: 48000,
    imagen: "img/gorra-hass.jpg",
  },
  {
    id: 16,
    nombre: "Formula1",
    tipo: "Automovilismo",
    equipo: "Gorra-mclaren F1",
    precio: 50000,
    imagen: "img/gorra-mclaren.jpg",
  },
  {
    id: 17,
    nombre: "Formula1",
    tipo: "Automovilismo",
    equipo: "Gorra-redbull F1",
    precio: 54500,
    imagen: "img/gorra-redbull2.jpg",
  },
  {
    id: 18,
    nombre: "Formula1",
    tipo: "Automovilismo",
    equipo: "Gorra-williams F1",
    precio: 57500,
    imagen: "img/gorra-williams.jpg",
  },
  {
    id: 19,
    nombre: "NBA",
    tipo: "basquet",
    equipo: "Gorra-jordan NBA",
    precio: 55000,
    imagen: "img/gorra-jordan.jpg",
  },
  {
    id: 20,
    nombre: "NBA",
    tipo: "basquet",
    equipo: "Gorra-NEW YORK KINICKS",
    precio: 55500,
    imagen: "img/gorra-newyorkknicks.jpg",
  },
  {
    id: 21,
    nombre: "MLB",
    tipo: "beisbol",
    equipo: "Gorra-kansas city",
    precio: 48000,
    imagen: "img/gorra-kansascity.jpg",
  },
  {
    id: 22,
    nombre: "Formula1",
    tipo: "Automovilismo",
    equipo: "Gorra-alpine F1",
    precio: 50000,
    imagen: "img/gorra-alpine.jpg",
  },
  {
    id: 23,
    nombre: "MLB",
    tipo: "beisbol",
    equipo: "Gorra-cardenales san luis",
    precio: 54500,
    imagen: "img/gorra-cardenales.jpg",
  },
  {
    id: 24,
    nombre: "NBA",
    tipo: "basquet",
    equipo: "Gorra-chicago bulls",
    precio: 50000,
    imagen: "img/gorra-chicagobulls2.jpg",
  },
];

const contenedor = document.getElementById("productos");
const verCarrito = document.getElementById("verCarrito");
const modal = document.getElementById("modalCarrito");
const cerrarCarrito = document.getElementById("cerrarCarrito");
const itemsCarrito = document.getElementById("itemsCarrito");
const contador = document.getElementById("contador");
const total = document.getElementById("total");
const filtroTipo = document.getElementById("filtroTipo");
const filtroEquipo = document.getElementById("filtroEquipo");
const finalizarCompra = document.getElementById("finalizarCompra");

const modalPago = document.getElementById("modalPago");
const formPago = document.getElementById("formPago");
const cancelarPago = document.getElementById("cancelarPago");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function mostrarProductos(lista) {
  contenedor.innerHTML = "";
  lista.forEach((prod) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
            <img src="${prod.imagen}" alt="${prod.nombre}">
            <h3>${prod.nombre}</h3>
            <p>${prod.equipo.toUpperCase()}</p>
            <p>$${prod.precio}</p>
            <button onclick="agregarAlCarrito(${
              prod.id
            })">Agregar al carrito</button>
        `;
    contenedor.appendChild(card);
  });
}

mostrarProductos(productos);
actualizarCarrito();

filtroTipo.addEventListener("change", aplicarFiltros);
filtroEquipo.addEventListener("input", aplicarFiltros);

function aplicarFiltros() {
  const tipoSeleccionado = filtroTipo.value;
  const textoBusqueda = filtroEquipo.value.toLowerCase();

  let filtrados = productos;

  if (tipoSeleccionado !== "todos") {
    filtrados = filtrados.filter((p) => p.tipo === tipoSeleccionado);
  }

  if (textoBusqueda.trim() !== "") {
    filtrados = filtrados.filter((p) =>
      p.equipo.toLowerCase().includes(textoBusqueda),
    );
  }

  mostrarProductos(filtrados);
}

function agregarAlCarrito(id) {
  const producto = productos.find((p) => p.id === id);
  carrito.push(producto);
  guardarCarrito();
  actualizarCarrito();

  Swal.fire({
    title: "Producto agregado",
    text: `${producto.nombre} ${producto.equipo} se agregó al carrito`,
    icon: "success",
    timer: 1500,
    showConfirmButton: false,
  });

  setTimeout(() => {
    mostrarPromoSuscripcion();
  }, 1600);
}

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function actualizarCarrito() {
  contador.textContent = carrito.length;
  itemsCarrito.innerHTML = "";

  carrito.forEach((item, index) => {
    const div = document.createElement("div");
    div.innerHTML = `
            <p>${item.nombre} - $${item.precio}</p>
            <button onclick="eliminarDelCarrito(${index})">❌</button>
        `;
    itemsCarrito.appendChild(div);
  });

  const totalCompra = carrito.reduce((acc, prod) => acc + prod.precio, 0);
  total.textContent = `Total: $${totalCompra}`;
}

function eliminarDelCarrito(indice) {
  const producto = carrito[indice];

  Swal.fire({
    title: "¿Eliminar producto?",
    text: `¿Querés quitar ${producto.nombre} ${producto.equipo} del carrito?`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    confirmButtonColor: "#f4a600",
    cancelButtonText: "Cancelar",
    cancelButtonColor: "#e90a0a",
    reverseButtons: true,
  }).then((result) => {
    if (result.isConfirmed) {
      carrito.splice(indice, 1);
      guardarCarrito();
      actualizarCarrito();

      Swal.fire({
        title: "Producto eliminado",
        icon: "success",
        timer: 1200,
        showConfirmButton: false,
      });
    }
  });
}

verCarrito.addEventListener("click", () => {
  modal.style.display = "flex";
});

cerrarCarrito.addEventListener("click", () => {
  modal.style.display = "none";
});

finalizarCompra.addEventListener("click", () => {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío");
    return;
  }
  modal.style.display = "none";
  modalPago.style.display = "flex";
});

cancelarPago.addEventListener("click", () => {
  modalPago.style.display = "none";
});

formPago.addEventListener("submit", (e) => {
  e.preventDefault();
  alert(
    "✅ ¡Compra realizada con éxito! Gracias por tu pedido, " +
      document.getElementById("nombre").value,
  );
  carrito = [];
  localStorage.removeItem("carrito");
  actualizarCarrito();
  modalPago.style.display = "none";
});

async function obtenerProductos() {
  try {
    // simulamos demora de red
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // simulamos posible error
    if (Math.random() < 0.1) {
      throw new Error("Error al cargar productos");
    }

    return productos;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

function mostrarPromoSuscripcion() {
  Swal.fire({
    title: "ENTERATE ANTES QUE NADIE",
    html: `
      <p style="font-size:16px;margin-bottom:8px;">
        Promos y lanzamientos exclusivos
      </p>
      <input class="swal2-input" placeholder="Nombre">
      <input class="swal2-input" type="email" placeholder="Correo electrónico">
    `,
    confirmButtonText: "SUSCRIBIRME",
    showCancelButton: true,
    cancelButtonText: "NO QUIERO",
    confirmButtonColor: "#f4a600",
    cancelButtonColor: "#e90a0a",

    position: "bottom-end",
    backdrop: false,
    showCloseButton: true,
    allowOutsideClick: true,
    customClass: { popup: "promo-suscripcion-popup" },
  });
}
