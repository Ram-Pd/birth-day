const questions = [
  "Do you know how special you are? 🌸",
  "Wanna see some magic? ✨",
  "Can I tell you something sweet? 🍫",
  "Are you ready for your surprise? 🎁"
];

let index = 0;
const questionEl = document.getElementById('question');
const buttonsEl = document.getElementById('buttons');
const messageEl = document.getElementById('message');
const music = document.getElementById('bg-music');
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');

// 💫 Move the "No" button randomly when hovered
noBtn.addEventListener('mouseenter', () => {
  const x = Math.random() * (window.innerWidth - noBtn.clientWidth);
  const y = Math.random() * (window.innerHeight - noBtn.clientHeight);
  noBtn.style.position = 'absolute';
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

// 💖 When user clicks "Yes" or "No"
function nextQuestion(answer) {
  if (index < questions.length - 1) {
    index++;
    questionEl.textContent = questions[index];
  } else {
    showFinalMessage();
  }
}

// 🎂 Show final birthday message
function showFinalMessage() {
  // Hide question + buttons
  questionEl.classList.add('hidden');
  buttonsEl.classList.add('hidden');

  // Show final message
  messageEl.classList.remove('hidden');
  messageEl.textContent = "🎂 Happy Birthday Ankita! 🎈 You make everyone’s life brighter. 💖";

  // Confetti + music fade-in
  createConfetti();
  fadeInMusic(music);
}

// 🎵 Fade in music smoothly
function fadeInMusic(audio, duration = 3000) {
  audio.volume = 0;
  audio.play();
  const step = 0.05;
  const interval = duration / (1 / step);
  const fade = setInterval(() => {
    if (audio.volume < 1) {
      audio.volume = Math.min(audio.volume + step, 1);
    } else {
      clearInterval(fade);
    }
  }, interval);
}

// 🎊 Create smooth falling confetti
function createConfetti() {
  for (let i = 0; i < 100; i++) {
    const conf = document.createElement('div');
    conf.classList.add('confetti');
    conf.style.left = Math.random() * 100 + "vw";
    conf.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 70%)`;
    conf.style.animationDuration = 3 + Math.random() * 3 + "s";
    document.body.appendChild(conf);
    setTimeout(() => conf.remove(), 6000);
  }
}
