/* ==========================================================================
   NAVYA CONSTITUTION ENGINE
   Illustrated Fundamental Rights, Freedom Network & Preamble Pillars
   ========================================================================== */

const RIGHTS_DATA = [
  {
    id: "equality",
    title: "Right to Equality",
    articles: "Articles 14 – 18",
    icon: "⚖️",
    motif: "☸️ Dharma Chakra",
    headerGrad: "linear-gradient(135deg, rgba(37, 99, 235, 0.3) 0%, rgba(56, 189, 248, 0.1) 100%)",
    desc: "Guarantees equality before the law, prohibits discrimination, and abolishes untouchability and titles across the Republic.",
    detail: {
      headline: "The Bedrock of Democratic Dignity",
      explanation: "Article 14 ensures that no individual is above the law, while Article 15 dismantles centuries of discriminatory stratification. In 2026, this translates into algorithmic fairness, equal access to digital public goods, and gender parity in leadership and STEM.",
      caseLaw: "Landmark: Kesavananda Bharati (1973) — Equality established as part of the unalterable Basic Structure."
    }
  },
  {
    id: "freedom",
    title: "Right to Freedom",
    articles: "Articles 19 – 22",
    icon: "🕊️",
    motif: "🦚 Mayura Freedom",
    headerGrad: "linear-gradient(135deg, rgba(255, 122, 41, 0.3) 0%, rgba(245, 158, 11, 0.1) 100%)",
    desc: "Enshrines freedom of speech, assembly, association, movement, profession, and the inviolable Right to Life & Privacy (Art. 21).",
    detail: {
      headline: "The Breath of an Open Society",
      explanation: "Article 19 grants the six sacred freedoms, while Article 21 has evolved to encompass the Right to Privacy (Puttaswamy 2017), clean environment, and right to digital expression. It ensures every citizen can innovate, dissent, and build without fear.",
      caseLaw: "Landmark: Maneka Gandhi (1978) & K.S. Puttaswamy (2017) — Expansion of liberty and digital privacy."
    }
  },
  {
    id: "exploitation",
    title: "Right against Exploitation",
    articles: "Articles 23 – 24",
    icon: "🛡️",
    motif: "⚔️ Raksha Shield",
    headerGrad: "linear-gradient(135deg, rgba(239, 68, 68, 0.3) 0%, rgba(244, 63, 94, 0.1) 100%)",
    desc: "Prohibits all forms of forced labor (begar), human trafficking, and employment of children in hazardous industries.",
    detail: {
      headline: "Shielding the Vulnerable",
      explanation: "Constitutional protection that directly attacks bonded labor, human trafficking, and child labor. In modern India, this mandates ethical supply chains, algorithmic worker safeguards in the gig economy, and universal protection for child education.",
      caseLaw: "Landmark: Bandhua Mukti Morcha (1984) — Complete eradication of bonded servitude."
    }
  },
  {
    id: "religion",
    title: "Right to Freedom of Religion",
    articles: "Articles 25 – 28",
    icon: "🪔",
    motif: "🪷 Sarva Dharma",
    headerGrad: "linear-gradient(135deg, rgba(245, 158, 11, 0.3) 0%, rgba(217, 119, 6, 0.1) 100%)",
    desc: "Guarantees freedom of conscience, the right to profess, practice, and propagate any faith under equal state protection.",
    detail: {
      headline: "Sarva Dharma Sambhava",
      explanation: "India’s unique secularism does not oppose religion but ensures equal respect and protection for all spiritual traditions. It empowers every citizen to pursue faith or rationalist inquiry with constitutional sanctity.",
      caseLaw: "Landmark: S.R. Bommai (1994) — Secularism as a core tenet of the Basic Structure."
    }
  },
  {
    id: "culture",
    title: "Cultural & Educational Rights",
    articles: "Articles 29 – 30",
    icon: "📜",
    motif: "🪶 Lipi Heritage",
    headerGrad: "linear-gradient(135deg, rgba(16, 185, 129, 0.3) 0%, rgba(5, 150, 105, 0.1) 100%)",
    desc: "Preserves the language, script, and heritage of minorities and grants autonomy to establish educational institutions.",
    detail: {
      headline: "Protecting Civilizational Diversity",
      explanation: "India's unity is not uniformity. These rights celebrate and protect our 19,500 mother tongues, diverse scripts, and distinct regional heritages, ensuring indigenous cultures thrive alongside modern technology.",
      caseLaw: "Landmark: T.M.A. Pai Foundation (2002) — Autonomy of minority educational institutions."
    }
  },
  {
    id: "remedies",
    title: "Constitutional Remedies",
    articles: "Article 32",
    icon: "🏛️",
    motif: "🦁 Simha Stambha",
    headerGrad: "linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(168, 85, 247, 0.1) 100%)",
    desc: "Empowers citizens to directly petition the Supreme Court via writs to enforce their fundamental rights instantly.",
    detail: {
      headline: "The Heart and Soul of the Constitution",
      explanation: "Dr. B.R. Ambedkar famously called Article 32 the 'very soul of the Constitution'. A right without a remedy is meaningless; this article gives every Indian the direct legal power to challenge even the highest executive actions.",
      caseLaw: "Landmark: Minerva Mills (1980) — Judicial review is the ultimate protector of citizen sovereignty."
    }
  }
];

