/* ==========================================================================
   TIRANGA DASH — ARCADE ENDLESS RUNNER ENGINE
   HTML5 Canvas 60 FPS Engine with 3-Stage Parallax Evolution
   ========================================================================== */

class TirangaDashGame {
  constructor() {
    this.canvas = document.getElementById('tiranga-canvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;

    this.isRunning = false;
    this.isPaused = false;
    this.animationId = null;

    // High Score
    this.highScore = parseInt(localStorage.getItem('tiranga_dash_high_score') || '0', 10);

    // Dimensions
    this.baseWidth = 960;
    this.baseHeight = 540;

    // Game State
    this.score = 0;
    this.distance = 0;
    this.speed = 6;
    this.stage = 1; // 1: Old Delhi, 2: Modern India, 3: Futuristic 2047
    this.lastObstacleTime = 0;
    this.lastCollectibleTime = 0;
    this.gameTime = 0;

    // Entities
    this.player = null;
    this.obstacles = [];
    this.collectibles = [];
    this.particles = [];
    this.bgStars = [];

    // Background Layers
    this.bgOffsetFar = 0;
    this.bgOffsetMid = 0;
    this.bgOffsetNear = 0;

    // Keys
    this.keys = { jump: false, slide: false };

    // DOM Elements
    this.startOverlay = document.getElementById('game-start-overlay');
    this.gameOverOverlay = document.getElementById('game-over-overlay');
    this.hudScore = document.getElementById('hud-current-score');
    this.hudHighScore = document.getElementById('hud-high-score');
    this.hudStageBadge = document.getElementById('hud-stage-badge');
    this.hudDistance = document.getElementById('hud-current-distance');
  }

  init() {
    if (!this.canvas) return;
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());

    this.initControls();
    this.initBackgroundStars();
    this.updateHud();

    // Render initial static title background
    this.resetGame();
    this.drawBackground();
  }

