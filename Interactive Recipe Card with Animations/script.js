let currentStep = 0;
let steps;
let timerInterval;

// Toggle visibility of sections
function toggleSection(id) {
  const section = document.getElementById(id);
  section.classList.toggle("hidden");
}

// Start Cooking
function startCooking() {
  steps = document.querySelectorAll("#steps li");
  currentStep = 0;
  document.getElementById("nextBtn").disabled = false;
  highlightStep();
  startTimer(45 * 60); // 45 minutes
}

// Highlight next step
function nextStep() {
  if (currentStep < steps.length - 1) {
    steps[currentStep].style.background = "none";
    currentStep++;
    highlightStep();
  } else {
    alert("All steps completed! 🎉");
    document.getElementById("nextBtn").disabled = true;
  }
}

// Highlight the current step and update progress bar
function highlightStep() {
  steps[currentStep].style.background = "#ffe6e1";
  let progress = ((currentStep + 1) / steps.length) * 100;
  document.getElementById("progress-bar").style.width = progress + "%";
}

// Timer Function
function startTimer(duration) {
  let timer = duration, minutes, seconds;
  clearInterval(timerInterval);
  timerInterval = setInterval(function () {
    minutes = parseInt(timer / 60, 10);
    seconds = parseInt(timer % 60, 10);
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;
    document.getElementById("timer").textContent = "⏳ Time Left: " + minutes + ":" + seconds;
    if (--timer < 0) {
      clearInterval(timerInterval);
      document.getElementById("timer").textContent = "✅ Time’s up!";
    }
  }, 1000);
}