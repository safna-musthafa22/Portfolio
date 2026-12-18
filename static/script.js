document.addEventListener("DOMContentLoaded", () => {
  // Typing animation
  const typingElement = document.getElementById("typing");
  const phrases = [
    "Java Full Stack Developer",
    "Web Developer",
    "Python Programmer",
  ];

  if (typingElement) {
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
      const currentPhrase = phrases[phraseIndex];

      typingElement.textContent = currentPhrase.substring(0, charIndex);

      if (!deleting) {
        charIndex++;

        if (charIndex > currentPhrase.length) {
          deleting = true;
          setTimeout(typeEffect, 1300);
          return;
        }
      } else {
        charIndex--;

        if (charIndex < 0) {
          deleting = false;
          charIndex = 0;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }

      setTimeout(typeEffect, deleting ? 45 : 90);
    }

    typeEffect();
  }

  // Theme toggle
  const themeBtn = document.getElementById("theme-toggle");

  if (themeBtn) {
    themeBtn.onclick = function () {
      document.body.classList.toggle("light-mode");

      const isLight = document.body.classList.contains("light-mode");
      themeBtn.textContent = isLight ? "☀️" : "🌙";
    };
  }

  // Back to top
  const topBtn = document.getElementById("topBtn");

  if (topBtn) {
    window.addEventListener("scroll", () => {
      topBtn.style.display = window.scrollY > 300 ? "block" : "none";
    });

    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Animate skill bars when the skills section enters view
  const skillsSection = document.getElementById("skills");

  if (skillsSection && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            skillsSection.querySelectorAll(".progress-bar").forEach((bar) => {
              bar.style.animationPlayState = "running";
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 },
    );

    observer.observe(skillsSection);
  }
});
