// Module 1: Foundations — Lesson + Quiz logic (AUTH-AWARE, CORE-CERTIFICATE)

(function () {
  const MODULE_ID = 1;
  const STORAGE_KEY = `module${MODULE_ID}_completed_lessons`;
  const CERT_MODULE_NAME = "Track 01 – Foundations";
  const PASS_SCORE = 70;

  /* ---------------- LESSON CONTENT (UNCHANGED) ---------------- */
  const lessons = {
    1: {
      title: "Understanding Rialo",
      content: `
        <h4>Understanding Rialo</h4>
        <p>
          Rialo is a blockchain network designed to work directly with real-world systems.
          It is not positioned as a traditional Layer 1 that only focuses on block production
          or token transfers. Instead, Rialo is built as a practical execution network where
          blockchain applications can interact with live data, external services, and automated
          workflows in a native way.
        </p>

        <p>
          Most blockchains require developers to rely on bridges, bots, or external middleware
          to connect on-chain logic to the real world. Rialo removes this dependency by designing
          the stack so applications can respond to real events and perform real tasks directly
          from the protocol.
        </p>

        <p>
          Applications built on Rialo are intended to feel like modern software. They react to
          changing data, automate decisions, and coordinate actions without fragile integrations.
          This makes it suitable for use cases such as real-world assets that respond to external
          events and agent-based programs that manage tasks and payments safely.
        </p>

        <h4>What Rialo Is Built to Achieve</h4>
        <ul>
          <li>Making decentralized applications feel familiar and intuitive</li>
          <li>Allowing direct interaction with real-world data and services</li>
          <li>Simplifying development for teams coming from Web2 backgrounds</li>
          <li>Supporting security, compliance, and operational requirements needed by enterprises</li>
        </ul>

        <h4>The Design Mindset</h4>
        <p>
          A core idea behind Rialo is <strong>supermodularity</strong>. This means essential
          capabilities are combined at the protocol level instead of being spread across many
          external services. Rather than stitching together oracles, automation tools, privacy layers,
          and indexing services, Rialo integrates these functions directly into the network.
          This approach reduces complexity and improves reliability.
        </p>

        <h4>Why This Approach Matters</h4>
        <p>
          Many blockchains appear powerful in theory but are difficult to use in practice.
          Rialo is designed so applications can connect to the internet natively, process
          real-time information on-chain, and deliver experiences users already understand.
        </p>
      `,
    },

    2: {
      title: "Why Existing Blockchains Fall Short",
      content: `
        <h4>Why Existing Blockchains Fall Short</h4>
        <p>
          Building real-world applications on most blockchains today requires assembling many
          independent components. Developers often need separate systems for data feeds, automation,
          identity, and cross-chain interaction.
        </p>

        <h4>Dependency Overload</h4>
        <p>To access off-chain data, developers usually depend on external oracle networks. This introduces several problems:</p>
        <ul>
          <li>More systems to maintain and secure</li>
          <li>Higher costs from multiple service providers</li>
          <li>Additional trust assumptions</li>
          <li>Increased risk from oracle failures or exploits</li>
        </ul>
        <p>
          These dependencies make applications more fragile and harder to scale.
        </p>

        <h4>Development Friction</h4>
        <p>For developers used to Web2 environments, blockchain development often feels slow and restrictive. Common issues include:</p>
        <ul>
          <li>Complex key management</li>
          <li>Limited support for event-driven logic</li>
          <li>Custom solutions needed for cross-chain communication</li>
          <li>Poor tooling for reacting to real-world changes</li>
        </ul>
        <p>
          As a result, many useful ideas never move beyond prototypes.
        </p>

        <h4>Security and Usability Gaps</h4>
        <p>
          Applications that need privacy, compliance, or operational control face additional challenges.
          Managing sensitive data, meeting regulatory requirements, and maintaining secure access patterns
          are difficult when these concerns are not addressed at the protocol level.
        </p>

        <div style="background: rgba(47,212,198,.08); padding: 16px; border-radius: 12px; margin: 18px 0;">
          <p style="margin:0"><strong>Rialo exists</strong> to reduce these barriers by making real-world integration a native feature rather than an external add-on.</p>
        </div>
      `,
    },

    3: {
      title: "How Rialo Connects On-Chain Logic to the Real World",
      content: `
        <h4>How Rialo Connects On-Chain Logic to the Real World</h4>
        <p>
          Rialo is designed so interaction with external systems is part of the base network.
        </p>

        <h4>Built-In External Access</h4>
        <p>
          Smart contracts on Rialo can interact with web services and APIs directly. This allows
          contracts to fetch and act on real-world information without relying on separate oracle networks.
          Data access becomes simpler, more reliable, and easier to reason about.
        </p>

        <h4>Automated Execution</h4>
        <p>Rialo supports workflows where actions can be triggered by both blockchain activity and off-chain events. This enables:</p>
        <ul>
          <li>Automated payments based on schedules or conditions</li>
          <li>Applications that respond instantly to market or system changes</li>
          <li>Removal of off-chain bots that monitor and trigger transactions</li>
        </ul>
        <p>
          This model allows applications to behave more like modern event-driven software.
        </p>

        <h4>Developer-Friendly Foundations</h4>
        <p>
          Rialo is built with compatibility in mind. Developers can use familiar tools and patterns,
          including environments aligned with the Solana VM and a RISC-V-based execution model.
          This lowers the barrier for teams moving from Web2 into Web3 development.
        </p>

        <h4>Privacy and Compliance by Design</h4>
        <p>
          Instead of treating privacy as an optional feature, Rialo includes mechanisms for privacy-aware
          computation and auditability. This makes it possible to build applications that handle sensitive
          data while still operating in a decentralized environment.
        </p>
      `,
    },

    4: {
      title: "Rialo in Real-World Use",
      content: `
        <h4>Rialo in Real-World Use</h4>
        <p>
          Rialo is structured to support applications that must operate reliably outside of purely crypto-native environments.
        </p>

        <h4>Performance and Reliability</h4>
        <p>
          The network is optimized for fast execution and consistent performance while maintaining decentralized security guarantees.
          This balance allows applications to meet user expectations shaped by traditional web services.
        </p>

        <h4>Direct Data Access</h4>
        <p>
          Smart contracts on Rialo can make HTTPS requests directly. This means applications can pull information such as pricing data,
          external metrics, or system states without relying on third-party oracle infrastructure. From a developer perspective,
          this feels similar to calling standard web APIs.
        </p>

        <h4>User-Centered Identity</h4>
        <p>
          Rialo supports familiar authentication methods such as email and SMS, as well as common security practices like two-factor authentication.
          Users can interact with applications without dealing with complex wallet setups, making onboarding smoother and more accessible.
        </p>

        <h4>Assets That Interact Across Systems</h4>
        <p>
          Rialo supports real-world assets and native interoperability with other blockchains. Assets can move and respond across ecosystems
          without bridges, wrappers, or additional risk layers. This allows value to flow more freely while reducing exposure to common cross-chain failures.
        </p>

        <h4>Final Takeaway</h4>
        <p>
          Rialo is designed for a future where blockchain applications operate as part of the real world, not alongside it.
          By integrating data access, automation, identity, privacy, and performance into a single protocol, Rialo enables
          applications that feel familiar, reliable, and practical while remaining decentralized.
        </p>
      `,
    },
  };

  const quizQuestions = [
    {
      question: "What best describes Rialo’s core focus?",
      options: [
        "A Layer 1 blockchain optimized mainly for token transfers",
        "A real-world blockchain designed for applications that interact with live data and external services",
        "A privacy-only blockchain for anonymous payments",
        "A bridge network connecting existing blockchains",
      ],
      correct: 1,
    },
    {
      question: "What does Rialo mean by building applications that feel like modern software?",
      options: [
        "Applications that only run off-chain",
        "Applications that rely heavily on bots and middleware",
        "Applications that react to real events and automate tasks naturally",
        "Applications that avoid using external data",
      ],
      correct: 2,
    },
    {
      question: "Why is heavy reliance on external oracle services a problem in many blockchains?",
      options: [
        "Oracles always slow down transaction speed",
        "Oracles increase dependency, cost, and potential security risks",
        "Oracles prevent decentralization entirely",
        "Oracles only work on private blockchains",
      ],
      correct: 1,
    },
    {
      question: "What is a common challenge for Web2 developers entering Web3 today?",
      options: [
        "Too many programming languages to choose from",
        "Limited blockchain documentation",
        "Complex key management and poor support for event-driven applications",
        "Lack of decentralized networks",
      ],
      correct: 2,
    },
    {
      question: "How does Rialo handle interaction with real-world data differently?",
      options: [
        "By requiring third-party oracle networks",
        "By limiting smart contracts to on-chain data only",
        "By allowing smart contracts to interact with external services natively",
        "By offloading data processing to centralized servers",
      ],
      correct: 2,
    },
    {
      question: "What benefit does Rialo’s event-driven execution model provide?",
      options: [
        "Transactions can only be triggered manually by users",
        "Applications can respond automatically to on-chain and off-chain events",
        "Automation requires separate monitoring bots",
        "Events can only be scheduled, not triggered by data",
      ],
      correct: 1,
    },
    {
      question: "What is one advantage of Rialo’s approach to user authentication?",
      options: [
        "Users must manage complex wallet setups",
        "Only hardware wallets are supported",
        "Familiar methods like email, SMS, and two-factor authentication are supported",
        "Identity is handled entirely off-chain",
      ],
      correct: 2,
    },
    {
      question: "How does Rialo support real-world assets and interoperability?",
      options: [
        "By relying on third-party bridges and wrappers",
        "By limiting assets to a single blockchain",
        "By enabling native interaction across systems without risky bridge infrastructure",
        "By converting all assets into tokens manually",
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

  /* ---------------- LESSONS ---------------- */
  function openLesson(num) {
    currentLesson = num;
    const lesson = lessons[num];

    document.getElementById("lessonTitle").textContent = lesson.title;
    document.getElementById("lessonBody").innerHTML = lesson.content;

    const done = getCompletedLessons().includes(num);
    if (markCompleteBtn) {
      markCompleteBtn.disabled = done;
      markCompleteBtn.innerHTML = done ? "✓ Completed" : 'Mark as complete <i class="fa-solid fa-check"></i>';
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

  function getCompletedLessons() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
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
    const total = 4;
    const percent = Math.round((completed.length / total) * 100);

    completed.forEach((n) => {
      document.getElementById(`check${n}`)?.classList.add("show");
      document.querySelector(`.lessonCard[data-lesson="${n}"]`)?.classList.add("completed");
      const t = document.querySelector(`.lessonCard[data-lesson="${n}"] .lcBtnText`);
      if (t) t.textContent = "Review lesson";
    });

    const circle = document.getElementById("progressCircle");
    const offset = 213.6 - (percent / 100) * 213.6;
    if (circle) circle.style.strokeDashoffset = offset;

    document.getElementById("progressPercent").textContent = `${percent}%`;
    document.getElementById("qctaCompleted").textContent = completed.length;

    const quizBtn = document.getElementById("startQuizBtn");
    if (quizBtn) quizBtn.disabled = completed.length !== total;
  }

  /* ---------------- QUIZ ---------------- */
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

  function toast(msg) {
    const t = document.getElementById("toast");
    if (!t) return alert(msg);

    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 1800);
  }
})();
