const strEle = document.getElementById("str");
const stpEle = document.getElementById("stp");
const rstEle = document.getElementById("rst");
const timerEle = document.getElementById("timer");

let interval;
let timeleft = 1500;

function updateTimer() {
  let minutes = Math.floor(timeleft / 60);
  let seconds = timeleft % 60;
  let formattedTime = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  timerEle.innerHTML = formattedTime;
}

function startTimer() {
  interval = setInterval(() => {
    timeleft--;
    updateTimer();
    if (timeleft === 0) {
      clearInterval(interval);
      alert("Time is Up!");
      timeleft = 1500;
      updateTimer();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(interval);
}

function resetTimer() {
  clearInterval(interval);
  timeleft = 1500;
  updateTimer();
}

strEle.addEventListener("click", startTimer);
stpEle.addEventListener("click", stopTimer);
rstEle.addEventListener("click", resetTimer);
