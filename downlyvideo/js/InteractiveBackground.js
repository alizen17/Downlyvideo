document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.bg-container');
  if (!container) return;

  // إخفاء الخلفية في البداية لتجنب الومضة
  container.style.opacity = "0";
  container.style.transition = "opacity 0.5s ease";

  let mousePos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  let particles = [];
  let backgroundShown = false;

  // إظهار الخلفية مرة واحدة فقط
  function showBackground() {
    if (backgroundShown) return;
    container.style.opacity = "1";
    backgroundShown = true;
  }

  // إظهار الخلفية بعد تحميل الصفحة مباشرة
  setTimeout(showBackground, 100);

  function handleMove(x, y) {
    mousePos.x = x;
    mousePos.y = y;

    container.style.setProperty('--x', x + 'px');
    container.style.setProperty('--y', y + 'px');

    createParticle();
  }

  function handleMouseMove(e) {
    handleMove(e.clientX, e.clientY);
  }

  function handleTouchMove(e) {
    if (!e.touches.length) return;
    handleMove(e.touches[0].clientX, e.touches[0].clientY);
  }

  function createParticle() {
    const particleEl = document.createElement('div');
    const size = Math.random() * 3 + 4;
    particleEl.className = 'particle';
    particleEl.style.left = mousePos.x + 'px';
    particleEl.style.top = mousePos.y + 'px';
    particleEl.style.width = size + 'px';
    particleEl.style.height = size + 'px';
    particleEl.style.transform = 'translate(-50%, -50%)';
    container.appendChild(particleEl);

    particles.push({ el: particleEl, opacity: 1 });
    if (particles.length > 20) {
      const old = particles.shift();
      old.el.remove();
    }
  }

  window.addEventListener('mousemove', handleMouseMove, { passive: true });
  window.addEventListener('touchmove', handleTouchMove, { passive: true });

  setInterval(() => {
    particles = particles.filter(p => {
      p.opacity -= 0.05;
      p.el.style.opacity = p.opacity;
      if (p.opacity <= 0) {
        p.el.remove();
        return false;
      }
      return true;
    });
  }, 50);
});
