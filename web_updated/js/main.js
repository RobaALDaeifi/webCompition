// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const scrollProgressBar = document.getElementById('scrollProgressBar');

// Theme Toggle
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update toggle button text
    themeToggle.textContent = newTheme === 'dark' ? '🌞' : '🌓';
}

// Initialize theme from localStorage
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '🌞' : '🌓';
}

// Mobile Menu Toggle
function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Scroll Progress Bar
function updateScrollProgress() {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    const scrollPercentage = (scrollTop / documentHeight) * 100;
    scrollProgressBar.style.width = scrollPercentage + '%';
}

// Close mobile menu when clicking on a link
function closeMenuOnLinkClick() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    closeMenuOnLinkClick();
    
    themeToggle.addEventListener('click', toggleTheme);
    hamburger.addEventListener('click', toggleMenu);
    window.addEventListener('scroll', updateScrollProgress);
});
document.getElementById("dark-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("darkMode", document.body.classList.contains("dark-mode"));
});

// Load preference
if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark-mode");
}




