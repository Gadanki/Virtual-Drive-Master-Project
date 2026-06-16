const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5 
});

const fadeInElements = document.querySelectorAll('.hero-section h1, .hero-section p, .hero-section button, .hero-section img, .second-section h1, .second-section p, .second-section image, .second-section ul li, .second-section h2');

fadeInElements.forEach(element => {
    element.classList.add('fade-in'); 
    observer.observe(element); 
});

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const menu = document.querySelector(".menu");

  hamburger.addEventListener("click", () => {
    menu.classList.toggle("show");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  if (window.innerWidth <= 768) {
    alert("⚠️ Virtual driving lessons are only supported on desktop/laptop devices.");
  }
});