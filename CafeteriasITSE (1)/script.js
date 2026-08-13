/* ==========================================================
   Cafeterías del ITSE - script.js
   Funciones generales: navbar, scroll, toast, carrito
   ========================================================== */

// ----- Menu hamburguesa -----
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("abierto");
  });
}

document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    if (navLinks) navLinks.classList.remove("abierto");
  });
});

// ----- Navbar con sombra al hacer scroll -----
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", function () {
  if (window.scrollY > 30) {
    navbar.style.boxShadow = "0 4px 16px rgba(0,0,0,0.35)";
  } else {
    navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.25)";
  }
});

// ----- Animacion al hacer scroll (reveal) -----
const elementosReveal = document.querySelectorAll(".reveal");

const observador = new IntersectionObserver(
  function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("mostrado");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.15 }
);

elementosReveal.forEach(function (el) {
  observador.observe(el);
});

// ----- Boton volver arriba -----
const btnArriba = document.querySelector(".btn-arriba");

if (btnArriba) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 500) {
      btnArriba.classList.add("visible");
    } else {
      btnArriba.classList.remove("visible");
    }
  });

  btnArriba.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ----- Toast (notificacion) -----
function mostrarToast(mensaje) {
  const toast = document.querySelector(".toast");
  if (!toast) return;
  toast.querySelector("span").textContent = mensaje;
  toast.classList.add("mostrar");
  setTimeout(function () {
    toast.classList.remove("mostrar");
  }, 2200);
}

/* ==========================================================
   CARRITO DE COMPRAS
   Cada kiosco crea su propio carrito usando esta clase,
   pasando un nombre unico (para guardar en localStorage)
   y la lista de productos del kiosco.
   ========================================================== */

class Carrito {
  constructor(nombreTienda) {
    this.nombreTienda = nombreTienda;
    this.claveGuardado = "carrito_" + nombreTienda;
    this.items = this.cargar();
  }

  cargar() {
    const datos = localStorage.getItem(this.claveGuardado);
    return datos ? JSON.parse(datos) : [];
  }

  guardar() {
    localStorage.setItem(this.claveGuardado, JSON.stringify(this.items));
  }

  agregar(producto) {
    const existente = this.items.find(function (item) {
      return item.id === producto.id;
    });

    if (existente) {
      existente.cantidad++;
    } else {
      this.items.push({
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        imagen: producto.imagen,
        cantidad: 1,
      });
    }

    this.guardar();
    this.actualizarInterfaz();
    mostrarToast("Producto agregado correctamente.");
  }

  quitar(id) {
    this.items = this.items.filter(function (item) {
      return item.id !== id;
    });
    this.guardar();
    this.actualizarInterfaz();
  }

  cambiarCantidad(id, cambio) {
    const item = this.items.find(function (i) {
      return i.id === id;
    });
    if (!item) return;

    item.cantidad += cambio;

    if (item.cantidad <= 0) {
      this.quitar(id);
      return;
    }

    this.guardar();
    this.actualizarInterfaz();
  }

  vaciar() {
    this.items = [];
    this.guardar();
    this.actualizarInterfaz();
  }

  totalUnidades() {
    return this.items.reduce(function (total, item) {
      return total + item.cantidad;
    }, 0);
  }

  totalPrecio() {
    return this.items.reduce(function (total, item) {
      return total + item.cantidad * item.precio;
    }, 0);
  }

  actualizarInterfaz() {
    const contador = document.querySelector(".contador-carrito");
    if (contador) contador.textContent = this.totalUnidades();

    const lista = document.querySelector(".lista-carrito");
    const pie = document.querySelector(".pie-carrito");
    if (!lista) return;

    if (this.items.length === 0) {
      lista.innerHTML = '<p class="carrito-vacio">🛒 Tu carrito está vacío.<br>Agrega productos del menú.</p>';
      if (pie) pie.style.display = "none";
      return;
    }

    if (pie) pie.style.display = "block";

    lista.innerHTML = "";

    const self = this;
    this.items.forEach(function (item) {
      const fila = document.createElement("div");
      fila.classList.add("item-carrito");
      fila.innerHTML = `
        <img src="${item.imagen}" alt="${item.nombre}">
        <div class="datos-item">
          <h5>${item.nombre}</h5>
          <span>$${item.precio.toFixed(2)} c/u</span>
          <div class="controles-cantidad">
            <button class="restar">−</button>
            <span>${item.cantidad}</span>
            <button class="sumar">+</button>
          </div>
        </div>
        <button class="eliminar-item">✕</button>
      `;

      fila.querySelector(".sumar").addEventListener("click", function () {
        self.cambiarCantidad(item.id, 1);
      });
      fila.querySelector(".restar").addEventListener("click", function () {
        self.cambiarCantidad(item.id, -1);
      });
      fila.querySelector(".eliminar-item").addEventListener("click", function () {
        self.quitar(item.id);
      });

      lista.appendChild(fila);
    });

    const subtotalEl = document.querySelector(".valor-subtotal");
    const totalEl = document.querySelector(".valor-total");
    if (subtotalEl) subtotalEl.textContent = "$" + this.totalPrecio().toFixed(2);
    if (totalEl) totalEl.textContent = "$" + this.totalPrecio().toFixed(2);
  }
}

