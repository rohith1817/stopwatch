function showTab(tab) {
  document.querySelectorAll(".tab-content").forEach(div => div.classList.add("hidden"));
  document.getElementById(tab).classList.remove("hidden");

  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
}

let stopwatchInterval;
let stopwatchSeconds = 0;

function formatTime(sec) {
  const hrs = String(Math.floor(sec / 3600)).padStart(2, "0");
  const mins = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
  const secs = String(sec % 60).padStart(2, "0");
  return `${hrs}:${mins}:${secs}`;
}

function updateStopwatch() {
  document.getElementById("stopwatch-display").innerText = formatTime(stopwatchSeconds);
}

function startStopwatch() {
  if (!stopwatchInterval) {
    stopwatchInterval = setInterval(() => {
      stopwatchSeconds++;
      updateStopwatch();
    }, 1000);
  }
}

function pauseStopwatch() {
  clearInterval(stopwatchInterval);
  stopwatchInterval = null;
}

function resetStopwatch() {
  clearInterval(stopwatchInterval);
  stopwatchInterval = null;
  stopwatchSeconds = 0;
  updateStopwatch();
}

let timerInterval;
let timerSeconds = 0;

function updateTimer() {
  const mins = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
  const secs = String(timerSeconds % 60).padStart(2, "0");
  document.getElementById("timer-display").innerText = `${mins}:${secs}`;
}

function startTimer() {
  const minsInput = parseInt(document.getElementById("minutes").value) || 0;
  const secsInput = parseInt(document.getElementById("seconds").value) || 0;

  if (timerSeconds === 0) {
    timerSeconds = minsInput * 60 + secsInput;
  }

  if (timerSeconds <= 0) {
    alert("Please enter a valid time!");
    return;
  }

  if (!timerInterval) {
    timerInterval = setInterval(() => {
      if (timerSeconds > 0) {
        timerSeconds--;
        updateTimer();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        alert("⏰ Time's up!");
      }
    }, 1000);
  }
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = 0;
  updateTimer();
  document.getElementById("minutes").value = "";
  document.getElementById("seconds").value = "";
}