const FREEDOM_BRANCHES = {
  speak: {
    title: "FREEDOM TO SPEAK",
    article: "Article 19(1)(a)",
    insight: "The right to voice ideas, write, code, critique, and express artistic vision without censorship. In 2026, this encompasses open source, journalism, and freedom of digital expression."
  },
  think: {
    title: "FREEDOM TO THINK",
    article: "Article 21 & Article 25",
    insight: "Conscience, philosophy, and intellectual autonomy. The freedom to ask difficult questions, develop scientific temper, and pursue unfiltered truth."
  },
  learn: {
    title: "FREEDOM TO LEARN",
    article: "Article 21A",
    insight: "Free and compulsory education as a fundamental right. Democratising access to quantum physics, arts, AI literacy, and vocational skills across every village."
  },
  believe: {
    title: "FREEDOM TO BELIEVE",
    article: "Article 25",
    insight: "Spiritual liberty and freedom of conscience. The sacred right to practice any faith, or no faith, under equal state protection."
  },
  move: {
    title: "FREEDOM TO MOVE",
    article: "Article 19(1)(d)",
    insight: "The right to travel freely throughout the territory of India, reside anywhere, and build economic opportunities without regional barriers."
  },
  participate: {
    title: "FREEDOM TO PARTICIPATE",
    article: "Article 326 (Universal Suffrage)",
    insight: "Every adult citizen holds equal sovereign power to vote, contest, hold public office, and shape national policy."
  }
};

class ConstitutionController {
  constructor() {
    this.rightsGrid = document.getElementById('rights-cards-grid');
    this.modal = document.getElementById('right-modal-overlay');
    this.modalBody = document.getElementById('right-modal-body');
  }

  init() {
    this.renderRightsCards();
    this.initFreedomBranches();
  }

  renderRightsCards() {
    if (!this.rightsGrid) return;
    this.rightsGrid.innerHTML = RIGHTS_DATA.map(r => `
      <div class="right-card" onclick="window.constCtrl.openModal('${r.id}')">
        <div class="right-card-header-art" style="background: ${r.headerGrad};">
          <div class="right-card-icon">${r.icon}</div>
          <span style="font-size: 0.75rem; font-weight: 600; color: var(--saffron-light); font-family: var(--font-heading);">${r.motif}</span>
        </div>
        <div class="right-card-body">
          <div>
            <h3 class="right-card-title">${r.title}</h3>
            <div class="right-card-articles">${r.articles}</div>
            <p class="right-card-desc">${r.desc}</p>
          </div>
          <div class="right-card-action">
            <span>Explore Articles</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>
        </div>
      </div>
    `).join('');
  }

