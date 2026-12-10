const text = "Java Full Stack Developer";
let index = 0;

function typeEffect() {
  if (index < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100);
  }
}

window.onload = function () {
  // Start typing animation
  typeEffect();

  // Theme Toggle
  const themeBtn = document.getElementById("theme-toggle");

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      document.body.classList.toggle("light-mode");

      if (document.body.classList.contains("light-mode")) {
        themeBtn.innerHTML = "☀️";
      } else {
        themeBtn.innerHTML = "🌙";
      }
    });
  }

  // Back to Top Button

  const topBtn = document.getElementById("topBtn");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      topBtn.style.display = "block";
    } else {
      topBtn.style.display = "none";
    }
  });

  topBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // // Preloader

  // window.addEventListener("load", function () {
  //   const loader = document.getElementById("preloader");

  //   if (loader) {
  //     loader.style.display = "none";
  //   }
  // });
};
