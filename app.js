// Cambia esta URL si publicas el instalador en GitHub Releases, Cloudflare R2 u otro servidor.
const LAUNCHER_DOWNLOAD_URL = 'downloads/GEOM-GAME-Launcher-Setup-1.0.0.zip';

const LEGAL = {
  privacy: {
    title: 'Política de Privacidad',
    html: `
      <p><strong>Responsable:</strong> GEOM GAME / GEOM STUDIOS</p>
      <p><strong>GEOM GAME Launcher</strong> utiliza servicios de autenticación y almacenamiento en la nube (Firebase y Cloudinary) para gestionar tu cuenta, perfil y biblioteca de juegos.</p>
      <p>Los archivos locales de sesión y configuración se almacenan únicamente en tu equipo y pueden eliminarse al desinstalar la aplicación.</p>
      <p>El uso de servicios externos está sujeto a sus respectivas políticas de privacidad.</p>
    `,
  },
  terms: {
    title: 'Términos y Licencia',
    html: `
      <p><strong>© 2026 GEOM GAME / GEOM STUDIOS. Todos los derechos reservados.</strong></p>
      <p>Se concede una licencia limitada, no exclusiva y revocable para instalar y usar el cliente <strong>GEOM GAME Launcher</strong> en Windows con fines personales.</p>
      <p>No está permitida la redistribución no autorizada, modificación o ingeniería inversa del instalador o del software.</p>
    `,
  },
};

// Modales legales
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');

function openModal(title, html) {
  modalTitle.textContent = title;
  modalBody.innerHTML = html;
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
}

modal.addEventListener('click', (e) => {
  if (e.target.dataset.close === '1') closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

document.querySelectorAll('[data-legal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const entry = LEGAL[btn.dataset.legal];
    if (entry) openModal(entry.title, entry.html);
  });
});

// Botones de descarga + lectura automática del tamaño si se sirve por HTTP
['btn-download-main', 'btn-download-secondary'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.href = LAUNCHER_DOWNLOAD_URL;
});

(async () => {
  const sizeEl = document.getElementById('installer-size');
  if (!sizeEl || location.protocol === 'file:') return;
  try {
    const res = await fetch(LAUNCHER_DOWNLOAD_URL, { method: 'HEAD' });
    const bytes = Number(res.headers.get('content-length') || 0);
    if (res.ok && bytes > 0) {
      sizeEl.textContent = `Windows x64 · ${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }
  } catch {
    // mantener texto por defecto
  }
})();

// Fondo sutil de partículas conectadas (estética GEOM GAME Launcher)
const canvas = document.getElementById('bg-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;
  const count = 48;
  const pts = [];

  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < count; i++) {
    pts.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1 + Math.random() * 1.4,
    });
  }

  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 31, 53, 0.32)';
      ctx.fill();

      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const d = Math.hypot(dx, dy);
        if (d < 140) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(15, 143, 120, ${0.14 * (1 - d / 140)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(tick);
  };
  tick();
}
