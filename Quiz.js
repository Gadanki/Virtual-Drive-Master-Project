let currentQuestionIndex = 0;
let score = 0;
let selectedLevel = "";
let answeredQuestions = {};

let questions = {};
fetch("questions.json")
  .then((response) => response.json())
  .then((data) => {
    questions = data;
  })
  .catch((error) => {
    console.error("Error loading questions:", error);
  });


// -------------------- START QUIZ --------------------
function startQuiz(level) {
  selectedLevel = level;
  currentQuestionIndex = 0;
  score = 0;
  answeredQuestions = {};

  document.getElementById("quiz-section").style.display = "none";
  document.getElementById("results-container").style.display = "none";
  document.getElementById("quiz-container").style.display = "block";

  loadQuestion();
}

// -------------------- LOAD QUESTION --------------------
function loadQuestion() {
  const questionData = questions[selectedLevel][currentQuestionIndex];
  const container = document.getElementById("questions-container");

  // Build options
  let optionsHtml = questionData.options
    .map(
      (option) => `
      <div class="option-card" onclick="selectOption('${option}')">
        ${option}
      </div>
    `
    )
    .join("");

  // Display question
  container.innerHTML = `
    ${questionData.image ? `<img src="${questionData.image}" alt="Question Image">` : ""}
    <p>${questionData.question}</p>
    <div class="quiz-options">${optionsHtml}</div>
  `;

  updateProgress();

  // Handle prev button visibility
  document.getElementById("prev-btn").style.display =
    currentQuestionIndex === 0 ? "none" : "inline-block";

  // Change next button text
  document.getElementById("next-btn").textContent =
    currentQuestionIndex === questions[selectedLevel].length - 1
      ? "Finish Quiz"
      : "Next Question";
}

// -------------------- SELECT OPTION --------------------
function selectOption(option) {
  const options = document.querySelectorAll(".option-card");
  options.forEach((el) => el.classList.remove("selected"));

  const chosen = [...options].find((el) => el.textContent.trim() === option);
  if (chosen) chosen.classList.add("selected");
}

// -------------------- NEXT QUESTION --------------------
document.getElementById("next-btn").addEventListener("click", () => {
  const selected = document.querySelector(".option-card.selected");
  if (!selected) {
    alert("Please select an answer before proceeding.");
    return;
  }

  const answer = selected.textContent.trim();
  const correctAnswer = questions[selectedLevel][currentQuestionIndex].answer;

  if (!answeredQuestions[currentQuestionIndex]) {
    answeredQuestions[currentQuestionIndex] = {
      selectedAnswer: answer,
      isCorrect: answer === correctAnswer,
    };
    if (answer === correctAnswer) score++;
  }

  // highlight correctness
  const options = document.querySelectorAll(".option-card");
  options.forEach((opt) => {
    if (opt.textContent.trim() === correctAnswer) {
      opt.classList.add("correct");
    } else if (opt.classList.contains("selected")) {
      opt.classList.add("incorrect");
    }
  });

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions[selectedLevel].length) {
      loadQuestion();
    } else {
      finishQuiz();
    }
  }, 800);
});

// -------------------- PREVIOUS QUESTION --------------------
function prevQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    loadQuestion();
  }
}

// -------------------- FINISH QUIZ --------------------
function finishQuiz() {
  document.getElementById("quiz-container").style.display = "none";
  const resultContainer = document.getElementById("results-container");
  resultContainer.style.display = "block";

  const total = questions[selectedLevel].length;
  const percentage = (score / total) * 100;
  let message = "";
  let badge = "";

  if (selectedLevel === "beginner") {
    message =
      percentage > 80
        ? "Great job! Proceed to the Intermediate level!"
        : "Review the Beginner lessons to improve.";
    badge =
      percentage > 80
        ? `<img src="Images/Bronze_badge.jpg" alt="Bronze Badge">`
        : `<a href="Beginner_Lessons/Beginner.html"><button>Go to Beginner Lessons</button></a>`;
  } else if (selectedLevel === "intermediate") {
    message =
      percentage > 80
        ? "Well done! Try the Advanced level next!"
        : "You need more practice at the Intermediate level.";
    badge =
      percentage > 80
        ? `<img src="Images/Silver_badge.jpg" alt="Silver Badge">`
        : `<a href="Intermediate_Lessons/Intermediate.html"><button>Go to Intermediate Lessons</button></a>`;
  } else if (selectedLevel === "advanced") {
    message =
      percentage > 80
        ? "Congratulations! You mastered the Advanced level!"
        : "Keep practicing to improve your advanced skills.";
    badge =
      percentage > 80
        ? `<img src="Images/Gold_badge.jpg" alt="Gold Badge">`
        : `<a href="Advanced_Lessons/Advanced.html"><button>Go to Advanced Lessons</button></a>`;
  }

  resultContainer.innerHTML = `
    <h2>Quiz Completed!</h2>
    <p>Your score: ${score}/${total} (${percentage.toFixed(2)}%)</p>
    <p>${message}</p>
    ${badge}
    <div style="margin-top:20px;">
      <button onclick="startQuiz('${selectedLevel}')">Retake Quiz</button>
      <button onclick="location.reload()">Back to Levels</button>
    </div>
  `;
}

// -------------------- PROGRESS BAR --------------------
function updateProgress() {
  const total = questions[selectedLevel].length;
  const progressText = document.getElementById("progress-text");
  const progressFill = document.querySelector(".progress-fill");

  progressText.textContent = `Question ${currentQuestionIndex + 1} of ${total}`;
  progressFill.style.width = `${((currentQuestionIndex + 1) / total) * 100}%`;
}