  resizeCanvas() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = this.baseWidth;
    this.canvas.height = this.baseHeight;
  }

  initBackgroundStars() {
    this.bgStars = [];
    for (let i = 0; i < 40; i++) {
      this.bgStars.push({
        x: Math.random() * this.baseWidth,
        y: Math.random() * (this.baseHeight * 0.6),
        size: Math.random() * 2 + 1,
        twinkle: Math.random() * Math.PI * 2
      });
    }
  }

  initControls() {
    window.addEventListener('keydown', (e) => {
      if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) {
        e.preventDefault();
        this.triggerJump();
      } else if (['ArrowDown', 'KeyS'].includes(e.code)) {
        e.preventDefault();
        this.triggerSlide(true);
      }
    });

    window.addEventListener('keyup', (e) => {
      if (['ArrowDown', 'KeyS'].includes(e.code)) {
        this.triggerSlide(false);
      }
    });

    // Mobile On-Screen Buttons
    const jumpBtn = document.getElementById('mobile-jump-btn');
    const slideBtn = document.getElementById('mobile-slide-btn');

    if (jumpBtn) {
      jumpBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        this.triggerJump();
      });
      jumpBtn.addEventListener('mousedown', () => this.triggerJump());
    }

    if (slideBtn) {
      slideBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        this.triggerSlide(true);
      });
      slideBtn.addEventListener('touchend', (e) => {
        e.preventDefault();
        this.triggerSlide(false);
      });
      slideBtn.addEventListener('mousedown', () => this.triggerSlide(true));
      slideBtn.addEventListener('mouseup', () => this.triggerSlide(false));
    }
  }

  triggerJump() {
    if (!this.isRunning) return;
    if (this.player && this.player.isGrounded) {
      this.player.vy = -14.5;
      this.player.isGrounded = false;
      if (window.navyaAudio) window.navyaAudio.playJump();

      // Jump dust particles
      this.createParticles(this.player.x + 10, this.player.y + this.player.height, 5, '#ff7a29');
    }
  }

  triggerSlide(isSliding) {
    if (!this.isRunning || !this.player) return;
    this.player.isSliding = isSliding;
    if (isSliding) {
      this.player.height = 30;
      this.player.y = this.baseHeight - 110 + (50 - 30);
    } else {
      this.player.height = 50;
      this.player.y = this.baseHeight - 110;
    }
  }

  startGame() {
    this.resetGame();
    this.isRunning = true;
    if (this.startOverlay) this.startOverlay.style.display = 'none';
    if (this.gameOverOverlay) this.gameOverOverlay.classList.remove('active');

    if (window.navyaAudio) {
      window.navyaAudio.playClick();
      if (window.navyaAudio.isMuted) {
        // start ambient if enabled
      }
    }

    this.lastTime = performance.now();
    this.gameLoop();
  }

  resetGame() {
    this.score = 0;
    this.distance = 0;
    this.speed = 6.5;
    this.stage = 1;
    this.obstacles = [];
    this.collectibles = [];
    this.particles = [];
    this.lastObstacleTime = 0;
    this.lastCollectibleTime = 0;

    const groundY = this.baseHeight - 110;
    this.player = {
      x: 120,
      y: groundY,
      width: 32,
      height: 50,
      vy: 0,
      gravity: 0.72,
      isGrounded: true,
      isSliding: false,
      invincibleTimer: 0,
      runFrame: 0
    };

    this.updateHud();
  }

  gameLoop(currentTime = 0) {
    if (!this.isRunning) return;

    this.update();
    this.draw();

    this.animationId = requestAnimationFrame((time) => this.gameLoop(time));
  }

  update() {
    this.distance += Math.round(this.speed * 0.1);
    this.score += 1;

    // Stage Transitions based on score
    if (this.score > 1200) {
      this.stage = 3;
    } else if (this.score > 500) {
      this.stage = 2;
    } else {
      this.stage = 1;
    }

    // Speed progression
    this.speed = 6.5 + Math.min(8, (this.score / 350) * 0.8);

    // Update Player Physics
    const groundY = this.player.isSliding ? this.baseHeight - 110 + 20 : this.baseHeight - 110;
    
    if (!this.player.isGrounded) {
      this.player.vy += this.player.gravity;
      this.player.y += this.player.vy;

      if (this.player.y >= groundY) {
        this.player.y = groundY;
        this.player.vy = 0;
        this.player.isGrounded = true;
      }
    } else {
      this.player.y = groundY;
    }

    this.player.runFrame += 0.25;

    // Parallax scrolling
    this.bgOffsetFar = (this.bgOffsetFar + this.speed * 0.2) % this.baseWidth;
    this.bgOffsetMid = (this.bgOffsetMid + this.speed * 0.5) % this.baseWidth;
    this.bgOffsetNear = (this.bgOffsetNear + this.speed * 1.0) % this.baseWidth;

    // Spawn Obstacles
    this.gameTime += 1;
    if (this.gameTime - this.lastObstacleTime > Math.max(70, 140 - this.speed * 4)) {
      if (Math.random() < 0.65) {
        this.spawnObstacle();
        this.lastObstacleTime = this.gameTime;
      }
    }

    // Spawn Collectibles
    if (this.gameTime - this.lastCollectibleTime > 80) {
      if (Math.random() < 0.5) {
        this.spawnCollectible();
        this.lastCollectibleTime = this.gameTime;
      }
    }

    // Update Obstacles
    for (let i = this.obstacles.length - 1; i >= 0; i--) {
      const obs = this.obstacles[i];
      obs.x -= this.speed;

      // Collision Check
      if (this.checkCollision(this.player, obs)) {
        this.handleGameOver();
        return;
      }

      if (obs.x + obs.width < 0) {
        this.obstacles.splice(i, 1);
      }
    }

    // Update Collectibles
    for (let i = this.collectibles.length - 1; i >= 0; i--) {
      const col = this.collectibles[i];
      col.x -= this.speed;

      if (this.checkCollision(this.player, col)) {
        this.score += col.points;
        if (window.navyaAudio) window.navyaAudio.playCollect();
        this.createParticles(col.x, col.y, 8, col.color);
        this.collectibles.splice(i, 1);
        continue;
      }

      if (col.x + col.width < 0) {
        this.collectibles.splice(i, 1);
      }
    }

    // Update Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.03;
      if (p.alpha <= 0) {
        this.particles.splice(i, 1);
      }
    }

    this.updateHud();
  }

  spawnObstacle() {
    const isOverhead = Math.random() < 0.35 && this.stage >= 2;
    let obs = {};

    if (isOverhead) {
      // Drone / Overhead Laser Gate (Must Slide)
      obs = {
        x: this.baseWidth + 40,
        y: this.baseHeight - 165,
        width: 42,
        height: 48,
        type: 'overhead',
        color: this.stage === 3 ? '#38bdf8' : '#f59e0b'
      };
    } else {
      // Ground hurdle (Must Jump)
      const h = 42 + Math.random() * 12;
      obs = {
        x: this.baseWidth + 40,
        y: this.baseHeight - 110 + (50 - h),
        width: 32,
        height: h,
        type: 'ground',
        color: this.stage === 1 ? '#e11d48' : '#ef4444'
      };
    }

    this.obstacles.push(obs);
  }

  spawnCollectible() {
    const isAir = Math.random() < 0.5;
    const yPos = isAir ? this.baseHeight - 170 : this.baseHeight - 115;
    const isMedal = Math.random() < 0.2;

    this.collectibles.push({
      x: this.baseWidth + 40,
      y: yPos,
      width: 24,
      height: 24,
      points: isMedal ? 50 : 15,
      color: isMedal ? '#38bdf8' : '#f59e0b',
      isMedal
    });
  }

  checkCollision(p, item) {
    return (
      p.x < item.x + item.width &&
      p.x + p.width > item.x &&
      p.y < item.y + item.height &&
      p.y + p.height > item.y
    );
  }

  createParticles(x, y, count, color) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        size: Math.random() * 4 + 2,
        alpha: 1,
        color
      });
    }
  }

  draw() {
    this.ctx.clearRect(0, 0, this.baseWidth, this.baseHeight);

    this.drawBackground();
    this.drawCollectibles();
    this.drawObstacles();
    this.drawPlayer();
    this.drawParticles();
    this.drawGround();
  }

  drawBackground() {
    const ctx = this.ctx;

    // Sky Gradient based on Stage
    let skyGrad = ctx.createLinearGradient(0, 0, 0, this.baseHeight);
    if (this.stage === 1) {
      // Old Delhi Sunset Heritage
      skyGrad.addColorStop(0, '#1c1917');
      skyGrad.addColorStop(0.5, '#451a03');
      skyGrad.addColorStop(1, '#7c2d12');
    } else if (this.stage === 2) {
      // Modern India Twilight
      skyGrad.addColorStop(0, '#020617');
      skyGrad.addColorStop(0.6, '#0f172a');
      skyGrad.addColorStop(1, '#1e293b');
    } else {
      // Futuristic 2047 Cyber Night
      skyGrad.addColorStop(0, '#030712');
      skyGrad.addColorStop(0.5, '#0c1a30');
      skyGrad.addColorStop(1, '#064e3b');
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, this.baseWidth, this.baseHeight);

    // Stars
    ctx.fillStyle = '#ffffff';
    this.bgStars.forEach(s => {
      ctx.globalAlpha = 0.3 + 0.5 * Math.sin(this.gameTime * 0.05 + s.twinkle);
      ctx.fillRect(s.x, s.y, s.size, s.size);
    });
    ctx.globalAlpha = 1.0;

    // Distant Monuments / City Silhouettes (Parallax Far)
    ctx.fillStyle = this.stage === 1 ? 'rgba(67, 20, 7, 0.6)' : 'rgba(15, 23, 42, 0.6)';
    this.drawDistantSilhouettes(this.bgOffsetFar);

    // Midground Skyline (Parallax Mid)
    ctx.fillStyle = this.stage === 1 ? 'rgba(41, 10, 4, 0.85)' : 'rgba(30, 41, 59, 0.85)';
    this.drawMidSilhouettes(this.bgOffsetMid);
  }

  drawDistantSilhouettes(offset) {
    const ctx = this.ctx;
    const baseY = this.baseHeight - 100;

    for (let x = -offset; x < this.baseWidth + 300; x += 320) {
      if (this.stage === 1) {
        // Red Fort Dome Silhouette
        ctx.beginPath();
        ctx.arc(x + 100, baseY - 60, 45, Math.PI, 0);
        ctx.rect(x + 50, baseY - 60, 100, 60);
        ctx.fill();
      } else if (this.stage === 2) {
        // Modern High-rise towers & ISRO Gantry
        ctx.fillRect(x + 40, baseY - 120, 60, 120);
        ctx.fillRect(x + 120, baseY - 160, 45, 160);
        ctx.fillRect(x + 180, baseY - 90, 70, 90);
      } else {
        // Futuristic Arcologies & Cyber Pillars
        ctx.beginPath();
        ctx.moveTo(x + 50, baseY);
        ctx.lineTo(x + 90, baseY - 180);
        ctx.lineTo(x + 130, baseY);
        ctx.fill();
        ctx.fillRect(x + 160, baseY - 140, 80, 140);
      }
    }
  }

  drawMidSilhouettes(offset) {
    const ctx = this.ctx;
    const baseY = this.baseHeight - 90;

    for (let x = -offset; x < this.baseWidth + 300; x += 220) {
      if (this.stage === 1) {
        // Historic arches & India Gate pillars
        ctx.fillRect(x + 30, baseY - 70, 20, 70);
        ctx.fillRect(x + 70, baseY - 70, 20, 70);
        ctx.fillRect(x + 25, baseY - 85, 70, 15);
      } else if (this.stage === 2) {
        // Metro Rail viaduct pillars
        ctx.fillRect(x + 20, baseY - 65, 35, 65);
        ctx.fillRect(x + 90, baseY - 80, 40, 80);
      } else {
        // Neon floating rings
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 30, baseY - 80, 50, 80);
      }
    }
  }

  drawGround() {
    const ctx = this.ctx;
    const groundY = this.baseHeight - 60;

    // Glowing track
    let trackColor = '#ff7a29';
    if (this.stage === 2) trackColor = '#38bdf8';
    if (this.stage === 3) trackColor = '#10b981';

    // Top neon glow line
    ctx.strokeStyle = trackColor;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(this.baseWidth, groundY);
    ctx.stroke();

    // Ground Base
    ctx.fillStyle = '#080c14';
    ctx.fillRect(0, groundY, this.baseWidth, 60);

    // Speed dashes on ground
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 2;
    for (let x = -(this.bgOffsetNear % 40); x < this.baseWidth; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, groundY + 15);
      ctx.lineTo(x + 18, groundY + 15);
      ctx.stroke();
    }
  }

  drawPlayer() {
    const ctx = this.ctx;
    const p = this.player;

    ctx.save();
    ctx.translate(p.x, p.y);

    if (p.isSliding) {
      // Sliding Runner Body (Low Profile)
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 10, 44, 20);

      // Saffron Head
      ctx.fillStyle = '#ff7a29';
      ctx.beginPath();
      ctx.arc(38, 12, 8, 0, Math.PI * 2);
      ctx.fill();

      // Tricolour Ribbon Trail
      this.drawFlagTrail(ctx, -15, 12);
    } else {
      // Upright Runner
      // Legs Animation
      const legOffset = Math.sin(p.runFrame * 2) * 10;

      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      // Back Leg
      ctx.moveTo(14, 30);
      ctx.lineTo(14 - legOffset, 50);
      // Front Leg
      ctx.moveTo(18, 30);
      ctx.lineTo(18 + legOffset, 50);
      ctx.stroke();

      // Torso (White)
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(8, 12, 16, 20);

      // Head
      ctx.fillStyle = '#ff7a29';
      ctx.beginPath();
      ctx.arc(16, 6, 8, 0, Math.PI * 2);
      ctx.fill();

      // Tricolour Trail / Flag held in hand
      this.drawFlagTrail(ctx, -8, 14);
    }

    ctx.restore();
  }

  drawFlagTrail(ctx, x, y) {
    const wave = Math.sin(this.gameTime * 0.2) * 4;

    // Saffron Top Band
    ctx.fillStyle = '#ff7a29';
    ctx.beginPath();
    ctx.moveTo(x, y - 6);
    ctx.quadraticCurveTo(x - 12, y - 6 + wave, x - 26, y - 6);
    ctx.lineTo(x - 26, y - 2);
    ctx.quadraticCurveTo(x - 12, y - 2 + wave, x, y - 2);
    ctx.fill();

    // White Middle Band
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(x, y - 2);
    ctx.quadraticCurveTo(x - 12, y - 2 + wave, x - 26, y - 2);
    ctx.lineTo(x - 26, y + 2);
    ctx.quadraticCurveTo(x - 12, y + 2 + wave, x, y + 2);
    ctx.fill();

    // Green Bottom Band
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.moveTo(x, y + 2);
    ctx.quadraticCurveTo(x - 12, y + 2 + wave, x - 26, y + 2);
    ctx.lineTo(x - 26, y + 6);
    ctx.quadraticCurveTo(x - 12, y + 6 + wave, x, y + 6);
    ctx.fill();
  }

  drawObstacles() {
    const ctx = this.ctx;
    this.obstacles.forEach(obs => {
      if (obs.type === 'overhead') {
        // Floating Drone Sensor Barrier
        ctx.fillStyle = obs.color;
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

        // Laser beam downward
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.7)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(obs.x + obs.width / 2, obs.y + obs.height);
        ctx.lineTo(obs.x + obs.width / 2, obs.y + obs.height + 25);
        ctx.stroke();
      } else {
        // Ground hurdle / Digital barricade
        ctx.fillStyle = obs.color;
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

        // Hazard stripes
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(obs.x + 4, obs.y + 6, obs.width - 8, 4);
        ctx.fillRect(obs.x + 4, obs.y + 16, obs.width - 8, 4);
      }
    });
  }

  drawCollectibles() {
    const ctx = this.ctx;
    this.collectibles.forEach(col => {
      ctx.save();
      ctx.translate(col.x + col.width / 2, col.y + col.height / 2);

      if (col.isMedal) {
        // Ashoka Blue Medal
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else {
        // Saffron Star
        ctx.fillStyle = '#ff7a29';
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          ctx.lineTo(Math.cos((18 + i * 72) * Math.PI / 180) * 11, -Math.sin((18 + i * 72) * Math.PI / 180) * 11);
          ctx.lineTo(Math.cos((54 + i * 72) * Math.PI / 180) * 5, -Math.sin((54 + i * 72) * Math.PI / 180) * 5);
        }
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    });
  }

  drawParticles() {
    const ctx = this.ctx;
    this.particles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  updateHud() {
    if (this.hudScore) this.hudScore.innerText = this.score.toString().padStart(4, '0');
    if (this.hudHighScore) this.hudHighScore.innerText = this.highScore.toString().padStart(4, '0');
    if (this.hudDistance) this.hudDistance.innerText = `${this.distance}m`;

    if (this.hudStageBadge) {
      let stageName = "Stage 1: Old Delhi";
      this.hudStageBadge.className = "game-stage-badge";

      if (this.stage === 2) {
        stageName = "Stage 2: Modern India";
        this.hudStageBadge.classList.add('stage-2');
      } else if (this.stage === 3) {
        stageName = "Stage 3: India 2047";
        this.hudStageBadge.classList.add('stage-3');
      }

      this.hudStageBadge.innerText = stageName;
    }
  }

  handleGameOver() {
    this.isRunning = false;
    if (this.animationId) cancelAnimationFrame(this.animationId);

    if (window.navyaAudio) window.navyaAudio.playGameOver();

    // Check High Score
    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem('tiranga_dash_high_score', this.highScore.toString());
    }

    const finalScoreEl = document.getElementById('game-over-final-score');
    const bestScoreEl = document.getElementById('game-over-best-score');

    if (finalScoreEl) finalScoreEl.innerText = this.score;
    if (bestScoreEl) bestScoreEl.innerText = this.highScore;

    if (this.gameOverOverlay) this.gameOverOverlay.classList.add('active');
  }

  restart() {
    this.startGame();
  }
}

window.tirangaGame = new TirangaDashGame();
