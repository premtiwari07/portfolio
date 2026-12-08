// ==========================================================
//  script.js  (loaded by index.html)
//  1. Mobile hamburger menu
//  2. Highlight the nav link of the section on screen
//  3. Skill bars fill when visible
//  4. Footer year
// ==========================================================


// 1. Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
});
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
    });
});

// 2. Active link while scrolling
const sections = document.querySelectorAll('.page, footer');
const navItems = document.querySelectorAll('.nav-links a');

function updateActive() {
    let current = 'home';
    sections.forEach(s => {
        if (s.id && window.scrollY >= s.offsetTop - 80) current = s.id;
    });
    navItems.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
    // keep the address bar (#about, #skills ...) in sync, so a refresh stays on this page
    const wanted = current === 'home' ? location.pathname + location.search : '#' + current;
    if (current !== (location.hash.slice(1) || 'home')) history.replaceState(null, '', wanted);
}
window.addEventListener('scroll', updateActive);

// On refresh: jump straight back to the section from the address bar (no smooth scrolling)
history.scrollRestoration = 'manual';
function restorePosition() {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) {
        const html = document.documentElement;
        html.style.scrollBehavior = 'auto';
        window.scrollTo(0, Math.max(0, target.offsetTop - 60));   // 60px = navbar height
        html.style.scrollBehavior = '';
    }
    updateActive();
}
restorePosition();
window.addEventListener('load', restorePosition);   // once more after images / fonts load

// 4. Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
