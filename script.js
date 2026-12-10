// ==========================================================
//  script.js  (loaded by index.html)
//  1. Mobile hamburger menu
//  2. Highlight the nav link of the section on screen
//  3. Skill bars fill when visible
//  4. Footer year
//  5. Hero typing animation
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
const sections = document.querySelectorAll('.hero, .section');
const navItems = document.querySelectorAll('.nav-links a');

function updateActive() {
    let current = 'home';
    sections.forEach(s => {
        if (s.id && window.scrollY >= s.offsetTop - 80) current = s.id;
    });
    // the last section is short, so at the very bottom highlight Contact
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = 'contact';
    navItems.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
    // keep the address bar (#about, #skills ...) in sync, so a refresh stays on this page
    const wanted = current === 'home' ? location.pathname + location.search : '#' + current;
    if (current !== (location.hash.slice(1) || 'home')) history.replaceState(null, '', wanted);
}
window.addEventListener('scroll', updateActive);

// On refresh: return to the exact spot you were at (no smooth scrolling)
history.scrollRestoration = 'manual';

// remember the position just before the page is left or refreshed
window.addEventListener('pagehide', () => {
    try { sessionStorage.setItem('scrollY', window.scrollY); } catch (e) { /* storage blocked */ }
});

let savedY = null;
try {
    const nav = performance.getEntriesByType('navigation')[0];
    if (nav && nav.type === 'reload') savedY = sessionStorage.getItem('scrollY');
} catch (e) { /* storage blocked */ }

function restorePosition() {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    let y = null;
    if (savedY !== null) y = Number(savedY);                       // refresh: same spot
    else if (target) y = Math.max(0, target.offsetTop - 60);       // shared #link: that section
    if (y !== null) {
        const html = document.documentElement;
        html.style.scrollBehavior = 'auto';
        window.scrollTo(0, y);
        html.style.scrollBehavior = '';
    }
    updateActive();
}
restorePosition();
window.addEventListener('load', restorePosition);   // once more after images / fonts load

// 3. Skill bars: they start at 0% (see .js rule in style.css) and fill on first view
const skillsSection = document.getElementById('skills');
if (skillsSection) {
    if ('IntersectionObserver' in window) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    skillsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        skillsObserver.observe(skillsSection);
    } else {
        skillsSection.classList.add('in-view');   // no observer support: just show the values
    }
}

// 4. Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 5. Hero typing animation — types each title, holds it, deletes it, moves on
const typingEl = document.getElementById('typing-text');
const roles = [
    'AI/ML Student',
    'I Learn by Building',
    'ML Web App Builder',
    'Learning Frontend Development',
    'Future AI Engineer',
    'Future Full Stack Developer'
];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typingEl) {
    if (prefersReducedMotion) {
        typingEl.textContent = roles[0];   // no motion: keep the first title, cursor stops blinking
    } else {
        const TYPE_SPEED = 70;    // ms per character while typing
        const DELETE_SPEED = 35;  // ms per character while deleting
        const HOLD_FULL = 1500;   // ms the full word stays on screen
        const HOLD_EMPTY = 400;   // ms of empty line before the next word

        let roleIndex = 0;
        let charIndex = roles[0].length;   // the HTML already renders the first word in full
        let deleting = true;

        function tick() {
            const word = roles[roleIndex];

            if (deleting) {
                charIndex--;
                typingEl.textContent = word.slice(0, charIndex);
                if (charIndex === 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    setTimeout(tick, HOLD_EMPTY);
                    return;
                }
                setTimeout(tick, DELETE_SPEED);
            } else {
                const next = roles[roleIndex];
                charIndex++;
                typingEl.textContent = next.slice(0, charIndex);
                if (charIndex === next.length) {
                    deleting = true;
                    setTimeout(tick, HOLD_FULL);
                    return;
                }
                setTimeout(tick, TYPE_SPEED);
            }
        }

        setTimeout(tick, HOLD_FULL);   // start by deleting the word already on screen
    }
}

// 6. Back to top button: shown only near the end of the page
const toTop = document.getElementById('to-top');
if (toTop) {
    const toggleToTop = () => {
        const nearEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 150;
        toTop.classList.toggle('show', nearEnd && window.scrollY > 0);
    };
    window.addEventListener('scroll', toggleToTop);
    window.addEventListener('resize', toggleToTop);
    window.addEventListener('load', toggleToTop);
    toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));   // smooth, via CSS scroll-behavior
    toggleToTop();
}
