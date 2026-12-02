document.addEventListener("DOMContentLoaded", function () {


    // Código para productos
    var productoLink = document.getElementById("producto-link");
    var productoMenu = document.getElementById("producto-menu");

    if (productoLink && productoMenu) {

        productoLink.addEventListener("click", function (event) {
            event.preventDefault();
            event.stopPropagation(); // 🔥 CLAVE
            productoMenu.classList.toggle("show");
        });

        productoMenu.addEventListener("click", function (event) {
            event.stopPropagation(); // 🔥 CLAVE
        });

        document.addEventListener("click", function () {
            productoMenu.classList.remove("show");
        });
    }



    // Aparición de texto
    const containers = document.querySelectorAll('.conteinertienda, .infotienda, .centralcontainer, .centralcontainer2, .logo-icon, .tienda-informacion, .conteinerinfo');

    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        containers.forEach(container => {
            const elementTop = container.getBoundingClientRect().top;

            if (elementTop < windowHeight - elementVisible) {
                container.classList.add('visible');
            } else {
                container.classList.remove('visible');
            }
        });
    }



    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();




    // Hace que se cierre el cuadrado de tienda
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









    // Código para galería de imágenes
    const galleryNames = document.querySelectorAll('.galeria-name');
    const images = document.querySelectorAll('.gallleryprducts img');

    // Función para mostrar una imagen
    function showImage(index) {
        images.forEach((img, i) => {
            img.classList.toggle('show', i == index);
        });
    }

    galleryNames.forEach(name => {
        name.addEventListener('mouseover', () => {
            const index = name.dataset.img;  // Usando dataset para obtener el valor de data-img
            showImage(index);
        });
    });

    // Asegúrate de que maingallery esté presente antes de agregar el listener
    const maingallery = document.querySelector('.maingallery');
    if (maingallery) {
        maingallery.addEventListener('mouseleave', () => {
            showImage(0); // Mostrar la primera imagen al salir de la galería
        });
    }








const button = document.querySelector('.floating-button');
const content = document.querySelector('.floating-content'); // Reemplaza con la clase de tu menú o ventana que se abre
let closeTimer;

button.addEventListener('click', () => {
    const isOpen = button.classList.toggle('active');
    content.classList.toggle('show', isOpen);

    // Limpiamos cualquier temporizador anterior para que no se crucen
    clearTimeout(closeTimer);

    if (isOpen) {
        // Se cierra solo después de 5 segundos (5000 milisegundos). Podés cambiar el número.
        closeTimer = setTimeout(() => {
            button.classList.remove('active');
            content.classList.remove('show');
        }, 5000);
    }
});













    // Nav: overlay del ul
    const overlay = document.getElementById('overlay');
    if (overlay) {
        overlay.addEventListener('click', function () {
            const menuwrap = document.querySelector('.menuwrap');
            document.getElementById('menu').classList.add('hidden');
            overlay.classList.add('hidden');
            menuwrap.classList.remove('no-scroll');
        });
    }

    // Scroll btn
    var scroll_btn = document.getElementById('scroll_btn');
    if (scroll_btn) {
        scroll_btn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    //Obtener token de acceso
    const refreshAccessToken = async () => {
        const refreshToken = localStorage.getItem('refresh_token');

        if (!refreshToken) {
            console.error('No se encontró el refresh token.');
            return;
        }

        try {
            const response = await fetch('https://api.mercadolibre.com/oauth/token', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams({
                    grant_type: 'refresh_token',
                    refresh_token: refreshToken,
                    client_id: '4323246973136745',
                    client_secret: 'cO9aKV3GMdA2h9aAbMRs5BcFM5IICFkl'
                })
            });
            const data = await response.json();
            // console.log('Token de acceso renovado:', data.access_token);
            localStorage.setItem('access_token', data.access_token);
        } catch (error) {
            console.error('Error al obtener el token:', error);
        }
    };

    //Renovación periódica del token (cada 24 horas)
    setInterval(refreshAccessToken, 24 * 60 * 60 * 1000);

    //Oobtener el token
    const getInitialToken = async () => {
        try {
            const response = await fetch('https://api.mercadolibre.com/oauth/token', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams({
                    grant_type: 'client_credentials',
                    client_id: '4323246973136745',
                    client_secret: 'cO9aKV3GMdA2h9aAbMRs5BcFM5IICFkl'
                })
            });
            const data = await response.json();
            // console.log('Token de acceso inicial:', data.access_token);
            localStorage.setItem('access_token', data.access_token);
            localStorage.setItem('refresh_token', data.refresh_token);
            localStorage.setItem('token_expiration', Date.now() + data.expires_in * 1000); // Expiración en milisegundos
        } catch (error) {
            console.error('Error al obtener el token:', error);
        }
    };


    getInitialToken();
});





function toggleSpecs() {
    const specs = document.getElementById("specs");
    specs.classList.toggle("show");
}
















// Obtener todos los elementos con la clase 'dropdown-item'
var dropdownItems = document.querySelectorAll('.dropdown-item');

// Agregar eventos de mouseover y mouseout para controlar la animación
dropdownItems.forEach(function (item) {
    var img = item.querySelector('img');

    // Cuando se pasa el cursor, mostrar la imagen
    item.addEventListener('mouseenter', function () {
        img.classList.remove('hover-out');
    });

    // Cuando el cursor sale, esconder la imagen con animación inversa
    item.addEventListener('mouseleave', function () {
        img.classList.add('hover-out');
    });
});




