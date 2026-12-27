const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menú');
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const quoteForm = document.getElementById('quoteForm');
const feedback = document.getElementById('formFeedback');
const WHATSAPP_NUMBER = '573174960376';

if (quoteForm) {
  quoteForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!quoteForm.reportValidity()) return;

    const data = new FormData(quoteForm);
    const name = (data.get('customerName') || '').trim();
    const product = (data.get('product') || '').trim();

    if (!name || !product) {
      if (feedback) feedback.textContent = 'Por favor completa tu nombre y el producto que necesitas.';
      return;
    }

    const message = [
      'Hola, Surtiaseo de Nariño. Quiero solicitar una cotización.',
      '',
      `Nombre o empresa: ${name}`,
      `Tipo de cliente: ${data.get('customerType')}`,
      `Categoría: ${data.get('category')}`,
      `Producto o requerimiento: ${product}`,
      `Cantidad aproximada: ${(data.get('quantity') || 'No especificada').trim() || 'No especificada'}`,
      `Municipio: ${(data.get('city') || 'No especificado').trim() || 'No especificado'}`,
      `Detalles: ${(data.get('details') || 'Sin detalles adicionales').trim() || 'Sin detalles adicionales'}`
    ].join('\n');

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    if (feedback) feedback.textContent = 'Tu solicitud está lista en WhatsApp. Revisa el mensaje y presiona Enviar.';
  });
}
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener('click', function (e) {
    const idDestino = this.getAttribute('href');
    
    // Si el enlace es solo "#", evita saltar arriba y limpia la URL
    if (idDestino === '#') {
      e.preventDefault();
      return;
    }

    const seccion = document.querySelector(idDestino);
    if (seccion) {
      e.preventDefault(); // Evita que aparezca "/#inicio" en la URL
      seccion.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
