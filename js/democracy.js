/* ==========================================================================
   NAVYA DEMOCRACY MODULE
   Interactive Central Loktantra Hub, 5 Radiating Branches & Circular Topic Panels
   ========================================================================== */

const DEMOCRACY_PILLARS = {
  fighters: {
    id: "fighters",
    title: "Freedom Fighters",
    hindi: "क्रांतिकारी व सेनानी",
    icon: "🔥",
    color: "#ff7a29",
    tagline: "The Unyielding Spirit of Total Sacrifice",
    desc: "From the battlefields of 1857 to the revolutionary youth of the 1930s, fearless patriots laid down their lives to break the chains of British colonial subjugation.",
    figures: [
      {
        name: "Bhagat Singh",
        role: "Revolutionary Socialist & Inquilab Pioneer",
        detail: "Gave the clarion call of 'Inquilab Zindabad' (Long Live the Revolution) and embraced the gallows at age 23, proving that ideas are bulletproof."
      },
      {
        name: "Netaji Subhas Chandra Bose",
        role: "Supreme Commander, Azad Hind Fauj (INA)",
        detail: "Formed the Provisional Government of Free India and the Indian National Army, shaking the foundations of the British Empire with 'Jai Hind'."
      },
      {
        name: "Rani Lakshmibai of Jhansi",
        role: "Heroine of the 1857 First War of Independence",
        detail: "Led her troops into battle with unshakeable courage, immortalized with the declaration: 'Main apni Jhansi nahi doongi'."
      },
      {
        name: "Bhagwan Birsa Munda",
        role: "Tribal Freedom Leader & Ulgulan Pioneer",
        detail: "Spearheaded the fierce tribal resistance against British land exploitation in Chhota Nagpur, championing Adivasi self-rule."
      },
      {
        name: "Chandrasekhar Azad",
        role: "Commander-in-Chief, HSRA",
        detail: "Vowed never to be captured alive by the colonial police, upholding his pledge of eternal freedom at Alfred Park, Prayagraj."
      },
      {
        name: "Sarojini Naidu",
        role: "The Nightingale of India & Civil Rights Leader",
        detail: "Led the historic Dharasana Salt Satyagraha and became the first Indian woman President of the Indian National Congress."
      }
    ],
    takeaway: "Our democracy was not gifted by royal decree; it was forged through the blood, intellect, and relentless defiance of brave revolutionaries."
  },
  leaders: {
    id: "leaders",
    title: "Leaders of the Nation",
    hindi: "राष्ट्र निर्माता व दृष्टा",
    icon: "🏛️",
    color: "#f59e0b",
    tagline: "The Architects of the Democratic Republic",
    desc: "Visionary statesmen and constitutional thinkers who synthesized moral philosophy with pragmatic governance to build the world's most resilient democracy.",
    figures: [
      {
        name: "Mahatma Gandhi",
        role: "Father of the Nation & Apostle of Ahimsa",
        detail: "Pioneered Satyagraha (truth-force) and non-violent mass mobilization, inspiring civil rights and democratic struggles across the world."
      },
      {
        name: "Dr. B.R. Ambedkar",
        role: "Father of the Indian Constitution",
        detail: "Chief architect of constitutional democracy, championing social justice, elimination of caste discrimination, and universal human rights."
      },
      {
        name: "Sardar Vallabhbhai Patel",
        role: "Iron Man of India & Unifier of the Republic",
        detail: "Masterminded the integration of 565 princely states into a unified sovereign nation, creating the modern map of India."
      },
      {
        name: "Pt. Jawaharlal Nehru",
        role: "First Prime Minister & Nation Builder",
        detail: "Laid the institutional bedrock of Indian democracy, IITs, IIMs, atomic energy, and non-aligned democratic foreign policy."
      },
      {
        name: "Lal Bahadur Shastri",
        role: "Leader of Simplicity & Jai Jawan, Jai Kisan",
        detail: "Guided India through crises with moral integrity, championing the dual pillars of national defense and agricultural self-reliance."
      },
      {
        name: "Dr. A.P.J. Abdul Kalam",
        role: "People's President & Vision 2020 Pioneer",
        detail: "Pioneered India's missile and space defense programs while inspiring 100 million youth to transform India into a developed nation."
      }
    ],
    takeaway: "Leadership in Indian democracy is grounded in moral accountability, service to the last person, and unwavering constitutional fidelity."
  },
   judiciary:{
    id: "judiciary",
    title: "The Judiciary",
    hindi: "स्वतंत्र न्यायपालिका",
    icon: "⚖️",
    color: "#38bdf8",
    tagline: "Guardian of the Constitution & Citizen Sovereignty",
    desc: "An independent Supreme Court and High Court network that acts as the ultimate bulwark against executive overreach and protects fundamental rights.",
    figures: [
      {
        name: "Basic Structure Doctrine (1973)",
        role: "Kesavananda Bharati v. State of Kerala",
        detail: "Historic 13-judge bench ruling establishing that Parliament cannot alter or destroy the core democratic 'Basic Structure' of the Constitution."
      },
      {
        name: "Public Interest Litigation (PIL) Revolution",
        role: "Justice P.N. Bhagwati & Justice V.R. Krishna Iyer",
        detail: "Democratized judicial access by allowing any citizen or NGO to petition the court on behalf of marginalized and voiceless communities."
      },
      {
        name: "Expansion of Article 21 (Life & Liberty)",
        role: "Maneka Gandhi (1978) & Puttaswamy (2017)",
        detail: "Expanded the Right to Life to include human dignity, clean air and water, legal aid, speedy trial, and the fundamental Right to Privacy."
      },
      {
        name: "Constitutional Remedy via Article 32",
        role: "Direct Writ Jurisdiction",
        detail: "Empowers the Supreme Court to issue writs of Habeas Corpus, Mandamus, Prohibition, Quo Warranto, and Certiorari directly for citizens."
      }
    ],
    takeaway: "An independent judiciary ensures that no majority can override fundamental human rights, keeping our democracy tethered to the rule of law."
  },
   protests:{
    id: "protests",
    title: "Protests & Dissent",
    hindi: "जन आंदोलन व सत्याग्रह",
    icon: "✊",
    color: "#ef4444",
    tagline: "The Pulse of Citizen Vigilance",
    desc: "Peaceful protest is the lifeblood of a living democracy. From colonial civil disobedience to environmental movements, citizens continuously hold power accountable.",
    figures: [
      {
        name: "Salt Satyagraha / Dandi March (1930)",
        role: "Breaking the Colonial Salt Tax Monopoly",
        detail: "Mahatma Gandhi's 240-mile march to Dandi transformed a pinch of natural salt into the ultimate symbol of civil disobedience and economic sovereignty."
      },
      {
        name: "Chipko Movement (1973)",
        role: "Grassroots Ecological Resistance",
        detail: "Gaura Devi and Himalayan village women hugged forest trees to stop commercial deforestation, pioneering modern community eco-feminism."
      },
      {
        name: "JP Movement / Total Revolution (1974–77)",
        role: "Loknayak Jayaprakash Narayan",
        detail: "United students, workers, and citizens against authoritarianism, culminating in the restoration of democratic freedoms post-Emergency in 1977."
      },
      {
        name: "Right to Information (RTI) Movement",
        role: "MKSS & Aruna Roy (1990s–2005)",
        detail: "Grassroots struggle by rural workers demanding access to public spending records, leading to the landmark RTI Act 2005 for government transparency."
      }
    ],
    takeaway: "In a democracy, voting occurs once in five years, but civic vigilance, questioning, and peaceful protest keep democracy accountable every single day."
  },
   movements:{
    id: "movements",
    title: "Famous Movements",
    hindi: "युगांतरकारी जन अभियान",
    icon: "🌊",
    color: "#10b981",
    tagline: "Collective Waves That Transformed Society",
    desc: "Mass social, economic, and cultural movements that reshaped India's institutions, dismantled discriminatory practices, and created egalitarian public systems.",
    figures: [
      {
        name: "Swadeshi Movement (1905)",
        role: "Boycott of Foreign Goods & Indigenous Industry",
        detail: "Sparked by the Partition of Bengal, it created indigenous textile mills, national education institutions, and Swadeshi banks."
      },
      {
        name: "Quit India Movement (1942)",
        role: "The Final Ultimatum: 'Do or Die'",
        detail: "The largest mass uprising in modern history, where millions of ordinary citizens brought British administration to a complete standstill."
      },
      {
        name: "Bhoodan & Gramdan Movement (1951)",
        role: "Acharya Vinoba Bhave",
        detail: "Voluntary land-gift movement walking 70,000 km across India to persuade landlords to donate over 4 million acres to landless farmers."
      },
      {
        name: "Amul Cooperative Movement (1946–70)",
        role: "Tribhuvandas Patel & Verghese Kurien",
        detail: "Dairy farmers united against middlemen exploitation to build the world's most empowered grassroots agricultural cooperative."
      },
      {
        name: "Dalit & Social Renaissance Movements",
        role: "Jyotirao Phule, Savitribai Phule, Periyar, Ambedkar",
        detail: "Dismantled caste hierarchies, pioneered universal girls' education, and enshrined social equality as the core constitutional ideal."
      }
    ],
    takeaway: "India's greatest progress has always arrived through collective people's movements turning collective dreams into national realities."
  }
};

