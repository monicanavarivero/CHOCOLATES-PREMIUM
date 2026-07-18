document.addEventListener('DOMContentLoaded', () => {
    
    // CONTROL DEL MENÚ DE HAMBURGUESA MOBILE
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (navToggle && navMenu) {
        // Alternar el menú al presionar el botón
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Cerrar el menú automáticamente al hacer clic en un enlace de sección
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // MANEJO DEL FORMULARIO DE PEDIDO DE PRODUCTOS
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const product = document.getElementById('orderProduct').value;
            const quantity = document.getElementById('orderQuantity').value;
            const message = document.getElementById('orderMessage').value;

            alert(`¡Pedido Recibido!\nProducto: ${product}\nCantidad: ${quantity}\nNota: ${message || 'Ninguna'}\n\nNos pondremos en contacto contigo pronto.`);
            
            orderForm.reset();
        });
    }

    // MANEJO DEL FORMULARIO DE CONTACTO GENERAL
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const fullName = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const requirements = document.getElementById('requirements').value;

            alert(`¡Mensaje Enviado!\nGracias ${fullName}. Hemos registrado tu solicitud y nos comunicaremos al teléfono ${phone} o al correo ${email}.`);

            contactForm.reset();
        });
    }
});