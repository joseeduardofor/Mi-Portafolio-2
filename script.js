// Matrix Canvas Effect
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');
let matrixInterval;

function setMatrixSize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener('resize', setMatrixSize);

function startMatrix() {
  setMatrixSize();
  const cols = Math.floor(canvas.width / 25);
  const drops = Array(cols).fill(1);
  const chars = "01アイウエオカキクケコABCDEFGHIJKLMNOPQRSTUVWXYZ";
  
  function draw() {
    if (!ctx) return;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0f9';
    ctx.font = '18px monospace';
    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * 25, drops[i] * 22);
      if (drops[i] * 22 > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  
  if (matrixInterval) clearInterval(matrixInterval);
  matrixInterval = setInterval(draw, 45);
}

startMatrix();

// Dark / Light Mode
const body = document.body;
const toggleBtn = document.getElementById('darkLightToggle');
const modeSpan = document.getElementById('modeText');

function setTheme(theme) {
  if (theme === 'light') {
    body.classList.remove('dark-mode');
    body.classList.add('light-mode');
    modeSpan.innerText = 'Light';
    localStorage.setItem('theme', 'light');
  } else {
    body.classList.remove('light-mode');
    body.classList.add('dark-mode');
    modeSpan.innerText = 'Dark';
    localStorage.setItem('theme', 'dark');
  }
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') setTheme('light');
else setTheme('dark');

toggleBtn.addEventListener('click', () => {
  if (body.classList.contains('dark-mode')) setTheme('light');
  else setTheme('dark');
});

// Filtros de proyectos
const filterBtns = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('.project-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    projects.forEach(proj => {
      if (filter === 'all' || proj.getAttribute('data-category') === filter) {
        proj.style.display = 'block';
      } else {
        proj.style.display = 'none';
      }
    });
  });
});

// Formulario de contacto con simulación de envío
const contactForm = document.getElementById('contactForm');
const statusDiv = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const mensaje = document.getElementById('mensaje').value.trim();
  
  if (!nombre || !email || !mensaje) {
    statusDiv.innerHTML = '<span class="text-danger">❌ Por favor completa nombre, email y mensaje.</span>';
    return;
  }
  
  // Simulación de envío a jaquezfor1@gmail.com
  console.log(`Simulación enviando a jaquezfor1@gmail.com: ${nombre}, ${email}, ${telefono}, ${mensaje}`);
  statusDiv.innerHTML = '<span class="text-success">✅ Mensaje enviado correctamente (simulación integrada).</span>';
  contactForm.reset();
  setTimeout(() => { statusDiv.innerHTML = ''; }, 4000);
});

// Botón volver arriba
const backBtn = document.getElementById('backToTop');
backBtn.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});