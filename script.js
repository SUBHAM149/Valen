// Elements
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const card = document.getElementById("card");
const heartsContainer = document.getElementById("hearts");
const nameInput = document.getElementById("nameInput");

// 🎵 Romantic background music (works on click)
let music;
const musicURL = "/Project/11. Proposal Project/beautiful-cello-165240.mp3";

// 💌 No button moves randomly
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 250 - 125;
  const y = Math.random() * 250 - 125;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// 💖 Yes button click
yesBtn.addEventListener("click", () => {
  const name = nameInput.value.trim() || "My Love";

  // Start romantic music
  if (!music) {
    music = new Audio(musicURL);
    music.loop = true;
    music.volume = 0.7;
  }
  music.play().catch(err => console.log("Music error:", err));

  // Clear card and start typing message
  card.innerHTML = `<h1 id="typedMessage"></h1><div id="heartsContainer"></div>`;
  typeMessage(`Yaaay! 💕\n${name}, you just made me the happiest person 💍\nI promise to love you forever ❤️`, "typedMessage", 50);

  // Create floating hearts and confetti
  createHearts();
  setTimeout(() => createConfetti(), 500);
});

// 💌 Auto-typing function
function typeMessage(message, elementId, speed) {
  const el = document.getElementById(elementId);
  let i = 0;
  const interval = setInterval(() => {
    el.innerHTML += message.charAt(i);
    i++;
    if (i >= message.length) clearInterval(interval);
  }, speed);
}

// ❤️ Floating hearts
function createHearts() {
  for (let i = 0; i < 40; i++) {
    const heart = document.createElement("span");
    heart.innerHTML = "❤️";
    heart.style.position = "absolute";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-20px";
    heart.style.fontSize = (10 + Math.random() * 20) + "px";
    heart.style.animation = `floatUp ${3 + Math.random() * 3}s linear infinite`;
    heartsContainer.appendChild(heart);
  }
}

// 🎆 Confetti effect
function createConfetti() {
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");
    confetti.style.position = "absolute";
    confetti.style.width = confetti.style.height = Math.random() * 8 + 5 + "px";
    confetti.style.background = getRandomColor();
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.top = Math.random() * window.innerHeight + "px";
    confetti.style.opacity = Math.random();
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    confetti.style.animation = `fall ${2 + Math.random() * 3}s linear forwards`;
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 4000);
  }
}

// window.onload = () => {
//   const music = document.getElementById("music");
//   music.volume = 0.4; // soft romantic sound 💕
//   music.play().catch(() => {
//     console.log("Autoplay blocked, user interaction needed");
//   });
// };

document.getElementById("yesBtn").addEventListener("click", () => {
  const music = document.getElementById("music");
  music.volume = 0.5;
  music.play();
});



// Random color for confetti
function getRandomColor() {
  const colors = ["#ff2f6d","#ff758c","#ffd1dc","#ff9a9e","#fff"];
  return colors[Math.floor(Math.random() * colors.length)];
}

// CSS animations added dynamically
const style = document.createElement("style");
style.innerHTML = `
@keyframes floatUp {
  0% { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-600px) scale(1.5); opacity: 0; }
}
@keyframes fall {
  0% { transform: translateY(0) rotate(0deg); opacity:1; }
  100% { transform: translateY(800px) rotate(360deg); opacity:0; }
}`;
document.head.appendChild(style);