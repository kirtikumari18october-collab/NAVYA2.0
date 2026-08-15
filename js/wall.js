/* ==========================================================================
   NAVYA COMMUNITY VISION WALL ENGINE
   "What Will You Build For India's Next Chapter?"
   ========================================================================== */

const SEED_PLEDGES = [
  {
    id: "p1",
    author: "Ananya Sharma",
    location: "Bengaluru, Karnataka",
    category: "DeepTech & Space",
    text: "Building open-source quantum cryptographic protocols for Indian public satellite communications before 2030.",
    date: "15 August 2026",
    upvotes: 42
  },
  {
    id: "p2",
    author: "Rohan Deshmukh",
    location: "Pune, Maharashtra",
    category: "Green Energy",
    text: "Designing ultra-low-cost solid-state sodium-ion battery cells for rural solar microgrids across Vidarbha.",
    date: "15 August 2026",
    upvotes: 38
  },
  {
    id: "p3",
    author: "Dr. Meera Nambiar",
    location: "Kochi, Kerala",
    category: "Education & Arts",
    text: "Translating cutting-edge AI and genomics textbooks into all 22 official Indian languages using neural voice engines.",
    date: "15 August 2026",
    upvotes: 56
  },
  {
    id: "p4",
    author: "Aarav Patel",
    location: "Ahmedabad, Gujarat",
    category: "DeepTech & Space",
    text: "Developing indigenous robotic soil rovers for Chandrayaan lunar mining and in-situ resource utilization.",
    date: "14 August 2026",
    upvotes: 29
  },
  {
    id: "p5",
    author: "Simran Kaur",
    location: "Amritsar, Punjab",
    category: "Governance & Social",
    text: "Establishing zero-waste organic agro-processing clusters run entirely by women-led village cooperatives.",
    date: "14 August 2026",
    upvotes: 47
  },
  {
    id: "p6",
    author: "Tanmay Bhattacharya",
    location: "Kolkata, West Bengal",
    category: "Education & Arts",
    text: "Preserving 5,000 endangered folk songs and temple acoustic architectures in 3D holographic digital archives.",
    date: "13 August 2026",
    upvotes: 31
  }
];

class WallController {
  constructor() {
    this.storageKey = 'navya_community_pledges';
    this.upvoteKey = 'navya_user_upvotes';
    this.container = document.getElementById('wall-cards-container');
    this.modal = document.getElementById('pledge-modal-overlay');
    this.activeFilter = 'All';
    this.pledges = [];
    this.userUpvotes = new Set();
  }

  init() {
    this.loadPledges();
    this.renderWall();
    this.initForm();
  }

  loadPledges() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        this.pledges = JSON.parse(stored);
      } else {
        this.pledges = [...SEED_PLEDGES];
        localStorage.setItem(this.storageKey, JSON.stringify(this.pledges));
      }

      const upvotes = localStorage.getItem(this.upvoteKey);
      if (upvotes) {
        this.userUpvotes = new Set(JSON.parse(upvotes));
      }
    } catch (e) {
      this.pledges = [...SEED_PLEDGES];
    }
  }

  savePledges() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.pledges));
      localStorage.setItem(this.upvoteKey, JSON.stringify([...this.userUpvotes]));
    } catch (e) {}
  }

  renderWall() {
    if (!this.container) return;

    const filtered = this.activeFilter === 'All' 
      ? this.pledges 
      : this.pledges.filter(p => p.category === this.activeFilter);

    if (filtered.length === 0) {
      this.container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--white-muted);">
          <p>No visions found in this category yet. Be the first to build here!</p>
        </div>
      `;
      return;
    }

    this.container.innerHTML = filtered.map(p => {
      const isUpvoted = this.userUpvotes.has(p.id);
      return `
        <div class="wall-pledge-card" id="card-${p.id}">
          <div>
            <div class="pledge-header">
              <div>
                <div class="pledge-author">${this.escapeHtml(p.author)}</div>
                <div class="pledge-location">${this.escapeHtml(p.location)}</div>
              </div>
              <span class="pledge-tag">${p.category}</span>
            </div>
            <p class="pledge-text">“${this.escapeHtml(p.text)}”</p>
          </div>
          <div class="pledge-footer">
            <span class="pledge-date">${p.date}</span>
            <button class="pledge-upvote-btn ${isUpvoted ? 'upvoted' : ''}" onclick="window.wallCtrl.toggleUpvote('${p.id}')">
              <span>▲</span>
              <span>${p.upvotes}</span>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  filterCategory(category, btnElement) {
    this.activeFilter = category;
    if (window.navyaAudio) window.navyaAudio.playClick();

    document.querySelectorAll('.wall-filter-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');

    this.renderWall();
  }

  toggleUpvote(id) {
    const pledge = this.pledges.find(p => p.id === id);
    if (!pledge) return;
    if (window.navyaAudio) window.navyaAudio.playClick();

    if (this.userUpvotes.has(id)) {
      this.userUpvotes.delete(id);
      pledge.upvotes = Math.max(0, pledge.upvotes - 1);
    } else {
      this.userUpvotes.add(id);
      pledge.upvotes += 1;
    }

    this.savePledges();
    this.renderWall();
  }

  openModal() {
    if (this.modal) {
      this.modal.classList.add('active');
      if (window.navyaAudio) window.navyaAudio.playClick();
    }
  }

  closeModal() {
    if (this.modal) this.modal.classList.remove('active');
  }

  initForm() {
    const form = document.getElementById('pledge-submission-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const author = document.getElementById('pledge-input-name').value.trim();
      const location = document.getElementById('pledge-input-location').value.trim();
      const category = document.getElementById('pledge-input-category').value;
      const text = document.getElementById('pledge-input-text').value.trim();

      if (!author || !location || !text) {
        alert('Please fill out all fields to submit your vision.');
        return;
      }

      const newPledge = {
        id: 'p_' + Date.now(),
        author,
        location,
        category,
        text,
        date: '15 August 2026',
        upvotes: 1
      };

      this.userUpvotes.add(newPledge.id);
      this.pledges.unshift(newPledge);
      this.savePledges();

      form.reset();
      this.closeModal();
      this.renderWall();

      if (window.navyaAudio) window.navyaAudio.playCorrect();
    });
  }

  escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
}

window.wallCtrl = new WallController();
