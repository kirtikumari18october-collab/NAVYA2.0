/* ==========================================================================
   NAVYA QUIZ ENGINE — KNOW YOUR INDIA
   10 Curated Questions, Interactive Card UI, SVG Score Gauge & Badges
   ========================================================================== */

const QUIZ_QUESTIONS = [
  {
    domain: "Independence & Heritage",
    category: "history",
    question: "Who designed the National Flag of India that was adopted on 22 July 1947?",
    options: [
      "Pingali Venkayya",
      "Rabindranath Tagore",
      "Sarojini Naidu",
      "Bankim Chandra Chatterjee"
    ],
    correct: 0,
    explanation: "Pingali Venkayya, an educator and freedom fighter from Andhra Pradesh, designed the Swaraj flag that formed the basis of our National Tricolour."
  },
  {
    domain: "National Symbols",
    category: "knowledge",
    question: "How many spokes are in the Ashoka Chakra, and what profound civilizational value do they represent?",
    options: [
      "12 spokes, representing 12 months",
      "24 spokes, representing continuous 24 hours of righteous duty (Dharma)",
      "18 spokes, representing the Gita chapters",
      "32 spokes, representing royal virtues"
    ],
    correct: 1,
    explanation: "The 24 spokes on the navy blue Ashoka Chakra represent the 24 hours of continuous motion, vigilance, and the cycle of Dharma."
  },
  {
    domain: "The Constitution",
    category: "knowledge",
    question: "Which article of the Indian Constitution was described by Dr. B.R. Ambedkar as its 'very heart and soul'?",
    options: [
      "Article 14 (Equality before Law)",
      "Article 19 (Freedom of Speech)",
      "Article 21 (Protection of Life & Liberty)",
      "Article 32 (Right to Constitutional Remedies)"
    ],
    correct: 3,
    explanation: "Article 32 provides the right to approach the Supreme Court directly for enforcement of Fundamental Rights, making all other rights enforceable."
  },
  {
    domain: "Constitutional History",
    category: "history",
    question: "Approximately how long did the Constituent Assembly take to draft the Constitution of India?",
    options: [
      "1 year, 4 months",
      "2 years, 11 months, and 18 days",
      "3 years, 6 months",
      "4 years, 2 months"
    ],
    correct: 1,
    explanation: "The Constituent Assembly held 11 sessions over 2 years, 11 months, and 18 days, meticulously examining over 2,000 amendments."
  },
  {
    domain: "Science & Innovation",
    category: "knowledge",
    question: "What historic achievement did India's Chandrayaan-3 mission accomplish on 23 August 2023?",
    options: [
      "First probe to orbit the Sun",
      "First nation to land a spacecraft near the Lunar South Pole",
      "First manned mission to the Moon",
      "Discovery of rings around Mars"
    ],
    correct: 1,
    explanation: "India became the first country in human history to land successfully on the rugged Lunar South Pole, now officially commemorated as National Space Day."
  },
  {
    domain: "Digital Transformation",
    category: "future",
    question: "What makes India Stack and the UPI payment architecture unique globally?",
    options: [
      "It is a closed proprietary corporate monopoly",
      "It operates as an open-protocol Digital Public Infrastructure with zero gatekeeping",
      "It only works with physical debit cards",
      "It is limited to domestic wire transfers during bank hours"
    ],
    correct: 1,
    explanation: "India Stack pioneered Digital Public Infrastructure (DPI) as a public good, democratising interoperable digital identity and instant micropayments."
  },
  {
    domain: "Fundamental Duties",
    category: "knowledge",
    question: "Under Article 51A(h) of the Constitution, what unique duty is assigned to every Indian citizen?",
    options: [
      "To pay income taxes on time",
      "To travel to all states before age 30",
      "To develop scientific temper, humanism and the spirit of inquiry",
      "To plant five trees every year"
    ],
    correct: 2,
    explanation: "India is one of the few nations in the world whose constitution explicitly mandates citizens to foster a scientific temper and rational inquiry."
  },
  {
    domain: "Clean Energy Leadership",
    category: "future",
    question: "Which global clean-energy treaty organization was co-founded by India with its headquarters in Gurugram?",
    options: [
      "International Solar Alliance (ISA)",
      "Global Wind Energy Council",
      "OPEC Clean Energy Board",
      "Antarctic Clean Energy Initiative"
    ],
    correct: 0,
    explanation: "The International Solar Alliance (ISA), headquartered in Gurugram, unites over 120 member countries to scale affordable solar power globally."
  },
  {
    domain: "DeepTech Frontier",
    category: "future",
    question: "What is the primary objective of India's indigenous Gaganyaan programme?",
    options: [
      "Deep sea exploration in the Indian Ocean",
      "Demonstrating human spaceflight capability to Low Earth Orbit with safe recovery",
      "Constructing an artificial sun in Ladakh",
      "Building a trans-oceanic underwater hyperloop"
    ],
    correct: 1,
    explanation: "Gaganyaan will launch Indian astronauts (Gaganauts) into a 400 km low Earth orbit and return them safely, laying the groundwork for Bharatiya Antariksh Station."
  },
  {
    domain: "Vision 2047",
    category: "future",
    question: "What does India's 'Viksit Bharat @ 2047' vision prioritize for the centenary of Independence?",
    options: [
      "Only industrial raw export expansion",
      "A fully developed, inclusive, technologically sovereign nation with sustainable growth",
      "A return to agrarian isolationism",
      "Limiting higher education to urban centers"
    ],
    correct: 1,
    explanation: "Viksit Bharat 2047 encompasses economic prosperity, social equity, world-class infrastructure, deep scientific leadership, and environmental sustainability."
  }
];

