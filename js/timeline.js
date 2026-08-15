/* ==========================================================================
   NAVYA INTERACTIVE TIMELINE ENGINE
   Staggered Cards, Interactive Mini-Panel Modal & Complete Chronologies
   ========================================================================== */

const TIMELINE_DATA = [
  {
    id: "1947",
    year: "1947",
    era: "Freedom",
    motif: "🦚",
    motifName: "Mayura (Sovereignty)",
    image: "assets/images/timeline_1947.jpg",
    title: "Birth of Sovereign India",
    desc: "At the stroke of midnight, the Tricolour unfurled at the Red Fort, ending centuries of colonial subjugation.",
    staggerClass: "pos-left",
    spotlight: {
      tag: "1947 • SWATANTRATA",
      headline: "The Dawn of Democratic Sovereignty",
      desc: "Freedom was not merely an end of colonial rule; it was the birth of an audacious democratic experiment granting universal adult franchise from day one.",
      quote: "“At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom.” — Jawaharlal Nehru",
      color: "#ff7a29"
    },
    fullChronology: {
      headline: "Everything That Happened in 1947",
      subheadline: "The Historic Year of Freedom & Integration",
      quote: "“A moment comes, which comes but rarely in history, when we step out from the old to the new, when an age ends, and when the soul of a nation, long suppressed, finds utterance.” — Jawaharlal Nehru (14 August 1947)",
      events: [
        {
          date: "22 July 1947",
          title: "Adoption of the National Tricolour",
          desc: "The Constituent Assembly adopted Pingali Venkayya's tricolour flag design with Saffron, White, Green, and the 24-spoke navy blue Ashoka Chakra in the center."
        },
        {
          date: "14–15 August 1947 (Midnight)",
          title: "The Midnight Session & Tryst with Destiny",
          desc: "At 11:55 PM, the Constituent Assembly gathered in New Delhi. Pt. Jawaharlal Nehru delivered his legendary 'Tryst with Destiny' speech, declaring India's independence."
        },
        {
          date: "15 August 1947",
          title: "Swearing-in of First Independent Cabinet",
          desc: "Lord Mountbatten was sworn in as Governor-General and Pt. Jawaharlal Nehru as Prime Minister, with Sardar Vallabhbhai Patel as Deputy PM and Dr. B.R. Ambedkar as Law Minister."
        },
        {
          date: "16 August 1947",
          title: "First Unfurling of Tricolour at Red Fort",
          desc: "Prime Minister Nehru raised the National Flag on the ramparts of the historic Red Fort in Old Delhi before hundreds of thousands of rejoicing citizens."
        },
        {
          date: "August–December 1947",
          title: "Integration of 565 Princely States",
          desc: "Under the iron will of Sardar Vallabhbhai Patel and V.P. Menon, over 560 princely states acceded to the Indian Union through Instruments of Accession."
        },
        {
          date: "29 August 1947",
          title: "Drafting Committee Appointed under Dr. Ambedkar",
          desc: "The Constituent Assembly appointed a seven-member Drafting Committee chaired by Dr. B.R. Ambedkar to write the Constitution of India."
        }
      ],
      takeaway: "1947 handed 350 million impoverished people the most precious gift: sovereign self-determination. It established that democracy in India was not a luxury for the rich, but an unconditional birthright."
    }
  },
  {
    id: "1950",
    year: "1950",
    era: "Framework",
    motif: "📜",
    motifName: "Samvidhan (Moral Compass)",
    image: "assets/images/timeline_1950.jpg",
    title: "The Republic & Constitution",
    desc: "Enactment of the world's longest written constitution, transforming subjects into sovereign citizens.",
    staggerClass: "pos-right",
    spotlight: {
      tag: "1950 • SAMVIDHAN",
      headline: "The Moral & Legal Compass of the Republic",
      desc: "The Constitution transformed subjects into sovereign citizens, uniting unprecedented civilizational diversity under constitutional morality.",
      quote: "“Constitutional morality is not a natural sentiment. It has to be cultivated.” — Dr. B.R. Ambedkar",
      color: "#38bdf8"
    },
    fullChronology: {
      headline: "Everything That Happened in 1950",
      subheadline: "The Birth of the Sovereign Democratic Republic",
      quote: "“However good a Constitution may be, if those who are implementing it are not good, it will prove to be bad.” — Dr. B.R. Ambedkar",
      events: [
        {
          date: "24 January 1950",
          title: "Final Signing of the Constitution",
          desc: "The 284 members of the Constituent Assembly gathered in the Constitution Hall to sign the hand-calligraphed English and Hindi master copies, illustrated by Nandalal Bose."
        },
        {
          date: "24 January 1950",
          title: "Adoption of 'Jana Gana Mana' & 'Vande Mataram'",
          desc: "Rabindranath Tagore's composition was officially adopted as the National Anthem, with Bankim Chandra Chatterjee's Vande Mataram honored as the National Song."
        },
        {
          date: "24 January 1950",
          title: "Dr. Rajendra Prasad Elected 1st President",
          desc: "Dr. Rajendra Prasad was unanimously elected by the Constituent Assembly as the first President of the Republic of India."
        },
        {
          date: "26 January 1950 (10:18 AM)",
          title: "Constitution Comes into Legal Effect",
          desc: "The Constitution came into force at 10:18 AM, accompanied by a 31-gun salute. India officially transitioned from a British Dominion to a Sovereign Democratic Republic."
        },
        {
          date: "26 January 1950",
          title: "Adoption of National Emblem & Motto",
          desc: "The Lion Capital of Ashoka from Sarnath, inscribed with the Mundaka Upanishad motto 'Satyameva Jayate' (Truth Alone Triumphs), became the National Emblem."
        },
        {
          date: "28 January 1950",
          title: "Inauguration of the Supreme Court of India",
          desc: "The Supreme Court of India was inaugurated in the Chamber of Princes, with Chief Justice H.J. Kania presiding over its maiden sitting as guardian of Fundamental Rights."
        }
      ],
      takeaway: "The Constitution was an act of radical faith in ordinary people. It abolished untouchability, gave equal voting rights to every woman and man instantly, and provided a permanent framework for peaceful evolution."
    }
  },
  {
    id: "1960s",
    year: "1960s–70s",
    era: "Self-Reliance",
    motif: "🌾",
    motifName: "Annapurna (Food & Space)",
    visualGradient: "linear-gradient(135deg, #064e3b 0%, #0f766e 50%, #ca8a04 100%)",
    visualSvg: `<svg viewBox="0 0 100 60" class="timeline-tile-svg"><path d="M50 8 L54 30 L46 30 Z" fill="#ffffff"/><path d="M46 30 L40 45 L50 42 L60 45 L54 30 Z" fill="#ff7a29"/><circle cx="50" cy="50" r="6" fill="#f59e0b"/><path d="M15 50 Q30 30 45 50" stroke="#34d399" stroke-width="2" fill="none"/><path d="M55 50 Q70 30 85 50" stroke="#34d399" stroke-width="2" fill="none"/></svg>`,
    title: "Green Revolution & ISRO",
    desc: "Overcoming food insecurity while Sarabhai and Bhabha built the foundation of India's space program.",
    staggerClass: "pos-center-left",
    spotlight: {
      tag: "1969 • ATMANIRBHAR",
      headline: "Scientific Temper & Grassroots Self-Sufficiency",
      desc: "From transporting sounding rocket parts on bicycles to pioneering high-yield harvests, India established that indigenous science must solve human needs.",
      quote: "“We must be second to none in the application of advanced technologies to the real problems of man.” — Vikram Sarabhai",
      color: "#10b981"
    },
    fullChronology: {
      headline: "Everything That Happened in the 1960s & 1970s",
      subheadline: "The Double Miracle of Food Security & Space Technology",
      quote: "“If we are to play a meaningful role nationally, and in the community of nations, we must be second to none in the application of advanced technologies.” — Dr. Vikram Sarabhai",
      events: [
        {
          date: "1962",
          title: "Founding of INCOSPAR",
          desc: "Dr. Vikram Sarabhai and Dr. Homi Bhabha established the Indian National Committee for Space Research (INCOSPAR), the direct precursor to ISRO."
        },
        {
          date: "21 November 1963",
          title: "First Rocket Launched from Thumba Beach",
          desc: "A two-stage Nike-Apache rocket was launched from St. Mary Magdalene church in Thumba, Kerala. Scientists famously transported rocket nose cones and parts on bicycles."
        },
        {
          date: "1965–1968",
          title: "The Green Revolution",
          desc: "Dr. M.S. Swaminathan, C. Subramaniam, and Norman Borlaug introduced semi-dwarf high-yield wheat varieties (Kalyan Sona, Sonalika), turning a famine-threatened nation into a self-sufficient grain exporter."
        },
        {
          date: "15 August 1969",
          title: "Official Formation of ISRO",
          desc: "The Indian Space Research Organisation (ISRO) was formally founded on Independence Day to develop indigenous launch vehicles and communication satellites."
        },
        {
          date: "1970",
          title: "Operation Flood (White Revolution)",
          desc: "Dr. Verghese Kurien launched Operation Flood, creating the world's largest agricultural dairy development program and establishing the cooperative powerhouse Amul."
        },
        {
          date: "19 April 1975",
          title: "Launch of 'Aryabhata' Satellite",
          desc: "India's first indigenous satellite, Aryabhata, was launched into orbit, proving India's capability in telecommunications, celestial X-rays, and solar physics."
        }
      ],
      takeaway: "These decades proved that Indian science was not meant for ivory towers, but to secure bread for the hungry, weather forecasts for fishermen, and satellite education for rural schools."
    }
  },
  {
    id: "1991",
    year: "1991",
    era: "Reform",
    motif: "🪷",
    motifName: "Padma (Economic Awakening)",
    visualGradient: "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #d97706 100%)",
    visualSvg: `<svg viewBox="0 0 100 60" class="timeline-tile-svg"><rect x="25" y="15" width="50" height="30" rx="4" fill="none" stroke="#38bdf8" stroke-width="1.5"/><line x1="35" y1="20" x2="65" y2="20" stroke="#38bdf8" stroke-width="1.5"/><line x1="35" y1="28" x2="55" y2="28" stroke="#38bdf8" stroke-width="1.5"/><circle cx="50" cy="30" r="14" fill="none" stroke="#ff7a29" stroke-width="1" stroke-dasharray="3 3"/></svg>`,
    title: "Economic Reforms & IT Dawn",
    desc: "Abolition of License Raj; Indian software architects rose to lead the global computing economy.",
    staggerClass: "pos-center-right",
    spotlight: {
      tag: "1991 • UDAAN",
      headline: "Unleashing Indian Enterprise & Innovation",
      desc: "1991 ushered in market democratization, fueling an aspirational middle class and establishing Indian software prowess across the globe.",
      quote: "“No power on earth can stop an idea whose time has come.” — Manmohan Singh",
      color: "#f59e0b"
    },
    fullChronology: {
      headline: "Everything That Happened in 1991",
      subheadline: "The Paradigm Shift: From License Raj to Global IT Powerhouse",
      quote: "“Victor Hugo once said that no power on earth can stop an idea whose time has come. I suggest to this august House that the emergence of India as a major economic power in the world happens to be one such idea.” — Dr. Manmohan Singh, Budget Speech (24 July 1991)",
      events: [
        {
          date: "June 1991",
          title: "Balance of Payments Crisis & Gold Pledge",
          desc: "Faced with foreign exchange reserves down to barely two weeks of imports ($1.2 billion), India pledged gold reserves to avert default and triggered radical policy restructuring."
        },
        {
          date: "24 July 1991",
          title: "New Industrial Policy (Abolition of License Raj)",
          desc: "Prime Minister P.V. Narasimha Rao and Finance Minister Dr. Manmohan Singh tabled the historic New Industrial Policy, dismantling industrial licensing in all but 18 sectors and opening FDI."
        },
        {
          date: "July 1991",
          title: "Two-Step Devaluation of the Rupee",
          desc: "The Reserve Bank of India devalued the Rupee by 19% in two steps, shifting India toward a market-determined exchange rate and dramatically boosting exports."
        },
        {
          date: "1991",
          title: "Establishment of Software Technology Parks of India (STPI)",
          desc: "Creation of earth stations and high-speed data links in Bengaluru, Pune, and Noida, fueling the rapid rise of Infosys, TCS, Wipro, and HCL into global technology services giants."
        },
        {
          date: "1992",
          title: "73rd & 74th Constitutional Amendments",
          desc: "Historic constitutional decentralization granting constitutional recognition and guaranteed women's reservation (33%) to Panchayats and Urban Local Bodies."
        }
      ],
      takeaway: "1991 unshackled the latent entrepreneurial genius of India. It transformed the nation from an aid recipient into an engine of global software engineering, services, and digital talent."
    }
  },
  {
    id: "2000s",
    year: "2000s–10s",
    era: "Digital Leap",
    motif: "✨",
    motifName: "Yantra (Digital India)",
    visualGradient: "linear-gradient(135deg, #082f49 0%, #0369a1 50%, #0284c7 100%)",
    visualSvg: `<svg viewBox="0 0 100 60" class="timeline-tile-svg"><circle cx="50" cy="30" r="18" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 2"/><path d="M42 30 L48 36 L58 24" stroke="#10b981" stroke-width="2.5" fill="none"/><circle cx="20" cy="20" r="3" fill="#ff7a29"/><circle cx="80" cy="40" r="3" fill="#ff7a29"/></svg>`,
    title: "India Stack & Mangalyaan",
    desc: "Pioneering UPI real-time payments and reaching Mars orbit on maiden attempt with frugal engineering.",
    staggerClass: "pos-left",
    spotlight: {
      tag: "2016 • DIGITAL INDIA",
      headline: "Democratising Technology for 1.4 Billion People",
      desc: "By treating identity and micropayments as public goods, India achieved universal financial inclusion at global record speed.",
      quote: "“Technology is a great leveler; it bridges distances and empowers the last person in line.”",
      color: "#2563eb"
    },
    fullChronology: {
      headline: "Everything That Happened in the 2000s & 2010s",
      subheadline: "The Era of Planetary Science, Aadhaar & The UPI Revolution",
      quote: "“Our scientists reached Mars at a cost less than what Hollywood spent making the movie Gravity.”",
      events: [
        {
          date: "22 October 2008",
          title: "Chandrayaan-1: Discovery of Water on the Moon",
          desc: "India's first lunar orbiter mission successfully discovered water ice molecules (\(H_2O\)) on the Moon's surface using the Moon Impact Probe."
        },
        {
          date: "2009–2010",
          title: "Launch of Aadhaar Biometric Platform",
          desc: "UIDAI launched Aadhaar, creating a 12-digit verifiable digital biometric identity that enrolled over 1.3 billion people as the foundational identity layer of India Stack."
        },
        {
          date: "24 September 2014",
          title: "Mars Orbiter Mission (Mangalyaan) Success",
          desc: "ISRO's Mangalyaan entered Martian orbit on its maiden attempt at a frugal cost of $74 million, making India the first Asian nation to reach Mars."
        },
        {
          date: "2014",
          title: "Pradhan Mantri Jan Dhan Yojana",
          desc: "The world's largest financial inclusion drive opened over 500 million zero-balance bank accounts, connecting unbanked rural families directly to direct benefit transfers."
        },
        {
          date: "11 April 2016",
          title: "Launch of Unified Payments Interface (UPI)",
          desc: "The National Payments Corporation of India (NPCI) launched UPI, revolutionizing mobile payments and creating the world's most successful real-time payments network."
        },
        {
          date: "15 February 2017",
          title: "ISRO Launches 104 Satellites in a Single Rocket",
          desc: "PSLV-C37 created a historic world record by placing 104 satellites from 6 countries into polar orbit in a single launch."
        }
      ],
      takeaway: "India built Digital Public Infrastructure not as walled corporate monopolies, but as open protocols for public welfare — proving high tech can serve the poorest citizen flawlessly."
    }
  },
  {
    id: "2026",
    year: "2026",
    era: "Modern India",
    motif: "⚡",
    motifName: "Chakra (Technological Sovereign)",
    visualGradient: "linear-gradient(135deg, #431407 0%, #7c2d12 50%, #ea580c 100%)",
    visualSvg: `<svg viewBox="0 0 100 60" class="timeline-tile-svg"><circle cx="50" cy="30" r="16" fill="none" stroke="#ff7a29" stroke-width="2"/><g stroke="#ffffff" stroke-width="1"><line x1="50" y1="14" x2="50" y2="46"/><line x1="34" y1="30" x2="66" y2="30"/><line x1="39" y1="19" x2="61" y2="41"/><line x1="39" y1="41" x2="61" y2="19"/></g><circle cx="50" cy="30" r="4" fill="#38bdf8"/></svg>`,
    title: "AI, Fabs & Gaganyaan",
    desc: "Indigenous semiconductor fabs, national AI computing grid, and crewed orbital human spaceflight.",
    staggerClass: "pos-right",
    spotlight: {
      tag: "2026 • SAMARTHYA",
      headline: "Technological Sovereignty & 80th Independence Day",
      desc: "2026 represents the synthesis of ancient civilizational heritage with quantum computing, indigenous silicon, and clean solar dominance.",
      quote: "“1947 gave us freedom. 2026 asks us what we do with it.” — NAVYA Manifesto",
      color: "#ff7a29"
    },
    fullChronology: {
      headline: "Everything Happening in 2026",
      subheadline: "80th Independence Day: DeepTech, Green Energy & Space Autonomy",
      quote: "“1947 gave us freedom. 2026 asks us what we do with it.”",
      events: [
        {
          date: "15 August 2026",
          title: "80th Independence Day Celebrations",
          desc: "India marks 79 completed years of sovereignty, standing as the world's 5th largest economy with unmatched digital public infrastructure."
        },
        {
          date: "2026",
          title: "Gaganyaan Crewed Orbital Flight",
          desc: "ISRO launches Indian astronauts (Gaganauts) into a 400 km Earth orbit aboard the indigenous human-rated LVM3 rocket, establishing sovereign human spaceflight."
        },
        {
          date: "2026",
          title: "Commercial Semiconductor Fabs in Dholera & Sanand",
          desc: "India's first commercial silicon wafer fabrication facilities go live, manufacturing indigenous chips for automotive, defense, and mobile telecom."
        },
        {
          date: "2026",
          title: "IndiaAI Sovereign Compute Grid & Bhashini",
          desc: "Deployment of 10,000+ sovereign GPU clusters and indigenous multilingual LLMs translating across all 22 scheduled Indian languages in real time."
        },
        {
          date: "2026",
          title: "Renewable Energy Superpower & Green Hydrogen",
          desc: "Installed non-fossil capacity surpasses 220 GW, with ultra-mega solar parks and green hydrogen production positioning India as a clean energy exporter."
        },
        {
          date: "2026",
          title: "Global DPI Adoption in 15+ Partner Nations",
          desc: "UPI, ONDC, and India Stack protocols are adopted across Southeast Asia, the Middle East, Africa, and Europe as the open alternative to closed private rails."
        }
      ],
      takeaway: "2026 is the bridge between historical freedom and centenary triumph. We are no longer merely adapting foreign innovations; we are setting the global standard for ethical, inclusive, sovereign technology."
    }
  },
  {
    id: "2047",
    year: "2047",
    era: "Centenary",
    motif: "🌌",
    motifName: "Sankalp (Viksit Bharat)",
    visualGradient: "linear-gradient(135deg, #022c22 0%, #065f46 50%, #059669 100%)",
    visualSvg: `<svg viewBox="0 0 100 60" class="timeline-tile-svg"><ellipse cx="50" cy="45" rx="35" ry="12" fill="none" stroke="#34d399" stroke-width="1.5"/><circle cx="50" cy="24" r="10" fill="#fde047"/><path d="M20 45 Q50 15 80 45" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="3 3" fill="none"/></svg>`,
    title: "Centenary: Viksit Bharat",
    desc: "100 years of independence: A fully developed, zero-carbon, deep-space civilization leading global peace.",
    staggerClass: "pos-center",
    spotlight: {
      tag: "2047 • SANKALP",
      headline: "The Centenary Vision — What We Build Today",
      desc: "2047 is not a distant dream; it is the compound interest of the code we write, the policies we champion, and the innovations we launch today.",
      quote: "“2047 asks us what we build. Your ideas. Your freedom. Your India.”",
      color: "#10b981"
    },
    fullChronology: {
      headline: "The Centenary Vision @ 2047",
      subheadline: "100 Years of Free India: Viksit Bharat",
      quote: "“2047 asks us what we build. Your freedom. Your ideas. Your India.”",
      events: [
        {
          date: "15 August 2047",
          title: "Centenary of Indian Independence",
          desc: "100 years of the Sovereign Republic. A $30+ trillion high-income developed economy with universal prosperity and zero extreme poverty."
        },
        {
          date: "2047",
          title: "Bharatiya Antariksh Station & Lunar Base",
          desc: "A permanently crewed Indian space station in Low Earth Orbit and operational lunar scientific research outposts mining helium-3 and water ice."
        },
        {
          date: "2047",
          title: "100% Zero-Carbon Circular Economy",
          desc: "Complete phase-out of fossil fuels powered by domestic thorium nuclear reactors, green hydrogen grids, and national solar energy highways."
        },
        {
          date: "2047",
          title: "Universal Quantum & Personalized Healthcare",
          desc: "Every citizen backed by genomic health intelligence, AI doctors, and zero out-of-pocket expenses for life-saving medicine."
        },
        {
          date: "2047",
          title: "Global Civilizational Peace & Knowledge Leadership",
          desc: "India leading global climate governance, ethical AI regulation, and universal digital peace anchored in 'Vasudhaiva Kutumbakam' (The World is One Family)."
        }
      ],
      takeaway: "The centenary will not be built by spectators. It belongs to the coders, farmers, teachers, scientists, and dreamers who choose to build their pledge today."
    }
  }
];

