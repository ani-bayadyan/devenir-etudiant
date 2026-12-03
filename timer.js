const minutesInput = document.getElementById("minutes-input");
const setTimeBtn = document.getElementById("set-time-btn");
const timerDisplay = document.getElementById("timer-display");
const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");

let defaultSeconds = 25 * 60;
let remainingSeconds = defaultSeconds;
let timerInterval = null;

function updateDisplay() {
const mins = Math.floor(remainingSeconds / 60);
const secs = remainingSeconds % 60;
timerDisplay.textContent = ${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")};
}

setTimeBtn.addEventListener("click", () => {
const mins = parseInt(minutesInput.value, 10);
if (mins > 0) {
clearInterval(timerInterval);
timerInterval = null;
defaultSeconds = mins * 60;
remainingSeconds = defaultSeconds;
updateDisplay();
}
});

startBtn.addEventListener("click", () => {
if (timerInterval !== null) return;
timerInterval = setInterval(() => {
if (remainingSeconds > 0) {
remainingSeconds--;
updateDisplay();
} else {
clearInterval(timerInterval);
timerInterval = null;
alert("Study session complete! Take a break.");
}
}, 1000);
});

pauseBtn.addEventListener("click", () => {
clearInterval(timerInterval);
timerInterval = null;
});

resetBtn.addEventListener("click", () => {
clearInterval(timerInterval);
timerInterval = null;
remainingSeconds = defaultSeconds;
updateDisplay();
});

updateDisplay();