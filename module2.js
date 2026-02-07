/* =========================
   module2.js (FULL FILE)
   Track 02 – Network & Identity
   Uses core.js for certificates
   ========================= */

(function () {
  const MODULE_ID = 2;
  const STORAGE_KEY = `module${MODULE_ID}_completed_lessons`;
  const CERT_MODULE_NAME = "Track 02 – Network & Identity";
  const PASS_SCORE = 70;

  /* ---------------- LESSON CONTENT ---------------- */
  const lessons = {
    1: {
      title: "Network architecture",
      content: `
        <h4>Network architecture</h4>

        <p>
          Rialo’s distributed network is designed to scale while remaining decentralized.
          Instead of pushing complexity to off-chain systems, Rialo aims to integrate
          key application capabilities directly into the protocol.
        </p>

        <ul>
          <li><b>Integrated capabilities:</b> core app primitives are built into the network.</li>
          <li><b>Scalable execution:</b> architecture supports growth without relying on centralized coordinators.</li>
          <li><b>Real-world readiness:</b> designed for apps that need continuous connectivity to external systems.</li>
        </ul>

        <p>
          The goal is a network that behaves more like reliable software infrastructure
          than a “best-effort” blockchain environment.
        </p>
      `,
    },

    2: {
      title: "Performance optimization",
      content: `
        <h4>Performance optimization</h4>

        <p>
          Rialo aims to be fast and responsive without compromising decentralization.
          This means optimizing execution paths and minimizing friction for real-world applications.
        </p>

        <ul>
          <li><b>Low-latency design:</b> faster confirmation and execution cycles.</li>
          <li><b>Efficient data handling:</b> reduce overhead in accessing and verifying data.</li>
          <li><b>Reliable execution:</b> predictable behavior under real network conditions.</li>
        </ul>

        <p>
          Performance isn’t just about speed — it’s about consistent reliability for apps and agents.
        </p>
      `,
    },

    3: {
      title: "Identity system",
      content: `
        <h4>Identity system</h4>

        <p>
          Rialo uses a self-sovereign identity approach: users and agents control their identity,
          keys, and credentials — without depending on centralized identity providers.
        </p>

        <ul>
          <li><b>Self-sovereign identity (SSI):</b> users control identity and access.</li>
          <li><b>Cryptographic keys:</b> secure ownership and authorization.</li>
          <li><b>Portability:</b> identity can move across apps and contexts.</li>
        </ul>

        <p>
          Strong identity systems are critical for autonomous agents and real-world applications.
        </p>
      `,
    },

    4: {
      title: "Agent-first design",
      content: `
        <h4>Agent-first design</h4>

        <p>
          Rialo is designed with autonomous AI agents in mind — not just humans clicking buttons.
          This changes how applications are built, how identity works, and how execution happens.
        </p>

        <ul>
          <li><b>Autonomous behavior:</b> agents can act continuously, not only on manual transactions.</li>
          <li><b>Event-driven execution:</b> react to real-world signals and changing conditions.</li>
          <li><b>Reliable identity:</b> agents need portable credentials and permissions.</li>
        </ul>

        <p>
          An “agent-first” network enables a new class of always-on applications.
        </p>
      `,
    },

    5: {
      title: "Summary checkpoint",
      content: `
        <h4>Summary checkpoint</h4>

        <p>
          Track 02 ties together network performance, identity, and agent-first design.
          These are the building blocks that make Rialo suitable for real-world apps — not just crypto-native dApps.
        </p>

        <ul>
          <li>Architecture that supports scalable decentralization</li>
          <li>Optimization for reliability and responsiveness</li>
          <li>Self-sovereign identity that’s portable</li>
          <li>Design choices that support autonomous agents</li>
        </ul>
      `,
    },
  };

  /* ---------------- QUIZ ---------------- */
  const quizQuestions = [
    {
      question: "What is a defining feature of Rialo’s network architecture?",
      options: [
        "Heavy reliance on off-chain indexers and middleware",
        "Centralized coordinators managing execution",
        "Core application capabilities integrated directly into the protocol",
        "Separation of data access from the blockchain layer",
      ],
      correct: 2,
    },
    {
      question: "Why does Rialo integrate app capabilities into the protocol?",
      options: [
        "To make it harder for developers to build",
        "To reduce reliance on fragile off-chain systems",
        "To ensure all apps must be centralized",
        "To slow down execution deliberately",
      ],
      correct: 1,
    },
    {
      question: "What does performance optimization in Rialo focus on?",
      options: [
        "Only increasing block size",
        "Speed at the expense of decentralization",
        "Reliable low-latency execution without compromising decentralization",
        "Removing cryptography to improve throughput",
      ],
      correct: 2,
    },
    {
      question: "Why is reliability important beyond raw speed?",
      options: [
        "Apps and agents need predictable behavior under real conditions",
        "It makes the network easier to censor",
        "It eliminates the need for validation",
        "It makes smart contracts unnecessary",
      ],
      correct: 0,
    },
    {
      question: "What is self-sovereign identity (SSI) in Rialo’s context?",
      options: [
        "Identity controlled by a central authority",
        "Identity tied permanently to a single app",
        "Users and agents control identity, keys, and credentials",
        "Identity that requires manual verification for every action",
      ],
      correct: 2,
    },
    {
      question: "What role do cryptographic keys play in the identity system?",
      options: [
        "They are optional and rarely used",
        "They secure ownership and authorization",
        "They prevent portability across apps",
        "They replace the need for users entirely",
      ],
      correct: 1,
    },
    {
      question: "What does identity portability enable?",
      options: [
        "Identity moving across apps and contexts",
        "Identity being deleted after every transaction",
        "Identity being locked to one validator",
        "Identity being controlled by core developers",
      ],
      correct: 0,
    },
    {
      question: "What does ‘agent-first design’ imply?",
      options: [
        "Apps only work for humans",
        "Agents can act continuously, not just on manual transactions",
        "Agents must submit transactions through centralized servers",
        "Agents are excluded from the network",
      ],
      correct: 1,
    },
    {
      question: "What is event-driven execution useful for?",
      options: [
        "Reacting to real-world signals and changing conditions",
        "Preventing apps from responding to external systems",
        "Reducing network connectivity",
        "Limiting agents to one-time actions",
      ],
      correct: 0,
    },
    {
      question: "Why is Track 02 important for real-world applications?",
      options: [
        "It removes identity and permissions",
        "It focuses only on NFT minting",
        "It provides architecture, performance, and identity foundations",
        "It replaces decentralization with centralized services",
      ],
      correct: 2,
    },
  ];

  /* ---------------- INIT ---------------- */
  updateProgress();

  document.querySelectorAll(".lcBtn").forEach((btn) => {
    btn.addEventListener("click", () => openLesson(parseInt(btn.dataset.lesson, 10)));
  });

  document.getElementById("startQuizBtn")?.addEventListener("click", startQuiz);

  document.getElementById("closeQuizModal")?.addEventListener("click", closeQuizModal);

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

  function closeQuizModal() {
    const quizModal = document.getElementById("quizModal");
    if (!quizModal) return;
    quizModal.style.display = "none";
    quizModal.setAttribute("aria-hidden", "true");
  }

  /* ---------------- HELPERS ---------------- */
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
