// This script can be used for more advanced interactive elements in the future.
// For now, the visual effects are handled purely by CSS.
// Example: Add a simple console log to confirm script is loaded.
console.log("Galactic Gateway script loaded.");

// You could add dynamic effects here, e.g., a subtle parallax or particle effect.
// For instance, a simple mouse-move effect:
document.addEventListener('mousemove', (e) => {
    const body = document.body;
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;

    // Apply a subtle background shift based on mouse position
    body.style.backgroundPosition = `${x * 10}px ${y * 10}px`;
});

// Theme toggle functionality
const themeToggle = document.getElementById('theme-toggle');
const moonIcon = document.getElementById('moon-icon');
const sunIcon = document.getElementById('sun-icon');
const body = document.body;

// Function to set theme
function setTheme(theme) {
    body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
        moonIcon.style.display = 'block';
        sunIcon.style.display = 'none';
    } else {
        moonIcon.style.display = 'none';
        sunIcon.style.display = 'block';
    }
}

// Check for saved theme preference on load
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    setTheme(savedTheme);
} else {
    // Default to dark theme if no preference is saved
    setTheme('dark');
}

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
});