// --- Theme Toggle Logic ---
const themeCheckbox = document.getElementById('theme-checkbox');
const htmlEl = document.documentElement;

/**
 * Toggles the 'dark' class on the root <html> element and re-initializes particles.
 * @param {boolean} isChecked - The current state of the theme checkbox.
 */
const toggleTheme = (isChecked) => {
    const currentTheme = isChecked ? 'dark' : 'light';
    htmlEl.classList.toggle('dark', isChecked);
    localStorage.setItem('theme', currentTheme);
    
    // Re-initialize particles with a slight delay to allow theme colors to apply
    setTimeout(() => initParticles(currentTheme), 50);
};


// --- Particles.js Initialization Function ---
/**
 * Initializes particles.js with a configuration based on the current theme.
 * @param {string} theme - The current theme ('light' or 'dark').
 */
function initParticles(theme) {
    // Destroy the previous instance to prevent multiple canvases
    if (window.pJSDom && window.pJSDom.length > 0) {
        window.pJSDom[0].pJS.fn.vendors.destroypJS();
        window.pJSDom = [];
    }

    const isDark = theme === 'dark';
    
    // Get colors from CSS variables for the current theme
    const style = getComputedStyle(document.documentElement);
    const particleColor = style.getPropertyValue('--particle-color').trim();
    const lineColor = style.getPropertyValue('--particle-line-color').trim();

    particlesJS("particles-js", {
        "particles": {
            "number": { "value": isDark ? 60 : 80, "density": { "enable": true, "value_area": 800 }},
            "color": { "value": particleColor },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.6, "random": true, "anim": { "enable": true, "speed": 0.8, "opacity_min": 0.1, "sync": false } },
            "size": { "value": 3, "random": true, "anim": { "enable": false } },
            "line_linked": { "enable": true, "distance": 150, "color": lineColor, "opacity": isDark ? 0.2 : 0.4, "width": 1 },
            "move": { "enable": true, "speed": 2, "direction": "none", "random": true, "straight": false, "out_mode": "out", "bounce": false }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" }, "resize": true },
            "modes": { "grab": { "distance": 140, "line_opacity": isDark ? 0.3 : 1 }, "push": { "particles_nb": 4 } }
        },
        "retina_detect": true
    });
}


// --- Page Load Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Check for a saved theme preference or use system preference.
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const isDarkMode = savedTheme ? savedTheme === 'dark' : prefersDark;

    // Set the initial state of the checkbox and apply the theme.
    themeCheckbox.checked = isDarkMode;
    htmlEl.classList.toggle('dark', isDarkMode);
    
    // Initial particle setup
    initParticles(isDarkMode ? 'dark' : 'light');

    // --- Event Listener ---
    themeCheckbox.addEventListener('change', (e) => {
        toggleTheme(e.target.checked);
    });
});
