const giftBtn = document.getElementById("giftBtn");
const surprise = document.getElementById("surprise");
const music = document.getElementById("music");

giftBtn.addEventListener("click", () => {

  surprise.classList.remove("hidden");

  giftBtn.style.display = "none";

  document.body.style.background =
    "linear-gradient(to bottom, #000428, #004e92)";

  if (music) {
    music.currentTime = 9;

    music.play().catch(() => {
    console.log("Music blocked");
    });
  }

  startFireworks();

});

function startFireworks() {

  const duration = 10000;

  const end = Date.now() + duration;

  const interval = setInterval(() => {

    if (Date.now() > end) {
      clearInterval(interval);
      return;
    }

    confetti({
      particleCount: 150,
      spread: 180,
      startVelocity: 60,
      origin: {
        x: Math.random(),
        y: Math.random() - 0.2
      }
    });

  }, 400);

}