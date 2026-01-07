// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Filter functionality for stories, novels, animations
function setupFilters() {
  const filterTabs = document.querySelectorAll('.tab');
  const cards = document.querySelectorAll('.card, .novel-card, .animation-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs
      filterTabs.forEach(t => t.classList.remove('active'));
      // Add active class to clicked tab
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      cards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// Initialize filters if on a page with filters
if (document.querySelector('.filter-tabs')) {
  setupFilters();
}

// Floating orbs animation (for hero section)
function createFloatingOrbs() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  for (let i = 0; i < 5; i++) {
    const orb = document.createElement('div');
    orb.className = 'floating-orb';
    orb.style.left = Math.random() * 100 + '%';
    orb.style.animationDelay = Math.random() * 5 + 's';
    orb.style.animationDuration = (Math.random() * 10 + 10) + 's';
    hero.appendChild(orb);
  }
}

// Add CSS for floating orbs
const orbStyle = document.createElement('style');
orbStyle.textContent = `
  .floating-orb {
    position: absolute;
    width: 20px;
    height: 20px;
    background: radial-gradient(circle, rgba(201, 162, 39, 0.6), rgba(155, 135, 245, 0.4));
    border-radius: 50%;
    animation: float 15s infinite linear;
    pointer-events: none;
  }

  @keyframes float {
    0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
  }
`;
document.head.appendChild(orbStyle);

// Initialize floating orbs on page load
window.addEventListener('load', createFloatingOrbs);