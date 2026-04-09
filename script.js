// Scroll-spy: highlight nav link for the section currently in view
const sections = document.querySelectorAll('main section[id]');
const navBtns = document.querySelectorAll('.nav-btn');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navBtns.forEach(btn => btn.classList.remove('active'));
      const active = document.querySelector(`.nav-btn[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, {
  rootMargin: `-${getComputedStyle(document.documentElement).getPropertyValue('--header-h').trim()} 0px -60% 0px`
});

sections.forEach(s => observer.observe(s));

// Smooth scroll on nav click + close mobile menu
navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

// Contact dropdown
const contactBtn = document.getElementById('contact-btn');
const contactDropdown = document.getElementById('contact-dropdown');

contactBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  contactDropdown.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (!contactBtn.contains(e.target)) {
    contactDropdown.classList.remove('open');
  }
});

// Mobile hamburger menu
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  nav.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
    nav.classList.remove('open');
  }
});
