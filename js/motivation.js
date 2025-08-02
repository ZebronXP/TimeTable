document.addEventListener("DOMContentLoaded", function () {
  // Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
      themeToggle.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
    } else {
      themeToggle.innerHTML = '<i class="fas fa-moon"></i> Dark Mode';
    }
  });

  // Breathing Exercise Animation
  const breathingCircle = document.getElementById("breathingCircle");
  let breatheText = ["Breathe In", "Hold", "Breathe Out", "Hold"];
  let counter = 0;

  setInterval(() => {
    breathingCircle.textContent = breatheText[counter % 4];
    counter++;
  }, 4000);

  // Study Break Timer
  const timerDisplay = document.getElementById("timerDisplay");
  const startTimer = document.getElementById("startTimer");
  const resetTimer = document.getElementById("resetTimer");
  let timerInterval;
  let timeLeft = 300; // 5 minutes in seconds

  function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  }

  startTimer.addEventListener("click", () => {
    if (startTimer.textContent.includes("Start")) {
      startTimer.innerHTML = '<i class="fas fa-pause"></i> Pause';
      timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
          clearInterval(timerInterval);
          alert("Time's up! Take a short break.");
          startTimer.innerHTML = '<i class="fas fa-play"></i> Start';
          timeLeft = 300;
          updateTimerDisplay();
        }
      }, 1000);
    } else {
      startTimer.innerHTML = '<i class="fas fa-play"></i> Start';
      clearInterval(timerInterval);
    }
  });

  resetTimer.addEventListener("click", () => {
    clearInterval(timerInterval);
    timeLeft = 300;
    updateTimerDisplay();
    startTimer.innerHTML = '<i class="fas fa-play"></i> Start';
  });

  // Motivational Quotes
  const quotes = [
    {
      quote: "The secret of getting ahead is getting started.",
      author: "Mark Twain"
    },
    {
      quote: "Don't watch the clock; do what it does. Keep going.",
      author: "Sam Levenson"
    },
    {
      quote:
        "Success is no accident. It is hard work, perseverance, learning, studying, sacrifice and most of all, love of what you are doing.",
      author: "Pelé"
    },
    {
      quote: "The expert in anything was once a beginner.",
      author: "Helen Hayes"
    }
  ];

  const quotesContainer = document.getElementById("quotesContainer");
  let quoteIndex = 0;

  function rotateQuotes() {
    quotesContainer.style.animation = "none";
    void quotesContainer.offsetWidth; // Trigger reflow
    quotesContainer.style.animation = "fadeIn 2s ease";

    quotesContainer.innerHTML = `
                    <p class="quote">"${quotes[quoteIndex].quote}"</p>
                    <p class="author">— ${quotes[quoteIndex].author}</p>
                `;

    quoteIndex = (quoteIndex + 1) % quotes.length;
  }

  // Rotate quotes every 10 seconds
  setInterval(rotateQuotes, 10000);
  rotateQuotes(); // Initial quote
});
// Mobile menu toggle
const mobileMenu = document.getElementById("mobile-menu");
const navLinks = document.getElementById("nav-links");

mobileMenu.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// Close menu when clicking a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    navLinks.classList.remove("active");
  });
});
