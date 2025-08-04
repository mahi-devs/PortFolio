// JS Animation Observer for fade-in
const fadeEls = document.querySelectorAll('.fade');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => observer.observe(el));

// Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  success.classList.remove('hidden');
  success.classList.add('animate-bounce');
  form.reset();

  setTimeout(() => {
    success.classList.add('hidden');
    success.classList.remove('animate-bounce');
  }, 3000);
});