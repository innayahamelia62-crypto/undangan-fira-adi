// Ambil nama tamu dari URL
const params = new URLSearchParams(window.location.search);
const nama = params.get("kpd");
if (nama) {
  document.getElementById("nama-tamu").innerText = nama.replace(/\+/g, " ");
}

// Buka undangan
function bukaUndangan() {
  document.querySelector(".cover").style.display = "none";
  document.getElementById("content").style.display = "block";
  document.getElementById("musik").play();
}

// Countdown
const targetDate = new Date("2024-07-23T08:00:00").getTime();
setInterval(() => {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff > 0) {
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);

    document.getElementById("countdown").innerHTML =
      `${d} Hari ${h} Jam ${m} Menit`;
  }
}, 1000);

// Save calendar
function saveCalendar() {
  alert("Fitur kalender siap dihubungkan Google Calendar");
}
