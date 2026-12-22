document.addEventListener("DOMContentLoaded", function () {
  // CÓDIGO PARA PRODUCTOS - MENÚ
  var productoLink = document.getElementById("producto-link");
  var productoMenu = document.getElementById("producto-menu");

  if (productoLink && productoMenu) {
    productoLink.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      productoMenu.classList.toggle("show");
    });

    productoMenu.addEventListener("click", function (event) {
      event.stopPropagation();
    });

    document.addEventListener("click", function () {
      productoMenu.classList.remove("show");
    });
  }

  // APARICIÓN DE TEXTO
  const containers = document.querySelectorAll(
    ".conteinertienda, .infotienda, .centralcontainer, .centralcontainer2, .logo-icon, .tienda-informacion, .conteinerinfo",
  );

  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    containers.forEach((container) => {
      const elementTop = container.getBoundingClientRect().top;

      if (elementTop < windowHeight - elementVisible) {
        container.classList.add("visible");
      } else {
        container.classList.remove("visible");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

  // MODAL DE TIENDA
  const openFsModal = document.getElementById("openFsModal");
  const fsOverlay = document.getElementById("fsOverlay");
  const fsClose = document.getElementById("fsClose");

  if (openFsModal && fsOverlay) {
    openFsModal.addEventListener("click", (e) => {
      e.preventDefault();
      fsOverlay.style.display = "flex";
    });
  }

  if (fsClose && fsOverlay) {
    fsClose.addEventListener("click", () => {
      fsOverlay.style.display = "none";
    });
  }

  // POP-UP
  const popup = document.getElementById("popup");
  const closePopup = document.getElementById("closePopup");

  if (popup && !sessionStorage.getItem("popupCerrado")) {
    popup.style.display = "flex";
  }

  if (closePopup && popup) {
    closePopup.addEventListener("click", () => {
      popup.style.display = "none";
      sessionStorage.setItem("popupCerrado", "true");
    });
  }

  // GALERÍA DE IMÁGENES
  const galleryNames = document.querySelectorAll(".galeria-name");
  const images = document.querySelectorAll(".gallleryprducts img");

  function showImage(index) {
    images.forEach((img, i) => {
      img.classList.toggle("show", i == index);
    });
  }

  galleryNames.forEach((name) => {
    name.addEventListener("mouseover", () => {
      const index = name.dataset.img;
      showImage(index);
    });
  });

  const maingallery = document.querySelector(".maingallery");

  if (maingallery) {
    maingallery.addEventListener("mouseleave", () => {
      showImage(0);
    });
  }

  // MENÚ FLOTANTE
  const button = document.querySelector(".floating-button");
  const content = document.querySelector(".element-container");
  let closeTimer;

  if (button && content) {
    button.addEventListener("click", () => {
      const isOpen = button.classList.toggle("active");
      content.classList.toggle("show", isOpen);

      clearTimeout(closeTimer);

      if (isOpen) {
        closeTimer = setTimeout(() => {
          button.classList.remove("active");
          content.classList.remove("show");
        }, 5000);
      }
    });
  }

  // NAV: OVERLAY DEL UL
  const overlay = document.getElementById("overlay");

  if (overlay) {
    overlay.addEventListener("click", function () {
      const menuwrap = document.querySelector(".menuwrap");
      const menu = document.getElementById("menu");

      if (menu) menu.classList.add("hidden");
      overlay.classList.add("hidden");

      if (menuwrap) menuwrap.classList.remove("no-scroll");
    });
  }

  // BOTÓN SCROLL
  var scroll_btn = document.getElementById("scroll_btn");

  if (scroll_btn) {
    scroll_btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // IMPORTAR PRODUCTOS DESDE JSON
  fetch("js-json/productos.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("No se pudo cargar productos.json");
      }

      return response.json();
    })
    .then((datos) => {
      // OBTENER PRODUCTOS DE TODAS LAS CATEGORÍAS
      const productos = Object.values(datos).flatMap((categoria) =>
        Array.isArray(categoria) ? categoria : [],
      );

      productos.forEach((producto) => {
        const bloque = document.getElementById(producto.id);

        if (!bloque) {
          return;
        }

        // NOMBRE
        const nombre = bloque.querySelector('[data-campo="nombre"]');

        if (nombre) {
          nombre.textContent = producto.nombre;
        }

        // IMÁGENES
        const galeria = bloque.querySelector('[data-campo="imagenes"]');

        if (galeria && Array.isArray(producto.imagenes)) {
          galeria.innerHTML = producto.imagenes
            .map(
              (imagen, index) => `
                <div class="carousel-item ${index === 0 ? "active" : ""}">
                  <img src="${imagen}" class="d-block w-100"
                       alt="${producto.nombre} - Imagen ${index + 1}">
                </div>
              `,
            )
            .join("");
        }

        // MEDIDAS
        const tabla = bloque.querySelector('[data-campo="medidas"]');

        if (tabla && producto.medidas) {
          tabla.innerHTML = Object.entries(producto.medidas)
            .map(
              ([nombre, valor]) => `
                <tr>
                  <td class="titulo_td">${nombre}</td>
                  <td>${valor}</td>
                </tr>
              `,
            )
            .join("");
        }

        // DESCRIPCIÓN
        const descripcion = bloque.querySelector('[data-campo="descripcion"]');

        if (descripcion) {
          if (
            Array.isArray(producto.descripcion) &&
            producto.descripcion.length > 0
          ) {
            descripcion.innerHTML = `
      <ul class="lista_kit">
        ${producto.descripcion.map((texto) => `<li>${texto}</li>`).join("")}
      </ul>
    `;
          } else {
            descripcion.innerHTML = "";
          }
        }

        // PRECIO SEGÚN EXISTENCIA
        const precio = bloque.querySelector('[data-campo="precio"]');

        if (precio) {
          if (producto.existencia === true) {
            precio.style.display = "";
            precio.textContent =
              producto.precio > 0
                ? `$${producto.precio.toLocaleString("es-AR")}`
                : "";
          } else {
            precio.style.display = "none";
          }
        }

        // BOTÓN SEGÚN EXISTENCIA
        const boton = bloque.querySelector('[data-campo="boton"]');

        if (boton) {
          boton.textContent =
            producto.existencia === true
              ? "Encargar por WhatsApp"
              : "Consultar por WhatsApp";
        }
      });
    })
    .catch((error) => {
      console.error("Error al cargar productos:", error);
    });

  // FUNCIÓN TOGGLE SPECS
  function toggleSpecs() {
    const specs = document.getElementById("specs");

    if (specs) {
      specs.classList.toggle("show");
    }
  }

  // ANIMACIÓN DE LOS DROPDOWN
  var dropdownItems = document.querySelectorAll(".dropdown-item");

  dropdownItems.forEach(function (item) {
    var img = item.querySelector("img");

    if (!img) return;

    item.addEventListener("mouseenter", function () {
      img.classList.remove("hover-out");
    });

    item.addEventListener("mouseleave", function () {
      img.classList.add("hover-out");
    });
  });
  











// Menú flotante navideño
const floatingContainer = document.querySelector('.floating-container');
const floatingButton = document.querySelector('.floating-button');

if (floatingContainer && floatingButton) {

    floatingButton.addEventListener('click', () => {
        const isOpen = floatingContainer.classList.toggle('is-open');

        floatingButton.setAttribute('aria-expanded', isOpen);
        floatingButton.setAttribute(
            'aria-label',
            isOpen ? 'Cerrar menú' : 'Abrir menú'
        );
    });

    // Cerrar al hacer clic fuera del menú
    document.addEventListener('click', (event) => {
        if (!floatingContainer.contains(event.target)) {
            floatingContainer.classList.remove('is-open');
            floatingButton.setAttribute('aria-expanded', 'false');
            floatingButton.setAttribute('aria-label', 'Abrir menú');
        }
    });

    // Cerrar con Escape
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            floatingContainer.classList.remove('is-open');
            floatingButton.setAttribute('aria-expanded', 'false');
            floatingButton.setAttribute('aria-label', 'Abrir menú');
        }
    });
}






});
