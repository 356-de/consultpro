// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile Menu Toggle
const menuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  // Simple inline toggle for demonstration
  if (navLinks.style.display === 'flex') {
    navLinks.style.display = 'none';
  } else {
    navLinks.style.display = 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '100%';
    navLinks.style.left = '0';
    navLinks.style.width = '100%';
    navLinks.style.background = 'rgba(255, 255, 255, 0.95)';
    navLinks.style.padding = '2rem 0';
    navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.05)';
    navLinks.style.gap = '1.5rem';
  }
});

// Scroll Reveal Animations Using IntersectionObserver
const revealElements = document.querySelectorAll('.reveal');

const revealOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) {
      return;
    } else {
      entry.target.classList.add('active');
      
      // If the target contains counters, trigger them
      if (entry.target.classList.contains('crm-showcase-ui') || entry.target.classList.contains('about-visual')) {
        startCounters(entry.target);
      }
      
      observer.unobserve(entry.target);
    }
  });
}, revealOptions);

revealElements.forEach(el => {
  revealOnScroll.observe(el);
});

// Number Counter Animation
function startCounters(parent) {
  const counters = parent.querySelectorAll('.counter');
  const speed = 200; // The lower the slower

  counters.forEach(counter => {
    const animate = () => {
      const value = +counter.getAttribute('data-target');
      const data = +counter.innerText.replace(/,/g, '');
      
      const time = value / speed;
      if (data < value) {
        counter.innerText = Math.ceil(data + time).toLocaleString();
        setTimeout(animate, 20);
      } else {
        counter.innerText = value.toLocaleString();
      }
    }
    animate();
  });
}

// Check if counters are visible on initial load
document.addEventListener('DOMContentLoaded', () => {
  // Trigger any immediately visible elements
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight) {
      el.classList.add('active');
      if (el.classList.contains('crm-showcase-ui') || el.classList.contains('about-visual')) {
        startCounters(el);
      }
    }
  });
});
