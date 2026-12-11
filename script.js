// Navigation Tabs
const tabButtons = document.querySelectorAll(".tab-btn");
const panels = document.querySelectorAll(".panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    panels.forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// Toggle Red Flags in Scenarios
document.querySelectorAll(".toggle-flag").forEach((button) => {
  button.addEventListener("click", () => {
    const flagBox = button.nextElementSibling;
    flagBox.classList.toggle("hidden");
    button.textContent = flagBox.classList.contains("hidden")
      ? "Reveal Red Flags"
      : "Hide Red Flags";
  });
});

// Interactive Quiz Data
const quizData = [
  {
    question: "1. You receive an email from 'security@amaz0n-billing.com' warning your account will close in 1 hour unless you log in. What is the biggest red flag?",
    options: [
      "The email uses polite formatting",
      "Typosquatting domain ('amaz0n') combined with artificial urgency",
      "It mentions billing",
      "It was sent during business hours"
    ],
    answer: 1,
    explanation: "Attackers frequently swap characters (0 for o) and create panic deadlines to stop you from checking the sender domain."
  },
  {
    question: "2. A website login page has a padlock icon (HTTPS) in the browser bar. Does that guarantee the site is legitimate?",
    options: [
      "Yes, HTTPS is only issued to verified businesses",
      "Yes, as long as the page shows a company logo",
      "No—attackers can obtain free SSL/TLS certificates for phishing domains",
      "No, only HTTP sites are safe"
    ],
    answer: 2,
    explanation: "HTTPS only encrypts traffic in transit; you must still verify the exact root domain name."
  },
  {
    question: "3. Which social engineering tactic involves an attacker impersonating a senior executive to request an urgent wire transfer or gift cards?",
    options: [
      "Business Email Compromise (BEC) / Whaling",
      "Brute-Force Attack",
      "SQL Injection",
      "Port Scanning"
    ],
    answer: 0,
    explanation: "Whaling and BEC exploit workplace authority so employees comply without verifying the request."
  },
  {
    question: "4. How does a password manager help protect you against credential harvesting phishing sites?",
    options: [
      "It blocks all incoming emails",
      "It automatically deletes phishing messages",
      "It refuses to autofill passwords if the URL domain does not match the saved site",
      "It changes your Wi-Fi IP address"
    ],
    answer: 2,
    explanation: "Because password managers bind credentials to exact domain names, they will not autofill on lookalike domains."
  },
  {
    question: "5. You accidentally clicked a suspicious link and entered your password on a fake login page. What should you do first?",
    options: [
      "Ignore it and hope nothing happens",
      "Reply to the sender asking if the email was real",
      "Immediately change your password from a clean device, enable MFA, and report it to IT",
      "Turn down your screen brightness"
    ],
    answer: 2,
    explanation: "Changing compromised credentials immediately and reporting the incident helps security teams block the attack for others."
  }
];

let currentQuestion = 0;
let score = 0;

const questionCounterEl = document.getElementById("question-counter");
const scoreTrackerEl = document.getElementById("score-tracker");
const quizQuestionEl = document.getElementById("quiz-question");
const quizOptionsEl = document.getElementById("quiz-options");
const quizFeedbackEl = document.getElementById("quiz-feedback");
const nextQuestionBtn = document.getElementById("next-question-btn");
const quizContainerEl = document.getElementById("quiz-container");
const quizResultEl = document.getElementById("quiz-result");
const finalScoreEl = document.getElementById("final-score");
const resultMessageEl = document.getElementById("result-message");
const restartQuizBtn = document.getElementById("restart-quiz-btn");

function loadQuestion() {
  const current = quizData[currentQuestion];
  questionCounterEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
  scoreTrackerEl.textContent = `Score: ${score}`;
  quizQuestionEl.textContent = current.question;
  quizFeedbackEl.textContent = "";
  nextQuestionBtn.classList.add("hidden");
  quizOptionsEl.innerHTML = "";

  current.options.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.textContent = optionText;
    button.addEventListener("click", () => selectAnswer(index, button));
    quizOptionsEl.appendChild(button);
  });
}

function selectAnswer(selectedIndex, selectedButton) {
  const current = quizData[currentQuestion];
  const allButtons = quizOptionsEl.querySelectorAll(".option-btn");

  allButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === current.answer) {
      btn.classList.add("correct");
    }
  });

  if (selectedIndex === current.answer) {
    score++;
    scoreTrackerEl.textContent = `Score: ${score}`;
    quizFeedbackEl.style.color = "#4ade80";
    quizFeedbackEl.textContent = `Correct! ${current.explanation}`;
  } else {
    selectedButton.classList.add("wrong");
    quizFeedbackEl.style.color = "#f87171";
    quizFeedbackEl.textContent = `Not quite. ${current.explanation}`;
  }

  nextQuestionBtn.classList.remove("hidden");
}

nextQuestionBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  quizContainerEl.classList.add("hidden");
  quizResultEl.classList.remove("hidden");
  finalScoreEl.textContent = `You scored ${score} out of ${quizData.length}`;

  if (score === quizData.length) {
    resultMessageEl.textContent = "Outstanding! You spotted every phishing indicator and defense best practice.";
  } else if (score >= 3) {
    resultMessageEl.textContent = "Good job! Review the Core Concepts and Real-World Examples tabs to sharpen your instincts further.";
  } else {
    resultMessageEl.textContent = "Keep practicing! Review the red flags in tabs 1–3 and retake the assessment.";
  }
}

restartQuizBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  quizResultEl.classList.add("hidden");
  quizContainerEl.classList.remove("hidden");
  loadQuestion();
});

loadQuestion();