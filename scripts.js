document.addEventListener('DOMContentLoaded', () => {
    // Definición de los datos de los productos
    const PRODUCTS_DATA = [
        {
            name: "MT-09", desc: "Hyper Naked, 890cc, 115hp", price: "$52.000.000 COP",
            link: "https://www.incolmotos-yamaha.com.co/vehiculo/mt09a/2317/",
            colors: [
                { name: "Negro", color: "#222", img: "assets/mt09_black.png" },
         
                { name: "Gris", color: "#b0b0b0", img: "assets/Mt09_2024_gris.jpg" }
            ]
        },
        {
            name: "R15 V4", desc: "Deportiva, 155cc, 18.4hp", price: "$18.500.000 COP",
            link: "https://www.incolmotos-yamaha.com.co/vehiculo/r15v4/2318/",
            colors: [
                { name: "Azul", color: "#1e4fa3", img: "assets/r15.webp" }
             
            ]
        },
        {
            name: "FZ25", desc: "Naked, 249cc, 20.8hp", price: "$15.900.000 COP",
            link: "https://www.incolmotos-yamaha.com.co/vehiculo/fz25/2319/",
            colors: [
          
                { name: "Azul", color: "#1e4fa3", img: "assets/fz25.jpg" }
            ]
        },
        {
            name: "XMAX 300", desc: "Scooter, 292cc, 27.6hp", price: "$32.000.000 COP",
            link: "https://www.incolmotos-yamaha.com.co/vehiculo/xmax300/2320/",
            colors: [
                { name: "Negro", color: "#222", img: "assets/xmax-300-negra.jpg" },
          
            ]
        },
        {
            name: "XTZ 150", desc: "Doble propósito, 149cc, 12.3hp", price: "$12.800.000 COP",
            link: "https://www.incolmotos-yamaha.com.co/vehiculo/xtz150/2321/",
            colors: [
                { name: "Azul", color: "#1e4fa3", img: "assets/Motocicleta-XTZ150-Azul-En-Servimotos-Yamaha.png" },
              
            ]
        },
        {
            name: "R3 V3", desc: "Deportiva, 321cc, 42hp", price: "$29.900.000 COP",
            link: "https://www.incolmotos-yamaha.com.co/vehiculo/fazer25/2322/",
            colors: [
                { name: "Azul", color: "#1e4fa3", img: "assets/R3.jpeg" },

            ]
        }
    ];

    // Referencias a elementos del DOM
    const DOMElements = {
        videoHome: document.getElementById('inicio'),
        videoFooter: document.querySelector('.video-footer'),
        galleryModal: document.getElementById('galleryModal'),
        galleryImgs: document.querySelectorAll('.gallery-img'),
        galleryModalImg: document.getElementById('galleryModalImg'),
        galleryModalCaption: document.getElementById('galleryModalCaption'),
        galleryClose: document.getElementById('galleryClose'),
        productModal: document.getElementById('productModal'),
        productModalClose: document.querySelector('.product-modal-close'), // <-- cambio aquí
        detallesButtons: document.querySelectorAll('.detalles')
    };

    // Desestructuración para un acceso más fácil
    const {
        videoHome,
        videoFooter,
        galleryModal,
        galleryImgs,
        galleryModalImg,
        galleryModalCaption,
        galleryClose,
        productModal,
        productModalClose,
        detallesButtons
    } = DOMElements;

    // --- Lógica del Navbar Ocultable ---
    if (videoHome && videoFooter) {
        window.addEventListener('scroll', () => {
            const videoRect = videoHome.getBoundingClientRect();
            if (videoRect.bottom > 80) {
                videoFooter.classList.add('hide-footer');
            } else {
                videoFooter.classList.remove('hide-footer');
            }
        });
    }

    // --- Lógica del Modal de Galería ---
    if (galleryImgs.length > 0 && galleryModal) {
        galleryImgs.forEach(img => {
            img.addEventListener('click', function () {
                galleryModal.style.display = 'flex';
                galleryModalImg.src = this.src;
                galleryModalCaption.textContent = this.alt;
            });
        });

        if (galleryClose) {
            galleryClose.addEventListener('click', () => {
                galleryModal.style.display = 'none';
            });
        }

        window.addEventListener('click', (event) => {
            if (event.target === galleryModal) {
                galleryModal.style.display = 'none';
            }
        });
    }

    // --- Lógica del Modal de Producto (Catálogo) ---
    // Función para abrir el modal del producto
    function openProductModal(product) {
        const modalElements = {
            img: document.getElementById('modalProductImg'),
            name: document.getElementById('modalProductName'),
            desc: document.getElementById('modalProductDesc'),
            price: document.getElementById('modalProductPrice'),
            link: document.getElementById('modalProductLink'),
            colorOptions: document.getElementById('modalColorOptions')
        };

        const { img, name, desc, price, link, colorOptions } = modalElements;

        // Establece la imagen inicial, el nombre, la descripción y el precio del producto
        img.src = product.colors[0].img;
        name.textContent = product.name;
        desc.textContent = product.desc;
        price.textContent = product.price;
        link.href = product.link;

        // Renderiza las opciones de color
        colorOptions.innerHTML = '';
        product.colors.forEach((c, i) => {
            const colorDiv = document.createElement('span');
            colorDiv.className = `color-circle ${i === 0 ? 'selected' : ''}`;
            colorDiv.style.background = c.color;
            colorDiv.title = c.name;

            colorDiv.addEventListener('click', () => {
                img.src = c.img;
                colorOptions.querySelectorAll('.color-circle').forEach(el => el.classList.remove('selected'));
                colorDiv.classList.add('selected');
            });
            colorOptions.appendChild(colorDiv);
        });

        // Muestra el modal
        productModal.style.display = 'flex';
    }

    // Eventos para los botones del catálogo
    if (detallesButtons.length > 0 && productModal && productModalClose) {
        detallesButtons.forEach((btn, idx) => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                openProductModal(PRODUCTS_DATA[idx]);
            });
        });

        productModalClose.addEventListener('click', () => {
            productModal.style.display = 'none';
        });

        window.addEventListener('click', (event) => {
            if (event.target === productModal) {
                productModal.style.display = 'none';
            }
        });
    }
});