class DemocracyController {
  constructor() {
    this.container = document.getElementById('democracy-network-container');
    this.modal = document.getElementById('democracy-circular-modal-overlay');
    this.modalBody = document.getElementById('democracy-circular-modal-body');
    this.svgCanvas = document.getElementById('democracy-svg-canvas');
  }

  init() {
    this.initBranches();
  }

  initBranches() {
    const nodes = document.querySelectorAll('.democracy-pillar-node');
    const panel = document.getElementById('democracy-preview-text');

    nodes.forEach(node => {
      node.addEventListener('click', () => {
        const pillarId = node.getAttribute('data-pillar');
        this.openPillarModal(pillarId);
      });

      node.addEventListener('mouseenter', () => {
        const pillarId = node.getAttribute('data-pillar');
        this.highlightBranch(pillarId, node, panel);
      });
    });
  }

  highlightBranch(pillarId, activeNode, panel) {
    const data = DEMOCRACY_PILLARS[pillarId];
    if (!data || !panel) return;

    document.querySelectorAll('.democracy-pillar-node').forEach(n => n.classList.remove('active'));
    activeNode.classList.add('active');

    panel.innerHTML = `
      <div style="animation: fadeIn 0.3s ease;">
        <span style="color: ${data.color}; font-weight: 700; font-family: var(--font-heading); font-size: 0.88rem; letter-spacing: 0.08em;">
          ${data.icon} ${data.title.toUpperCase()} • ${data.hindi}
        </span>
        <p style="color: var(--white-muted); font-size: 0.95rem; margin-top: 0.4rem; max-width: 680px; margin-left: auto; margin-right: auto;">
          ${data.tagline} — ${data.desc}
        </p>
      </div>
    `;

    // Draw active ray from central Loktantra node to pillar
    if (this.svgCanvas && this.container) {
      const rect = this.container.getBoundingClientRect();
      const nodeRect = activeNode.getBoundingClientRect();

      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const nx = nodeRect.left - rect.left + nodeRect.width / 2;
      const ny = nodeRect.top - rect.top + nodeRect.height / 2;

      this.svgCanvas.innerHTML = `
        <line x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}" stroke="${data.color}" stroke-width="2.5" stroke-dasharray="6 4">
          <animate attributeName="stroke-dashoffset" values="20;0" dur="0.8s" repeatCount="indefinite"/>
        </line>
        <circle cx="${nx}" cy="${ny}" r="8" fill="${data.color}" opacity="0.6">
          <animate attributeName="r" values="6;12;6" dur="1.2s" repeatCount="indefinite"/>
        </circle>
      `;
    }
  }

