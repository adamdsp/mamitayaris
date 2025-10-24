// script.js - navegación y formulario (robusto)

// Espera a que el DOM esté listo
document.addEventListener('DOMContentLoaded', function () {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');
    const contactForm = document.querySelector('.contact-form');
  
    // Toggle del menú (móvil)
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
      });
    }
  
    // Cerrar menú al hacer clic en cualquier enlace del menú (útil en móvil)
    if (navLinks && navLinks.length > 0 && navMenu && navToggle) {
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          navMenu.classList.remove('active');
          navToggle.classList.remove('active');
        });
      });
    }
  
    // Cambiar estilo de la navbar al hacer scroll
    if (navbar) {
      const scrolledClass = 'navbar-scrolled';
      const handleScroll = () => {
        if (window.scrollY > 50) {
          navbar.classList.add(scrolledClass);
        } else {
          navbar.classList.remove(scrolledClass);
        }
      };
      // Inicial
      handleScroll();
      window.addEventListener('scroll', handleScroll);
    }
  
    // Manejo simple del formulario
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // aquí puedes agregar validaciones si quieres
        alert('¡Gracias por tu mensaje! Te responderé pronto.');
        contactForm.reset();
      });
    }
  });
  