  openModal(id) {
    const right = RIGHTS_DATA.find(r => r.id === id);
    if (!right || !this.modal || !this.modalBody) return;
    if (window.navyaAudio) window.navyaAudio.playClick();

    this.modalBody.innerHTML = `
      <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.25rem;">
        <span style="font-size: 2.2rem; background: rgba(56, 189, 248, 0.12); padding: 0.5rem; border-radius: 12px; border: 1px solid rgba(56, 189, 248, 0.25);">${right.icon}</span>
        <div>
          <h2 style="font-size: 1.45rem; color: #ffffff; margin-bottom: 0.2rem;">${right.title}</h2>
          <span style="color: var(--saffron-light); font-weight: 700; font-size: 0.85rem; font-family: var(--font-heading);">${right.articles} • ${right.motif}</span>
        </div>
      </div>
      <h4 style="font-size: 1.05rem; color: var(--ashoka-cyan); margin-bottom: 0.75rem;">${right.detail.headline}</h4>
      <p style="color: #cbd5e1; font-size: 0.92rem; line-height: 1.6; margin-bottom: 1.25rem;">${right.detail.explanation}</p>
      <div style="padding: 0.85rem 1.1rem; border-radius: 10px; background: rgba(255, 255, 255, 0.05); border-left: 3px solid var(--green); font-size: 0.85rem; color: #a7f3d0;">
        ${right.detail.caseLaw}
      </div>
    `;

    this.modal.classList.add('active');
  }

  closeModal() {
    if (this.modal) this.modal.classList.remove('active');
  }

  initFreedomBranches() {
    const branches = document.querySelectorAll('.freedom-branch-node');
    const panel = document.getElementById('freedom-detail-text');
    const svgCanvas = document.getElementById('freedom-svg-canvas');

    if (!branches.length || !panel) return;

    branches.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const type = btn.getAttribute('data-branch');
        this.selectFreedomBranch(type, btn, panel, svgCanvas);
      });

      btn.addEventListener('mouseenter', () => {
        const type = btn.getAttribute('data-branch');
        this.selectFreedomBranch(type, btn, panel, svgCanvas);
      });
    });
  }

  selectFreedomBranch(type, activeBtn, panel, svgCanvas) {
    const data = FREEDOM_BRANCHES[type];
    if (!data) return;

    document.querySelectorAll('.freedom-branch-node').forEach(b => b.classList.remove('active'));
    activeBtn.classList.add('active');

    panel.innerHTML = `
      <div style="animation: fadeIn 0.3s ease;">
        <span style="color: var(--green-light); font-weight: 700; font-family: var(--font-heading); letter-spacing: 0.08em; font-size: 0.85rem;">${data.title} • ${data.article}</span>
        <p style="color: #e2e8f0; font-size: 0.95rem; margin-top: 0.4rem; max-width: 680px; margin-left: auto; margin-right: auto;">${data.insight}</p>
      </div>
    `;

    // Draw active glowing ray from center node to this branch node
    if (svgCanvas) {
      const container = document.querySelector('.freedom-network-container');
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const btnRect = activeBtn.getBoundingClientRect();

      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const bx = btnRect.left - rect.left + btnRect.width / 2;
      const by = btnRect.top - rect.top + btnRect.height / 2;

      svgCanvas.innerHTML = `
        <line x1="${cx}" y1="${cy}" x2="${bx}" y2="${by}" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="5 5">
          <animate attributeName="stroke-dashoffset" values="20;0" dur="0.8s" repeatCount="indefinite"/>
        </line>
        <circle cx="${bx}" cy="${by}" r="6" fill="#10b981">
          <animate attributeName="r" values="5;9;5" dur="1.2s" repeatCount="indefinite"/>
        </circle>
      `;
    }
  }
}

window.constCtrl = new ConstitutionController();
