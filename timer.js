(() => {
    "use strict";

    const timerCard = document.getElementById("timer-card");
    const timerDisplay = document.getElementById("timer-display");
    const timerStatus = document.getElementById("timer-status");
    const minutesInput = document.getElementById("timer-minutes");
    const startButton = document.getElementById("start-btn");
    const pauseButton = document.getElementById("pause-btn");
    const resetButton = document.getElementById("reset-btn");


    if (
        !timerCard || !timerDisplay || !timerStatus || !minutesInput
        || !startButton || !pauseButton || !resetButton
    ) {
        console.error("Study timer could not start: one or more HTML elements are missing.");
        return;
    }

    const MIN_MINUTES = 1;
    const MAX_MINUTES = 180;

    let remainingSeconds = getSelectedMinutes() * 60;
    let intervalId = null;
    let isRunning = false;

    function getSelectedMinutes() {
        const value = Number(minutesInput.value);

        if (!Number.isFinite(value) || !Number.isInteger(value)) {
            return 25;
        }

        return Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, value));
    }

    function formatTime(totalSeconds) {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;

        return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }

    function renderTime() {
        timerDisplay.textContent = formatTime(remainingSeconds);
        document.title = `${formatTime(remainingSeconds)} | StudyFlow`;
    }

    function setTimerStyle(state) {
        timerCard.classList.remove("is-running", "is-paused", "is-complete");
        if (state) timerCard.classList.add(state);
    }

    function updateButtons() {
        startButton.disabled = isRunning;
        pauseButton.disabled = !isRunning;
        minutesInput.disabled = isRunning;
    }

    function stopInterval() {
        if (intervalId !== null) {
            window.clearInterval(intervalId);
            intervalId = null;
        }
    }

    function finishTimer() {
        stopInterval();
        isRunning = false;
        remainingSeconds = 0;
        renderTime();
        timerStatus.textContent = "Session complete! Great work.";
        setTimerStyle("is-complete");
        updateButtons();
    }

    function tick() {
        if (remainingSeconds > 0) {
            remainingSeconds -= 1;
            renderTime();
        }

        if (remainingSeconds <= 0) {
            finishTimer();
        }
    }

    function startTimer() {
        if (isRunning) return;

        if (remainingSeconds <= 0) {
            remainingSeconds = getSelectedMinutes() * 60;
            renderTime();
        }

        isRunning = true;
        timerStatus.textContent = "Focus time. You've got this!";
        setTimerStyle("is-running");
        updateButtons();

        intervalId = window.setInterval(tick, 1000);
    }

    function pauseTimer() {
        if (!isRunning) return;

        stopInterval();
        isRunning = false;
        timerStatus.textContent = "Paused. Press Start when you're ready.";
        setTimerStyle("is-paused");
        updateButtons();
    }

    function resetTimer() {
        stopInterval();
        isRunning = false;
        remainingSeconds = getSelectedMinutes() * 60;
        renderTime();
        timerStatus.textContent = "Timer reset. Ready for a new session.";
        setTimerStyle("");
        updateButtons();
    }

    minutesInput.addEventListener("change", () => {
        const selectedMinutes = getSelectedMinutes();
        minutesInput.value = String(selectedMinutes);

        if (!isRunning) {
            remainingSeconds = selectedMinutes * 60;
            renderTime();
            timerStatus.textContent = "Custom study time selected.";
            setTimerStyle("");
        }
    });

    startButton.addEventListener("click", startTimer);
    pauseButton.addEventListener("click", pauseTimer);
    resetButton.addEventListener("click", resetTimer);

    renderTime();
    updateButtons();
})();