class TimelineController {
  constructor() {
    this.container = document.getElementById('timeline-grid-container');
    this.spotlightContainer = document.getElementById('timeline-spotlight-content');
    this.svgContainer = document.getElementById('timeline-svg-canvas');
    this.modal = document.getElementById('timeline-modal-overlay');
    this.modalBody = document.getElementById('timeline-modal-body');
    this.selectedIndex = 0;
  }

  init() {
    if (!this.container) return;
    this.renderCards();
    this.renderSpotlight(0);
    setTimeout(() => this.drawDottedConnectors(), 100);

    window.addEventListener('resize', () => {
      this.drawDottedConnectors();
    });
  }

  renderCards() {
    this.container.innerHTML = TIMELINE_DATA.map((item, index) => {
      const mediaHtml = item.image 
        ? `<div class="timeline-card-image" style="background-image: url('${item.image}');"></div>`
        : `<div class="timeline-card-image" style="background: ${item.visualGradient}; display: flex; align-items: center; justify-content: center;">${item.visualSvg}</div>`;

      return `
        <div class="timeline-card timeline-compact-tile ${item.staggerClass} ${index === 0 ? 'selected' : ''}" 
             data-index="${index}" 
             onclick="window.timelineCtrl.openDetailModal(${index})">
          
          ${mediaHtml}

          <div class="timeline-card-body">
            <div class="timeline-card-header">
              <div class="timeline-year-tag">
                <span class="timeline-motif-icon">${item.motif}</span>
                <span>${item.year}</span>
              </div>
              <span class="timeline-era-badge">${item.era}</span>
            </div>
            <h4 class="timeline-card-title">${item.title}</h4>
            <p class="timeline-card-desc">${item.desc}</p>
            <div class="timeline-card-footer-action">
              <span class="timeline-motif-name">${item.motifName}</span>
              <span class="timeline-read-more-btn">
                <span>View Full Year</span> ➔
              </span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  selectCard(index) {
    if (index < 0 || index >= TIMELINE_DATA.length) return;
    this.selectedIndex = index;
    if (window.navyaAudio) window.navyaAudio.playClick();

    const cards = this.container.querySelectorAll('.timeline-card');
    cards.forEach((card, i) => {
      card.classList.toggle('selected', i === index);
    });

    this.renderSpotlight(index);
    this.drawDottedConnectors();
  }

  openDetailModal(index) {
    if (index < 0 || index >= TIMELINE_DATA.length) return;
    this.selectCard(index);

    const item = TIMELINE_DATA[index];
    const chrono = item.fullChronology;
    if (!this.modal || !this.modalBody) return;

    if (window.navyaAudio) window.navyaAudio.playClick();

    const headerVisual = item.image 
      ? `<div style="height: 180px; width: 100%; background-image: url('${item.image}'); background-size: cover; background-position: center; border-radius: 14px; margin-bottom: 1.25rem; position: relative;">
          <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 60px; background: linear-gradient(to top, rgba(26,6,15,0.95), transparent); border-bottom-left-radius: 14px; border-bottom-right-radius: 14px;"></div>
          <span style="position: absolute; top: 12px; left: 12px; background: rgba(0,0,0,0.7); backdrop-filter: blur(8px); padding: 0.35rem 0.85rem; border-radius: 9999px; border: 1px solid rgba(255,255,255,0.2); font-family: var(--font-heading); font-size: 0.85rem; font-weight: 700; color: var(--saffron-light);">
            ${item.motif} ${item.year} • ${item.era}
          </span>
         </div>`
      : `<div style="height: 140px; width: 100%; background: ${item.visualGradient}; display: flex; align-items: center; justify-content: center; border-radius: 14px; margin-bottom: 1.25rem; position: relative;">
          ${item.visualSvg}
          <span style="position: absolute; top: 12px; left: 12px; background: rgba(0,0,0,0.7); backdrop-filter: blur(8px); padding: 0.35rem 0.85rem; border-radius: 9999px; border: 1px solid rgba(255,255,255,0.2); font-family: var(--font-heading); font-size: 0.85rem; font-weight: 700; color: var(--green-light);">
            ${item.motif} ${item.year} • ${item.era}
          </span>
         </div>`;

    this.modalBody.innerHTML = `
      ${headerVisual}
      
      <div style="margin-bottom: 1rem;">
        <h2 style="font-size: 1.5rem; color: #ffffff; margin-bottom: 0.25rem;">${chrono.headline}</h2>
        <div style="font-size: 0.88rem; color: var(--saffron-light); font-weight: 600; font-family: var(--font-heading);">${chrono.subheadline}</div>
      </div>

      <div style="background: rgba(255, 122, 41, 0.08); border-left: 3px solid var(--saffron); padding: 0.9rem 1.1rem; border-radius: 8px; font-style: italic; font-size: 0.88rem; color: #fed7aa; margin-bottom: 1.5rem; line-height: 1.5;">
        ${chrono.quote}
      </div>

      <h4 style="font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--ashoka-cyan); margin-bottom: 1rem;">
        📜 Complete Chronological Record
      </h4>

      <div class="timeline-modal-events-list">
        ${chrono.events.map((ev, i) => `
          <div class="timeline-modal-event-item">
            <div class="event-item-node-marker">
              <span class="marker-dot"></span>
              <span class="marker-line"></span>
            </div>
            <div class="event-item-content">
              <div class="event-item-date">${ev.date}</div>
              <div class="event-item-title">${ev.title}</div>
              <div class="event-item-desc">${ev.desc}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <div style="margin-top: 1.5rem; padding: 1rem 1.25rem; border-radius: 12px; background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.3); font-size: 0.88rem; color: #a7f3d0; line-height: 1.55;">
        <strong>💡 Historical Significance:</strong> ${chrono.takeaway}
      </div>
    `;

    this.modal.classList.add('active');
  }

  closeModal() {
    if (this.modal) this.modal.classList.remove('active');
  }

  renderSpotlight(index) {
    if (!this.spotlightContainer) return;
    const item = TIMELINE_DATA[index];
    const sp = item.spotlight;

    const visualHtml = item.image
      ? `<img src="${item.image}" alt="${item.title}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px;">`
      : `<div style="width: 100%; height: 100%; background: ${item.visualGradient}; display: flex; align-items: center; justify-content: center; border-radius: 12px;">${item.visualSvg}</div>`;

    this.spotlightContainer.innerHTML = `
      <div class="timeline-spotlight-visual">
        ${visualHtml}
      </div>
      <div class="timeline-spotlight-info">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.5rem; flex-wrap: wrap;">
          <span class="section-tag" style="color: ${sp.color}; border-color: ${sp.color}40; margin-bottom: 0;">
            <span class="dot" style="background: ${sp.color};"></span>
            ${sp.tag}
          </span>
          <button class="btn btn-secondary btn-sm" onclick="window.timelineCtrl.openDetailModal(${index})" style="font-size: 0.78rem; padding: 0.35rem 0.85rem;">
            <span>Open Complete Chronology ➔</span>
          </button>
        </div>
        <h3 class="spotlight-era-title" style="color: #ffffff;">${sp.headline}</h3>
        <p style="color: #cbd5e1; font-size: 0.95rem; line-height: 1.6;">${sp.desc}</p>
        <div class="spotlight-quote">${sp.quote}</div>
      </div>
    `;
  }

  drawDottedConnectors() {
    if (!this.svgContainer || !this.container) return;
    const cards = this.container.querySelectorAll('.timeline-card');
    if (cards.length < 2) return;

    const containerRect = this.container.getBoundingClientRect();
    const width = containerRect.width;
    const height = containerRect.height;

    this.svgContainer.setAttribute('viewBox', `0 0 ${width} ${height}`);
    this.svgContainer.innerHTML = '';

    let pathD = '';
    cards.forEach((card, i) => {
      const cardRect = card.getBoundingClientRect();
      const x = cardRect.left - containerRect.left + cardRect.width / 2;
      const y = cardRect.top - containerRect.top + cardRect.height / 2;

      if (i === 0) {
        pathD += `M ${x} ${y}`;
      } else {
        const prevCard = cards[i - 1];
        const prevRect = prevCard.getBoundingClientRect();
        const prevX = prevRect.left - containerRect.left + prevRect.width / 2;
        const prevY = prevRect.top - containerRect.top + prevRect.height / 2;
        const midY = (prevY + y) / 2;

        pathD += ` C ${prevX} ${midY}, ${x} ${midY}, ${x} ${y}`;
      }
    });

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathD);
    path.setAttribute('class', 'timeline-white-dotted-string');
    this.svgContainer.appendChild(path);

    cards.forEach(card => {
      const cardRect = card.getBoundingClientRect();
      const cx = cardRect.left - containerRect.left + cardRect.width / 2;
      const cy = cardRect.top - containerRect.top + cardRect.height / 2;

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', cx);
      circle.setAttribute('cy', cy);
      circle.setAttribute('r', '4');
      circle.setAttribute('fill', '#ffffff');
      circle.setAttribute('opacity', '0.9');
      this.svgContainer.appendChild(circle);
    });
  }
}

window.timelineCtrl = new TimelineController();