class QuizController {
  constructor() {
    this.questions = QUIZ_QUESTIONS;
    this.currentIndex = 0;
    this.score = 0;
    this.categoryScores = { knowledge: 0, history: 0, future: 0 };
    this.categoryTotals = { knowledge: 0, history: 0, future: 0 };
    this.hasAnswered = false;

    // Elements
    this.quizView = document.getElementById('quiz-active-view');
    this.resultView = document.getElementById('quiz-result-view');
    this.counterEl = document.getElementById('quiz-question-counter');
    this.domainEl = document.getElementById('quiz-domain-badge');
    this.progressFillEl = document.getElementById('quiz-progress-fill');
    this.questionEl = document.getElementById('quiz-question-title');
    this.optionsGrid = document.getElementById('quiz-options-container');
    this.explanationEl = document.getElementById('quiz-explanation-text');
    this.nextBtn = document.getElementById('quiz-next-action-btn');

    // Count totals
    this.questions.forEach(q => {
      this.categoryTotals[q.category] = (this.categoryTotals[q.category] || 0) + 1;
    });
  }

  init() {
    this.currentIndex = 0;
    this.score = 0;
    this.categoryScores = { knowledge: 0, history: 0, future: 0 };
    this.hasAnswered = false;

    if (this.quizView) this.quizView.style.display = 'block';
    if (this.resultView) this.resultView.classList.remove('active');

    this.renderQuestion();
  }

  renderQuestion() {
    const q = this.questions[this.currentIndex];
    this.hasAnswered = false;

    if (this.counterEl) {
      const currentNum = (this.currentIndex + 1).toString().padStart(2, '0');
      const totalNum = this.questions.length.toString().padStart(2, '0');
      this.counterEl.innerText = `QUESTION ${currentNum} / ${totalNum}`;
    }

    if (this.domainEl) this.domainEl.innerText = q.domain;
    if (this.questionEl) this.questionEl.innerText = q.question;

    const progressPct = ((this.currentIndex + 1) / this.questions.length) * 100;
    if (this.progressFillEl) this.progressFillEl.style.width = `${progressPct}%`;

    if (this.explanationEl) {
      this.explanationEl.classList.remove('active');
      this.explanationEl.innerText = '';
    }

    if (this.nextBtn) {
      this.nextBtn.style.display = 'none';
      this.nextBtn.innerText = this.currentIndex === this.questions.length - 1 ? 'VIEW RESULTS' : 'NEXT QUESTION';
    }

    const optionLetters = ['A', 'B', 'C', 'D'];
    if (this.optionsGrid) {
      this.optionsGrid.innerHTML = q.options.map((opt, i) => `
        <button class="quiz-option-btn" data-index="${i}" onclick="window.quizCtrl.selectOption(${i})">
          <div class="option-prefix">${optionLetters[i]}</div>
          <div class="option-text">${opt}</div>
        </button>
      `).join('');
    }
  }

