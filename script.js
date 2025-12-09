// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Intersection Observer for Animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // Stop observing after revealing
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('section, .project-card, .blog-card').forEach(el => {
  el.classList.add('hidden');
  observer.observe(el);
});

// Theme Toggling with Accessibility and Persistence
const toggleButton = document.getElementById('theme-toggle');
if (toggleButton) {
  // Check for existing theme in localStorage and apply it
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme === 'dark') {
    document.body.classList.add('dark');
    toggleButton.setAttribute('aria-pressed', 'true');
  } else {
    toggleButton.setAttribute('aria-pressed', 'false');
  }

  toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDarkMode = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    toggleButton.setAttribute('aria-pressed', isDarkMode ? 'true' : 'false');
    toggleButton.style.boxShadow = "0 0 20px var(--primary-color)";
    setTimeout(() => { toggleButton.style.boxShadow = ""; }, 500);
  });
}

// Back-to-Top Button with Safety Check
const backToTop = document.getElementById('back-to-top');
if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.style.display = "block";
    } else {
      backToTop.style.display = "none";
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
