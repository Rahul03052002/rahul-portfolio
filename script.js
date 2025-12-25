const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15
  }
);

fadeElements.forEach(el => observer.observe(el));

// THEME TOGGLE
const themeToggleButton = document.getElementById("themeToggle");

themeToggleButton.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggleButton.textContent =
    document.body.classList.contains("light") ? "☀️" : "🌙";
});
