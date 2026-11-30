
/* =========================
   DIGITAL CLOCK
========================= */

function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    const ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;

    const format = (num) =>
        String(num).padStart(2, "0");

    document.getElementById("clock").textContent =
        `${format(hours)}:${format(minutes)}:${format(seconds)}`;

    document.getElementById("ampm").textContent = ampm;

    document.getElementById("date").textContent =
        now.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

updateClock();
setInterval(updateClock, 1000);


/* =========================
   STOPWATCH
========================= */

let stopwatchInterval = null;
let startTime = 0;
let elapsedTime = 0;
let running = false;
let lapCount = 0;

const stopwatchDisplay =
    document.getElementById("stopwatch");

function formatStopwatch(time) {

    let totalCentiseconds = Math.floor(time / 10);

    let centiseconds = totalCentiseconds % 100;

    let totalSeconds = Math.floor(totalCentiseconds / 100);

    let seconds = totalSeconds % 60;

    let totalMinutes = Math.floor(totalSeconds / 60);

    let minutes = totalMinutes % 60;

    let hours = Math.floor(totalMinutes / 60);

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(centiseconds).padStart(2, "0")
    );
}

function updateStopwatch() {

    elapsedTime = Date.now() - startTime;

    stopwatchDisplay.textContent =
        formatStopwatch(elapsedTime);
}

// Start Stopwatch
document.getElementById("startBtn").addEventListener("click", function() {

    if (running) return;

    running = true;

    startTime = Date.now() - elapsedTime;

    stopwatchInterval = setInterval(updateStopwatch, 10);

});

// Pause Stopwatch
document.getElementById("pauseBtn").addEventListener("click", function() {

    if (!running) return;

    running = false;

    clearInterval(stopwatchInterval);

    updateStopwatch();
});

// Reset Stopwatch
document.getElementById("resetBtn").addEventListener("click", function() {

    running = false;

    clearInterval(stopwatchInterval);

    elapsedTime = 0;
    lapCount = 0;

    stopwatchDisplay.textContent = "00:00:00.00";

    document.getElementById("lapList").innerHTML =
        "<li>No laps recorded.</li>";

});

// Lap Function
document.getElementById("lapBtn").addEventListener("click", function() {

    if (!running) return;

    lapCount++;

    const lapList = document.getElementById("lapList");

    if (lapCount === 1) {
        lapList.innerHTML = "";
    }

    const li = document.createElement("li");

    const lapName = document.createElement("span");
    lapName.textContent = `Lap ${lapCount}`;

    const lapTime = document.createElement("strong");
    lapTime.textContent = formatStopwatch(elapsedTime);

    li.append(lapName, lapTime);

    lapList.prepend(li);

});


/* =========================
   COUNTDOWN TIMER
========================= */

let timerInterval = null;
let remainingTime = 0;
let timerEndTime = 0;
let timerRunning = false;

const timerDisplay =
    document.getElementById("timerDisplay");

function formatTimer(totalSeconds) {

    const hours = Math.floor(totalSeconds / 3600);

    const minutes =
        Math.floor((totalSeconds % 3600) / 60);

    const seconds = totalSeconds % 60;

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0")
    );
}

function updateTimerDisplay() {
    timerDisplay.textContent = formatTimer(remainingTime);
}

function updateCountdown() {

    remainingTime = Math.max(
        0,
        Math.ceil((timerEndTime - Date.now()) / 1000)
    );

    updateTimerDisplay();

    if (remainingTime <= 0) {

        clearInterval(timerInterval);

        timerRunning = false;

        alert("⏰ Time is up!");

    }
}

// Start Timer
document.getElementById("timerStart").addEventListener("click", function() {

    if (timerRunning) return;

    if (remainingTime <= 0) {

        const hours = Number(document.getElementById("hours").value);
        const minutes = Number(document.getElementById("minutes").value);
        const seconds = Number(document.getElementById("seconds").value);

        if (
            !Number.isInteger(hours) ||
            !Number.isInteger(minutes) ||
            !Number.isInteger(seconds) ||
            hours < 0 || hours > 99 ||
            minutes < 0 || minutes > 59 ||
            seconds < 0 || seconds > 59
        ) {
            alert("Please enter valid timer values.");
            return;
        }

        remainingTime =
            hours * 3600 +
            minutes * 60 +
            seconds;

        if (remainingTime <= 0) {
            alert("Please set a timer greater than zero.");
            return;
        }
    }

    timerRunning = true;

    timerEndTime = Date.now() + remainingTime * 1000;

    updateCountdown();

    timerInterval = setInterval(updateCountdown, 200);
});

// Pause Timer
document.getElementById("timerPause").addEventListener("click", function() {

    if (!timerRunning) return;

    updateCountdown();

    clearInterval(timerInterval);

    timerRunning = false;

});

// Reset Timer
document.getElementById("timerReset").addEventListener("click", function() {

    clearInterval(timerInterval);

    timerRunning = false;

    remainingTime = 0;

    timerDisplay.textContent = "00:00:00";

});
