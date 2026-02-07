/* =========================
   module3.js (FULL FILE)
   Track 03 – Ecosystem
   Uses core.js for certificates
   ========================= */

// HARD GATE: must finish Module 2 first
const m2 = JSON.parse(localStorage.getItem("module2_completed_lessons") || "[]");
if (!Array.isArray(m2) || m2.length < 5) {
  window.location.replace("./module2.html");
}

if (m2.length === 5) {
  document.querySelectorAll(".lessonCard.locked").forEach((c) => {
    c.classList.remove("locked");
  });
}

(function () {
  const MODULE_ID = 3;
  const STORAGE_KEY = `module${MODULE_ID}_completed_lessons`;
  const CERT_MODULE_NAME = "Track 03 – Ecosystem";
  const PASS_SCORE = 70;

  // Gate: must finish Track 02 first (all 5 lessons)
  const MODULE2_KEY = "module2_completed_lessons";
  const MODULE2_REQUIRED = 5;

  /* ---------------- LESSON CONTENT ---------------- */
  const lessons = {
    1: {
      title: "Use Cases and Applications",
      content: `
        <h4>Use Cases and Applications</h4>

        <p>
          Rialo is built to support applications that operate beyond crypto-native
          environments. The ecosystem focuses on use cases where blockchain logic
          must interact with real data, external systems, and automated workflows
          without relying on fragile off-chain dependencies.
        </p>

        <ul>
          <li><b>AI agents & automation:</b> apps that react continuously to real-world events.</li>
          <li><b>Real-world assets (RWAs):</b> assets that can change based on external conditions.</li>
          <li><b>Consumer & enterprise apps:</b> software-like experiences that feel “always on.”</li>
        </ul>

        <p>
          Unlike many traditional dApps that only execute when a user submits a transaction,
          Rialo applications can be designed to respond to events over time — closer to modern software.
        </p>
      `,
    },

    2: {
      title: "Community and Governance",
      content: `
        <h4>Community & Governance</h4>

        <p>
          Rialo’s ecosystem is shaped by its community: builders, validators, users,
          and contributors who provide feedback, develop tools, and steer the direction
          of the network over time.
        </p>

        <p>
          Governance is expected to evolve as Rialo grows — enabling community influence over:
        </p>

        <ul>
          <li>Protocol upgrades</li>
          <li>Ecosystem incentives</li>
          <li>Standards and best practices</li>
          <li>Resource allocation</li>
        </ul>

        <p>
          The goal is coordinated evolution — ensuring the ecosystem grows sustainably and transparently.
        </p>
      `,
    },

    3: {
      title: "Developer Ecosystem",
      content: `
        <h4>Developer Ecosystem</h4>

        <p>
          A core goal of Rialo’s ecosystem is to make development accessible to both Web2 and Web3 builders.
          This means strong documentation, tooling, SDKs, and patterns that reduce the “blockchain tax”
          of building reliable applications.
        </p>

        <ul>
          <li><b>Developer tools:</b> SDKs, libraries, templates, and integrations.</li>
          <li><b>Infrastructure simplification:</b> build apps without reinventing indexing/automation.</li>
          <li><b>Onboarding:</b> guides and resources designed for faster learning.</li>
        </ul>

        <p>
          The more frictionless the developer experience, the faster the ecosystem can grow.
        </p>
      `,
    },

    4: {
      title: "Staying Updated and Involved",
      content: `
        <h4>Staying Updated & Involved</h4>

        <p>
          Because ecosystems evolve quickly, staying updated helps you catch opportunities:
          new releases, community initiatives, governance proposals, grants, and developer tooling updates.
        </p>

        <p>
          Meaningful involvement can include:
        </p>

        <ul>
          <li>Testing features and giving feedback</li>
          <li>Building apps, tools, or tutorials</li>
          <li>Joining community discussions and governance</li>
          <li>Helping onboard new developers</li>
        </ul>

        <p>
          Rialo grows fastest when users and builders treat it as a living ecosystem — not a static product.
        </p>
      `,
    },
  };

  /* ---------------- QUIZ ---------------- */
  const quizQuestions = [
    {
      question: "What type of applications is Rialo primarily designed to support?",
      options: [
        "Applications limited to private databases",
        "Applications that interact with real-world data and systems",
        "Applications focused only on NFT minting",
        "Applications that avoid automation",
      ],
      correct: 1,
    },
    {
      question: "Why do applications built on Rialo feel closer to modern software than many traditional dApps?",
      options: [
        "They are updated manually by developers",
        "They rely on centralized backend servers",
        "They only execute when users submit transactions",
        "They can react continuously to real-world events",
      ],
      correct: 3,
    },
    {
      question: "What makes real-world assets on Rialo different from static token models?",
      options: [
        "They can respond to external data and conditions over time",
        "They are fixed at the moment of issuance",
        "They exist only during a single transaction",
        "They require manual updates by administrators",
      ],
      correct: 0,
    },
    {
      question: "How are automated workflows handled on Rialo?",
      options: [
        "By validator-controlled scripts",
        "By centralized scheduling services",
        "By user-operated bots",
        "By built-in, condition-based smart contract execution",
      ],
      correct: 3,
    },
    {
      question: "What is the primary role of the Rialo community?",
      options: [
        "Running all network validators",
        "Observing the network without participation",
        "Contributing feedback and shaping ecosystem direction",
        "Approving every transaction",
      ],
      correct: 2,
    },
    {
      question: "What is governance expected to enable as Rialo evolves?",
      options: [
        "The removal of decentralization",
        "Community influence over protocol and ecosystem decisions",
        "Full control by core developers only",
        "Automatic upgrades without input",
      ],
      correct: 1,
    },
    {
      question: "What is a key goal of Rialo’s developer ecosystem?",
      options: [
        "Reducing the number of supported use cases",
        "Making development accessible to both Web2 and Web3 builders",
        "Requiring specialized blockchain-only languages",
        "Eliminating documentation",
      ],
      correct: 1,
    },
    {
      question: "Which feature helps developers focus on building applications instead of managing infrastructure?",
      options: [
        "Mandatory external middleware",
        "Closed-source execution environments",
        "Native web connectivity and event-driven execution",
        "Manual data indexing requirements",
      ],
      correct: 2,
    },
    {
      question: "Why is it important to stay updated within the Rialo ecosystem?",
      options: [
        "To control validator rewards",
        "To manually enforce governance decisions",
        "To avoid using decentralized applications",
        "To follow network progress, updates, and opportunities",
      ],
      correct: 3,
    },
    {
      question: "Which action represents meaningful involvement in the Rialo ecosystem?",
      options: [
        "Avoiding community discussions",
        "Waiting passively for final releases",
        "Limiting interaction to price tracking",
        "Testing features, building apps, or joining community conversations",
      ],
      correct: 3,
    },
  ];

  /* ---------------- ACCESS GATE ---------------- */
  if (!canAccessModule3()) {
    lockModule3UI();
    return;
  }

  /* ---------------- INIT ---------------- */
  updateProgress();

  document.querySelectorAll(".lcBtn").forEach((btn) => {
    btn.addEventListener("click", () => openLesson(+btn.dataset.lesson));
  });

  document.getElementById("startQuizBtn")?.addEventListener("click", startQuiz);

  document.getElementById("closeQuizModal")?.addEventListener("click", () => {
    const quizModal = document.getElementById("quizModal");
    if (!quizModal) return;
    quizModal.style.display = "none";
    quizModal.setAttribute("aria-hidden", "true");
  });

  const lessonModal = document.getElementById("lessonModal");
  const markCompleteBtn = document.getElementById("markComplete");
  let currentLesson = null;

  document.getElementById("closeLessonModal")?.addEventListener("click", closeLesson);
  document.getElementById("closeLessonBtn")?.addEventListener("click", closeLesson);

  markCompleteBtn?.addEventListener("click", () => {
    if (!currentLesson) return;
    markLessonComplete(currentLesson);
    closeLesson();
  });

  /* ---------------- HELPERS ---------------- */
  function canAccessModule3() {
    const done = JSON.parse(localStorage.getItem(MODULE2_KEY) || "[]");
    return Array.isArray(done) && done.length >= MODULE2_REQUIRED;
  }

  function lockModule3UI() {
    document.querySelectorAll(".lcBtn").forEach((b) => {
      b.disabled = true;
      b.style.opacity = "0.6";
    });

    const quizBtn = document.getElementById("startQuizBtn");
    if (quizBtn) {
      quizBtn.disabled = true;
      quizBtn.textContent = "Finish Track 02 first";
    }

    toast("Finish Track 02 to unlock Track 03.");

    setTimeout(() => {
      window.location.href = "./module2.html";
    }, 900);
  }

  function getCompletedLessons() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  }

  function openLesson(num) {
    currentLesson = num;
    document.getElementById("lessonTitle").textContent = lessons[num].title;
    document.getElementById("lessonBody").innerHTML = lessons[num].content;

    const done = getCompletedLessons().includes(num);
    if (markCompleteBtn) {
      markCompleteBtn.disabled = done;
      markCompleteBtn.innerHTML = done ? "✓ Completed" : "Mark as complete";
    }

    if (lessonModal) {
      lessonModal.style.display = "flex";
      lessonModal.setAttribute("aria-hidden", "false");
    }
  }

  function closeLesson() {
    if (!lessonModal) return;
    lessonModal.style.display = "none";
    lessonModal.setAttribute("aria-hidden", "true");
  }

  function markLessonComplete(num) {
    const completed = getCompletedLessons();
    if (!completed.includes(num)) {
      completed.push(num);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
      toast("Lesson completed");
      updateProgress();
    }
  }

  function updateProgress() {
    const completed = getCompletedLessons();
    const total = Object.keys(lessons).length;
    const percent = Math.round((completed.length / total) * 100);

    completed.forEach((n) => {
      document.getElementById(`check${n}`)?.classList.add("show");
      document.querySelector(`.lessonCard[data-lesson="${n}"]`)?.classList.add("completed");
    });

    const circle = document.getElementById("progressCircle");
    if (circle) circle.style.strokeDashoffset = 213.6 - (percent / 100) * 213.6;

    document.getElementById("progressPercent").textContent = `${percent}%`;
    document.getElementById("qctaCompleted").textContent = completed.length;

    const quizBtn = document.getElementById("startQuizBtn");
    if (quizBtn) quizBtn.disabled = completed.length !== total;
  }

  /* ---------------- QUIZ (Track 1 style) ---------------- */
  function startQuiz() {
    const quizModal = document.getElementById("quizModal");
    const quizBody = document.getElementById("quizBody");

    let index = 0;
    let answers = [];

    if (quizModal) {
      quizModal.style.display = "flex";
      quizModal.setAttribute("aria-hidden", "false");
    }

    render();

    function render() {
      const q = quizQuestions[index];

      quizBody.innerHTML = `
        <div class="quizQuestion">
          <div class="qProgress">
            <span>${index + 1}/${quizQuestions.length}</span>
            <div class="qBar">
              <div class="qBarFill" style="width:${((index + 1) / quizQuestions.length) * 100}%"></div>
            </div>
          </div>

          <h4 class="qText">${q.question}</h4>

          <div class="qOptions">
            ${q.options
              .map((opt, i) => {
                return `
                  <button class="qOption" data-i="${i}">
                    <span class="qOptionLetter">${String.fromCharCode(65 + i)}</span>
                    <span class="qOptionText">${opt}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      `;

      const optionBtns = Array.from(quizBody.querySelectorAll(".qOption"));

      optionBtns.forEach((btn) => {
        btn.onclick = () => {
          const chosen = +btn.dataset.i;
          answers[index] = chosen;

          lockAndReveal(optionBtns, chosen, q.correct);

          setTimeout(() => {
            index++;
            index < quizQuestions.length ? render() : showResults();
          }, 650);
        };
      });
    }

    function lockAndReveal(btns, chosenIdx, correctIdx) {
      btns.forEach((b) => (b.disabled = true));

      const correctBtn = btns.find((b) => +b.dataset.i === correctIdx);
      if (correctBtn) correctBtn.classList.add("isCorrect");

      if (chosenIdx !== correctIdx) {
        const chosenBtn = btns.find((b) => +b.dataset.i === chosenIdx);
        if (chosenBtn) chosenBtn.classList.add("isWrong");
      }
    }

    function showResults() {
      let correct = 0;
      quizQuestions.forEach((q, i) => answers[i] === q.correct && correct++);
      const score = Math.round((correct / quizQuestions.length) * 100);
      const passed = score >= PASS_SCORE;

      quizBody.innerHTML = `
        <div class="quizResults">
          <h3>${passed ? "Passed 🎉" : "Try again"}</h3>
          <p class="qrScore">${score}%</p>
          <p class="qrText">You got ${correct} out of ${quizQuestions.length} correct.</p>

          ${
            passed
              ? `<button class="btn primary" id="claimCert">Claim certificate</button>`
              : `<button class="btn primary" id="retryQuiz">Retry</button>`
          }
          <button class="btn ghost" id="closeQuiz">Close</button>
        </div>
      `;

      document.getElementById("closeQuiz").onclick = closeQuiz;

      if (passed) {
        document.getElementById("claimCert").onclick = () => claimCertificate(score);
      } else {
        document.getElementById("retryQuiz").onclick = () => {
          index = 0;
          answers = [];
          render();
        };
      }
    }

    function closeQuiz() {
      if (!quizModal) return;
      quizModal.style.display = "none";
      quizModal.setAttribute("aria-hidden", "true");
    }
  }

  /* ---------------- CERTIFICATE (USES core.js) ---------------- */
  async function claimCertificate(score) {
    toast("Issuing certificate...");
    if (typeof window.saveCertificate === "function") {
      await window.saveCertificate(CERT_MODULE_NAME, score);
      return;
    }
    toast("Certificate system not ready (core.js missing).");
  }

  /* ---------------- TOAST ---------------- */
  function toast(msg) {
    const t = document.getElementById("toast");
    if (!t) return alert(msg);

    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 1800);
  }
})();
