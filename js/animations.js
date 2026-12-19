
const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// Show the opening animation

function showCityIntro() {

    const intro = document.getElementById("city-intro");

    if (!intro || reducedMotion) return 0;

    try {

        if (sessionStorage.getItem("hebronIntroSeen")) {
            return 0;
        }

        sessionStorage.setItem("hebronIntroSeen", "true");

    } catch (error) {
        // Continue if storage is unavailable
    }

    intro.hidden = false;

   setTimeout(() => {
    intro.hidden = true;
}, 4000);

return 4000;
}


// Animate dashboard numbers

function animateCounter(element) {

    if (reducedMotion) return;

    const originalValue = element.textContent.trim();

    const match = originalValue.match(/^(\d+)(.*)$/);

    if (!match) return;

    const target = Number(match[1]);
    const suffix = match[2];

    const duration = 1200;
    const startTime = performance.now();

    element.textContent = `0${suffix}`;

    function updateCounter(currentTime) {

        const progress = Math.min(
            (currentTime - startTime) / duration,
            1
        );

        const easedProgress =
            1 - Math.pow(1 - progress, 3);

        const currentValue = Math.round(
            target * easedProgress
        );

        element.textContent =
            `${currentValue}${suffix}`;

        if (progress < 1) {

            requestAnimationFrame(updateCounter);

        } else {

            element.textContent = originalValue;

        }
    }

    requestAnimationFrame(updateCounter);
}


// Reveal elements while scrolling

function initializeScrollReveal() {

    const elements = document.querySelectorAll(`
        .stat-card,
        .module-card,
        .service-card,
        .dashboard-panel,
        .network-stat,
        .network-panel,
        .ecosystem-workspace,
        .agent-details,
        .communication-panel
    `);


    function revealElement(element) {

        element.classList.add("motion-visible");

        const counter =
            element.querySelector(".stat-value");

        if (counter) {

            animateCounter(counter);

        }
    }


    if (!("IntersectionObserver" in window)) {

        elements.forEach(revealElement);

        return;
    }


    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            revealElement(entry.target);

            observer.unobserve(entry.target);

        });

    }, {
        threshold: 0.1
    });


    // Staggered cards

    elements.forEach(element => {

        const siblings = Array.from(
            element.parentElement.children
        );

        const index = siblings.indexOf(element);

        const delay = Math.min(index, 4) * 120;

        element.style.setProperty(
            "--motion-delay",
            `${delay}ms`
        );

        element.classList.add("motion-reveal");

        observer.observe(element);

    });
}


// Initialize all platform animations

export function initializePageAnimations() {

    if (reducedMotion) return;

    const introDuration = showCityIntro();

    setTimeout(() => {

        const mainArea =
            document.querySelector(".main-area");

        if (mainArea) {

            mainArea.classList.add("motion-page-enter");

        }

        initializeScrollReveal();

    }, introDuration);
}
