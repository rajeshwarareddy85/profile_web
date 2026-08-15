// Reveal sections as they enter the viewport
const revealTargets = document.querySelectorAll('.section, .hero');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });
revealTargets.forEach((el) => revealObserver.observe(el));

// Pipeline nav: mark current stage active, prior stages as "passed"
const stages = Array.from(document.querySelectorAll('.stage'));
const sections = stages.map((s) => document.querySelector(s.getAttribute('href')));

const setStageState = (activeIndex) => {
    stages.forEach((stage, i) => {
        stage.classList.remove('is-active', 'is-passed');
        if (i < activeIndex) stage.classList.add('is-passed');
        if (i === activeIndex) stage.classList.add('is-active');
    });
};

const stageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const idx = sections.indexOf(entry.target);
            if (idx !== -1) setStageState(idx);
        }
    });
}, { threshold: 0.4, rootMargin: '-15% 0px -55% 0px' });

sections.forEach((sec) => { if (sec) stageObserver.observe(sec); });