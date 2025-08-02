document.addEventListener("DOMContentLoaded", function () {
  const floatingIcons = document.querySelector(".floating-icons");
  const icons = ["📚", "✏️", "🧮", "🧪", "🔭", "📝", "📖", "📐", "⚛️", "🧠"];

  for (let i = 0; i < 15; i++) {
    const icon = document.createElement("div");
    icon.className = "floating-icon";
    icon.textContent = icons[Math.floor(Math.random() * icons.length)];
    icon.style.left = `${Math.random() * 100}%`;
    icon.style.top = `${Math.random() * 100}%`;
    icon.style.animationDelay = `${Math.random() * 10}s`;
    icon.style.animationDuration = `${10 + Math.random() * 20}s`;
    floatingIcons.appendChild(icon);
  }

  // Add click animation to grid items
  const gridItems = document.querySelectorAll(".grid-item");
  gridItems.forEach((item) => {
    item.addEventListener("click", function () {
      this.style.transform = "scale(0.95)";
      setTimeout(() => {
        this.style.transform = "translateY(-10px)";
      }, 200);
    });
  });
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
