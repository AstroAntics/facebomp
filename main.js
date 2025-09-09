// =======================
// FaceBomp Game Script
// =======================

// Grab DOM elements
const startBtn = document.getElementById("start-btn");
const scoreDisplay = document.getElementById("score-display");
const timerDisplay = document.getElementById("timer-display");
const finalMessage = document.getElementById("final-message");
const faces = document.querySelectorAll(".face");

// Game state variables
let score = 0;
let timeLeft = 30;
let gameInterval;     // interval for showing faces
let timerInterval;    // interval for countdown
let gameActive = false;

// ----------------------
// Utility functions
// ----------------------

// Show a random face briefly
function showRandomFace() {
  // Pick a random face from the list
  const randomFace = faces[Math.floor(Math.random() * faces.length)];

  // Add the "visible" class to make it appear
  randomFace.classList.add("visible");

  // Hide it again after 1 second
  setTimeout(() => {
    randomFace.classList.remove("visible");
  }, 1000);
}

// Start the countdown timer
function startTimer() {
  timeLeft = 30; // reset timer
  timerDisplay.textContent = `Time: ${timeLeft}`;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `Time: ${timeLeft}`;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

// End the game
function endGame() {
  clearInterval(gameInterval);
  clearInterval(timerInterval);
  gameActive = false;

  // Hide any remaining visible faces
  faces.forEach(face => face.classList.remove("visible"));

  // Show final message
  let message;
  if (score === 0) {
    message = "Better luck next time! Did you blink?";
  } else if (score < 5) {
    message = `Score: ${score}. You’re warming up!`;
  } else if (score < 10) {
    message = `Score: ${score}. Nice reflexes!`;
  } else {
    message = `Score: ${score}. FaceBomp champion! 🏆`;
  }

  finalMessage.textContent = message;
}

// Reset game state
function resetGame() {
  score = 0;
  scoreDisplay.textContent = "Score: 0";
  finalMessage.textContent = "";
  timeLeft = 30;
  timerDisplay.textContent = `Time: ${timeLeft}`;
}

// ----------------------
// Event listeners
// ----------------------

// Clicking a face increases score (only if game is active)
faces.forEach(face => {
  face.addEventListener("click", () => {
    if (gameActive && face.classList.contains("visible")) {
      score++;
      scoreDisplay.textContent = `Score: ${score}`;

      // Immediately hide the face once clicked
      face.classList.remove("visible");
    }
  });
});

// Start button logic
startBtn.addEventListener("click", () => {
  if (gameActive) return; // ignore if game is already running

  resetGame();
  gameActive = true;

  // Start timer
  startTimer();

  // Show random faces at random intervals
  gameInterval = setInterval(() => {
    showRandomFace();
  }, 800); // every 800ms, a new face appears
});
