const EVENT_ISO = "2026-05-24T12:30:00+02:00";
const eventTime = new Date(EVENT_ISO).getTime();

const els = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  celebration: document.getElementById("celebration"),
  poster: document.querySelector(".poster"),
};

function pad(n) {
  return String(n).padStart(2, "0");
}

function tick() {
  const diff = eventTime - Date.now();

  if (diff <= 0) {
    els.poster.classList.add("is-finished");
    els.celebration.hidden = false;
    clearInterval(timer);
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  els.days.textContent = days;
  els.hours.textContent = pad(hours);
  els.minutes.textContent = pad(minutes);
  els.seconds.textContent = pad(seconds);
}

tick();
const timer = setInterval(tick, 1000);