// ----- Abrir / cerrar panel del carrito -----
function inicializarPanelCarrito() {
  const btnAbrir = document.querySelector(".btn-carrito-flotante");
  const panel = document.querySelector(".panel-carrito");
  const overlay = document.querySelector(".overlay-carrito");
  const btnCerrar = document.querySelector(".cerrar-carrito");

  if (!btnAbrir || !panel) return;

  function abrir() {
    panel.classList.add("abierto");
    overlay.classList.add("activo");
  }

  function cerrar() {
    panel.classList.remove("abierto");
    overlay.classList.remove("activo");
  }

  btnAbrir.addEventListener("click", abrir);
  if (btnCerrar) btnCerrar.addEventListener("click", cerrar);
  if (overlay) overlay.addEventListener("click", cerrar);
}

inicializarPanelCarrito();

// ----- Crear tarjeta HTML de un producto -----
function crearTarjetaProducto(producto) {
  const div = document.createElement("div");
  div.classList.add("tarjeta-producto");
  div.innerHTML = `
    <div class="imagen-producto">
      <img src="${producto.imagen}" alt="${producto.nombre}">
    </div>
    <div class="info-producto">
      <span class="categoria-chip">${producto.categoria}</span>
      <h4>${producto.nombre}</h4>
      <div class="fila-precio">
        <span class="precio">$${producto.precio.toFixed(2)}</span>
        <button class="btn-agregar">Agregar</button>
      </div>
    </div>
  `;

  div.querySelector(".btn-agregar").addEventListener("click", function () {
    div.style.transform = "scale(0.95)";
    setTimeout(function () {
      div.style.transform = "";
    }, 150);
    window.carritoActual.agregar(producto);
  });

  return div;
}

// ----- Boton "Ordenar pedido" -----
function inicializarBotonPedido() {
  const btnPedido = document.querySelector(".btn-ordenar");
  if (!btnPedido) return;

  btnPedido.addEventListener("click", function () {
    if (window.carritoActual.items.length === 0) {
      mostrarToast("Tu carrito está vacío.");
      return;
    }
    mostrarToast("Pedido enviado correctamente.");
    window.carritoActual.vaciar();
    document.querySelector(".panel-carrito").classList.remove("abierto");
    document.querySelector(".overlay-carrito").classList.remove("activo");
  });
}

/* ==========================================================
   INICIALIZAR TIENDA DE UN KIOSCO
   Recibe la lista de productos y el nombre del kiosco.
   Arma buscador, filtros por categoria, orden por precio
   y pinta las tarjetas de producto.
   ========================================================== */
function inicializarTienda(productos, nombreTienda) {
  window.carritoActual = new Carrito(nombreTienda);

  const zona = document.getElementById("zonaProductos");
  const contenedorFiltros = document.getElementById("filtros");
  const inputBuscar = document.getElementById("buscador");
  const selectOrden = document.getElementById("ordenSelect");

  const categorias = ["Todos"].concat(
    productos
      .map(function (p) {
        return p.categoria;
      })
      .filter(function (cat, index, self) {
        return self.indexOf(cat) === index;
      })
  );

  let categoriaActiva = "Todos";
  let texto = "";
  let orden = "normal";

  // Pintar botones de filtro
  categorias.forEach(function (cat) {
    const boton = document.createElement("button");
    boton.classList.add("filtro-btn");
    boton.textContent = cat;
    if (cat === "Todos") boton.classList.add("activo");

    boton.addEventListener("click", function () {
      categoriaActiva = cat;
      document.querySelectorAll(".filtro-btn").forEach(function (b) {
        b.classList.remove("activo");
      });
      boton.classList.add("activo");
      pintarProductos();
    });

    contenedorFiltros.appendChild(boton);
  });

  if (inputBuscar) {
    inputBuscar.addEventListener("input", function () {
      texto = inputBuscar.value.toLowerCase().trim();
      pintarProductos();
    });
  }

  if (selectOrden) {
    selectOrden.addEventListener("change", function () {
      orden = selectOrden.value;
      pintarProductos();
    });
  }

  function pintarProductos() {
    let lista = productos.filter(function (p) {
      const coincideCategoria = categoriaActiva === "Todos" || p.categoria === categoriaActiva;
      const coincideTexto = p.nombre.toLowerCase().includes(texto);
      return coincideCategoria && coincideTexto;
    });

    if (orden === "menor") {
      lista = lista.slice().sort(function (a, b) {
        return a.precio - b.precio;
      });
    } else if (orden === "mayor") {
      lista = lista.slice().sort(function (a, b) {
        return b.precio - a.precio;
      });
    }

    zona.innerHTML = "";

    if (lista.length === 0) {
      zona.innerHTML = '<div class="sin-resultados">😕 No se encontraron productos con esa búsqueda.</div>';
      return;
    }

    lista.forEach(function (producto) {
      zona.appendChild(crearTarjetaProducto(producto));
    });
  }

  pintarProductos();
  window.carritoActual.actualizarInterfaz();
  inicializarBotonPedido();
}