  openPillarModal(pillarId) {
    const data = DEMOCRACY_PILLARS[pillarId];
    if (!data || !this.modal || !this.modalBody) return;

    if (window.navyaAudio) window.navyaAudio.playClick();

    this.modalBody.innerHTML = `
      <div class="circular-modal-header">
        <div class="circular-emblem-badge" style="border-color: ${data.color}; box-shadow: 0 0 25px ${data.color}50;">
          <span style="font-size: 2.5rem;">${data.icon}</span>
        </div>
        <h2 style="font-size: 1.8rem; margin-top: 0.75rem; margin-bottom: 0.2rem; color: #ffffff;">${data.title}</h2>
        <div style="color: var(--saffron-light); font-weight: 700; font-family: var(--font-heading); font-size: 0.95rem; margin-bottom: 0.5rem;">
          ${data.hindi} • ${data.tagline}
        </div>
        <p style="color: #cbd5e1; font-size: 0.92rem; line-height: 1.55; max-width: 580px; margin: 0 auto 1.5rem auto;">
          ${data.desc}
        </p>
      </div>

      <div class="circular-modal-figures-grid">
        ${data.figures.map(fig => `
          <div class="democracy-figure-card">
            <div class="figure-card-name" style="color: ${data.color};">${fig.name}</div>
            <div class="figure-card-role">${fig.role}</div>
            <p class="figure-card-detail">${fig.detail}</p>
          </div>
        `).join('')}
      </div>

      <div class="circular-modal-takeaway" style="border-left: 3px solid ${data.color}; background: ${data.color}15;">
        <strong>💡 Democratic Pillar:</strong> ${data.takeaway}
      </div>
    `;

    this.modal.classList.add('active');
  }

  closeModal() {
    if (this.modal) this.modal.classList.remove('active');
  }
}

window.democracyCtrl = new DemocracyController();