  selectOption(selectedIndex) {
    if (this.hasAnswered) return;
    this.hasAnswered = true;

    const q = this.questions[this.currentIndex];
    const buttons = this.optionsGrid.querySelectorAll('.quiz-option-btn');
    buttons.forEach(btn => btn.classList.add('disabled'));

    const selectedBtn = buttons[selectedIndex];
    const correctBtn = buttons[q.correct];

    if (selectedIndex === q.correct) {
      this.score++;
      this.categoryScores[q.category] = (this.categoryScores[q.category] || 0) + 1;
      selectedBtn.classList.add('correct');
      if (window.navyaAudio) window.navyaAudio.playCorrect();
    } else {
      selectedBtn.classList.add('wrong');
      correctBtn.classList.add('correct');
      if (window.navyaAudio) window.navyaAudio.playWrong();
    }

    if (this.explanationEl) {
      this.explanationEl.innerHTML = `<strong>Context:</strong> ${q.explanation}`;
      this.explanationEl.classList.add('active');
    }

    if (this.nextBtn) {
      this.nextBtn.style.display = 'inline-flex';
    }
  }

  nextQuestion() {
    if (window.navyaAudio) window.navyaAudio.playClick();
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
      this.renderQuestion();
    } else {
      this.showResults();
    }
  }

  showResults() {
    if (this.quizView) this.quizView.style.display = 'none';
    if (!this.resultView) return;

    this.resultView.classList.add('active');

    // Score text
    const scoreTextEl = document.getElementById('quiz-result-score-number');
    if (scoreTextEl) scoreTextEl.innerText = `${this.score} / ${this.questions.length}`;

    // SVG Meter Fill
    const circleFill = document.getElementById('result-meter-circle');
    if (circleFill) {
      const maxOffset = 440;
      const pct = this.score / this.questions.length;
      const offset = maxOffset - (maxOffset * pct);
      setTimeout(() => {
        circleFill.style.strokeDashoffset = offset;
      }, 100);
    }

    // Badge Assignment
    const badgeEl = document.getElementById('quiz-result-badge');
    let badgeTitle = "India Explorer";
    if (this.score >= 8) {
      badgeTitle = "🌟 Future Builder / Rashtra Shilpi";
    } else if (this.score >= 5) {
      badgeTitle = "🎖️ Freedom Scholar";
    } else {
      badgeTitle = "🇮🇳 India Explorer";
    }
    if (badgeEl) badgeEl.innerText = badgeTitle;

    // Stars Calculator
    const getStars = (score, total) => {
      const ratio = total > 0 ? score / total : 0;
      const count = Math.max(1, Math.round(ratio * 5));
      return '★'.repeat(count) + '☆'.repeat(5 - count);
    };

    const knowStars = document.getElementById('stars-knowledge');
    const histStars = document.getElementById('stars-history');
    const futStars = document.getElementById('stars-future');

    if (knowStars) knowStars.innerText = getStars(this.categoryScores.knowledge, this.categoryTotals.knowledge);
    if (histStars) histStars.innerText = getStars(this.categoryScores.history, this.categoryTotals.history);
    if (futStars) futStars.innerText = getStars(this.categoryScores.future, this.categoryTotals.future);

    if (this.score >= 7 && window.appCtrl && window.appCtrl.triggerConfetti) {
      window.appCtrl.triggerConfetti();
    }
  }

  restart() {
    if (window.navyaAudio) window.navyaAudio.playClick();
    this.init();
  }
}

window.quizCtrl = new QuizController();
