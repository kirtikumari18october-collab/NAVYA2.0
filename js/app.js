/* ==========================================================================
   NAVYA MAIN APPLICATION CONTROLLER
   Light/Dark Theme Switcher, Ambient Canvas, Navigation, Scroll Spying & Confetti
   ========================================================================== */

class NavyaApp {
  constructor() {
    this.ambientCanvas = document.getElementById('ambient-canvas');
    this.ambientCtx = this.ambientCanvas ? this.ambientCanvas.getContext('2d') : null;
    this.particles = [];
    this.navbar = document.getElementById('main-navbar');
    this.mobileDrawer = document.getElementById('mobile-nav-drawer');
    this.hamburger = document.getElementById('nav-hamburger-btn');
    this.soundToggleBtn = document.getElementById('btn-sound-toggle');
    this.themeToggleBtn = document.getElementById('btn-theme-toggle');
    this.currentTheme = localStorage.getItem('navya_theme_mode') || 'dark';
  }

  init() {
    this.initTheme();
    this.initAmbientCanvas();
    this.initNavbar();
    this.initScrollReveal();
    this.initLineageToggles();
    this.initHeroTimePortal();

    // Initialize sub-controllers
    if (window.timelineCtrl) window.timelineCtrl.init();
    if (window.constCtrl) window.constCtrl.init();
    if (window.democracyCtrl) window.democracyCtrl.init();
    if (window.wallCtrl) window.wallCtrl.init();
    if (window.quizCtrl) window.quizCtrl.init();
    if (window.tirangaGame) window.tirangaGame.init();

    // Modal background click listeners
    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.remove('active');
        }
      });
    });

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
      }
    });
  }

  // 1. Light & Dark Theme Controller
  initTheme() {
    this.applyTheme(this.currentTheme);

    if (this.themeToggleBtn) {
      this.themeToggleBtn.addEventListener('click', () => {
        const nextTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(nextTheme);
        if (window.navyaAudio) window.navyaAudio.playClick();
      });
    }
  }

  applyTheme(theme) {
    this.currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('navya_theme_mode', theme);

    if (this.themeToggleBtn) {
      this.themeToggleBtn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
      this.themeToggleBtn.setAttribute('title', theme === 'dark' ? 'Switch to Royal Ivory Light Mode' : 'Switch to Dark Burgundy Mode');
      this.themeToggleBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    }
  }

  // 2. Ambient Background Particles
  initAmbientCanvas() {
    if (!this.ambientCanvas || !this.ambientCtx) return;

    const resize = () => {
      this.ambientCanvas.width = window.innerWidth;
      this.ambientCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['rgba(255, 122, 41, 0.4)', 'rgba(248, 250, 252, 0.3)', 'rgba(16, 185, 129, 0.4)', 'rgba(56, 189, 248, 0.35)'];
    this.particles = [];
    const count = Math.min(60, Math.floor(window.innerWidth / 25));

    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 2 + 0.8,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 0.4,
        vy: -Math.random() * 0.5 - 0.2,
        alpha: Math.random() * 0.6 + 0.2
      });
    }

    const animate = () => {
      this.ambientCtx.clearRect(0, 0, this.ambientCanvas.width, this.ambientCanvas.height);

      this.particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < 0) p.y = this.ambientCanvas.height;
        if (p.x < 0) p.x = this.ambientCanvas.width;
        if (p.x > this.ambientCanvas.width) p.x = 0;

        this.ambientCtx.beginPath();
        this.ambientCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        this.ambientCtx.fillStyle = p.color;
        this.ambientCtx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();
  }

  // 3. Sticky Navbar & Navigation
  initNavbar() {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        this.navbar.classList.add('scrolled');
      } else {
        this.navbar.classList.remove('scrolled');
      }
      this.spyActiveSection();
    });

    if (this.hamburger && this.mobileDrawer) {
      this.hamburger.addEventListener('click', () => {
        const isOpen = this.mobileDrawer.classList.toggle('open');
        this.hamburger.classList.toggle('active', isOpen);
      });
    }

    // Mobile nav links click close drawer
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (this.mobileDrawer) this.mobileDrawer.classList.remove('open');
        if (this.hamburger) this.hamburger.classList.remove('active');
      });
    });

    // Sound toggle
    if (this.soundToggleBtn) {
      this.soundToggleBtn.addEventListener('click', () => {
        if (window.navyaAudio) {
          const isPlaying = window.navyaAudio.toggleSound();
          this.soundToggleBtn.classList.toggle('active', isPlaying);
        }
      });
    }
  }

  spyActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        document.querySelectorAll('.nav-link').forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  // 4. Scroll Reveal Animations
  initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(el => observer.observe(el));
  }

  // 5. India Today Freedom Lineage Toggles
  initLineageToggles() {
    document.querySelectorAll('.lineage-toggle-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const card = btn.closest('.today-card');
        if (!card) return;
        const box = card.querySelector('.lineage-content-box');
        if (box) {
          box.classList.toggle('active');
          const isNowActive = box.classList.contains('active');
          btn.innerHTML = isNowActive 
            ? '<span>Hide 1947 Lineage</span> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>'
            : '<span>Show 1947 Lineage</span> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>';
          
          if (window.navyaAudio) window.navyaAudio.playClick();
        }
      });
    });
  }

  // 6. Hero Time Portal Interaction
  initHeroTimePortal() {
    const nodes = document.querySelectorAll('.time-node');
    nodes.forEach(node => {
      node.addEventListener('click', () => {
        const year = node.getAttribute('data-year');
        if (window.navyaAudio) window.navyaAudio.playClick();

        if (year === '1947') {
          const timelineSection = document.getElementById('timeline');
          if (timelineSection) timelineSection.scrollIntoView({ behavior: 'smooth' });
          if (window.timelineCtrl) window.timelineCtrl.selectCard(0);
        } else if (year === '2026') {
          const todaySection = document.getElementById('india-today');
          if (todaySection) todaySection.scrollIntoView({ behavior: 'smooth' });
        } else if (year === '2047') {
          const wallSection = document.getElementById('vision-wall');
          if (wallSection) wallSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // 7. Confetti & Celebration Burst
  triggerConfetti() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '999';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
    const colors = ['#ff7a29', '#ffffff', '#10b981', '#38bdf8', '#f59e0b'];

    for (let i = 0; i < 100; i++) {
      pieces.push({
        x: canvas.width / 2,
        y: canvas.height * 0.4,
        vx: (Math.random() - 0.5) * 16,
        vy: (Math.random() - 0.7) * 18,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 10,
        alpha: 1
      });
    }

    const animateConfetti = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.4; // gravity
        p.rotation += p.vRot;
        p.alpha -= 0.012;

        if (p.alpha > 0) {
          alive = true;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }
      });

      if (alive) {
        requestAnimationFrame(animateConfetti);
      } else {
        canvas.remove();
      }
    };

    animateConfetti();
  }
}

window.appCtrl = new NavyaApp();
document.addEventListener('DOMContentLoaded', () => {
  window.appCtrl.init();
});
