// Solo el Easter Egg
let sequence = "";
document.addEventListener("keydown", e => {
  sequence += e.key.toLowerCase();
  if (sequence.includes("cr7")) {
    const egg = document.getElementById("easter-egg");
    egg.classList.add("active");
    const vid = egg.querySelector("video");
    vid.currentTime = 0;
    vid.play();
    sequence = "";
  }
  if (sequence.length > 3) sequence = sequence.slice(-3);
});

// Cerrar al hacer clic fuera del video
document.getElementById("easter-egg").addEventListener("click", e => {
  if (e.target.id === "easter-egg") {
    document.getElementById("easter-egg").classList.remove("active");
    const vid = document.querySelector("#easter-egg video");
    vid.pause();
  }
});
