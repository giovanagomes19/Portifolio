// Dark Mode Controller
const initDarkMode = () => {
    const theme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    
    const toggle = document.querySelector('.switch input');
    if (toggle) {
        toggle.checked = theme === 'light';
        toggle.addEventListener('change', toggleTheme);
    }
};

const toggleTheme = (e) => {
    const theme = e.target.checked ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', initDarkMode);