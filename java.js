document.addEventListener('DOMContentLoaded', () => {

  // ==== 1. Menú móvil ====
  const toggleBtn = document.getElementById('menu-toggle');
  const menu = document.getElementById('menu');
  toggleBtn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  // ==== 2. Tabs ====
  const tabs = document.querySelectorAll('.tab');
  const contents = document.querySelectorAll('.tab-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));

      tab.classList.add('active');
      document.getElementById(`tab-${target}`).classList.add('active');
    });
  });

  // ==== 3. Validación de formulario ====
  const form = document.getElementById('contactForm');
  const errorDiv = document.getElementById('formError');

  form.addEventListener('submit', e => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    if (!nombre || !email || !mensaje) {
      errorDiv.textContent = 'Todos los campos son obligatorios.';
      return;
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValido) {
      errorDiv.textContent = 'Por favor, ingresa un correo válido.';
      return;
    }

    errorDiv.textContent = '';
    alert('Formulario enviado con éxito.');
    form.reset();
  });

});
const botones = document.querySelectorAll(".boton");
const contenidos = document.querySelectorAll(".tab-content");

botones.forEach(boton => {
  boton.addEventListener("click", () => {
    const tabId = boton.getAttribute("data-tab");

    contenidos.forEach(c => c.classList.remove("active"));
    document.getElementById(tabId).classList.add("active");
  });
});

/*funcionalidad del panel*/
