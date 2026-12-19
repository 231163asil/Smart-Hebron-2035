
// Hebron hero slides

const slides = [
    {
        image: "assets/images/hebron-gate.jpeg",
        tag: "INNOVATION & TECHNOLOGY",
        title: "Smart Hebron 2035",
        description: "A connected city. A smarter future.",
        position: "center 45%"
    },
    {
        image: "assets/images/hebron-heritage.jpeg",
        tag: "IDENTITY & HERITAGE",
        title: "Rooted in History",
        description: "Preserving our heritage, building our future.",
        position: "center 40%"
    },
    {
        image: "assets/images/hebron-old-city.png",
        tag: "COMMUNITY & PROGRESS",
        title: "A City for Everyone",
        description: "Intelligent services inspired by everyday life.",
        position: "center 45%"
    }
];

let currentSlide = 0;
let slideTimer;
let isPlaying = true;

const slideDelay = 7000;
const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// Create hero content

function renderHero() {

    const container =
        document.getElementById("hero-slides");

    container.innerHTML = slides.map((slide, index) => `
        <article class="hero-slide"
                 aria-hidden="${index !== 0}"
                 style="
                    background-image: url('${slide.image}');
                    background-position: ${slide.position};
                 ">

            <div class="hero-overlay"></div>

            <div class="hero-decoration"></div>

            <div class="hero-content">

                <span class="hero-tag">
                    ${slide.tag}
                </span>

                <h2>${slide.title}</h2>

                <p>${slide.description}</p>

            </div>

        </article>
    `).join("");

    renderDots();
}


// Create slide indicators

function renderDots() {

    const container =
        document.getElementById("hero-dots");

    container.innerHTML = slides.map((slide, index) => `
        <button class="hero-dot"
                data-index="${index}"
                aria-label="Show slide ${index + 1}">
        </button>
    `).join("");

    container.querySelectorAll(".hero-dot")
        .forEach(button => {

            button.addEventListener("click", () => {

                showSlide(Number(button.dataset.index));
                startAutoPlay();

            });

        });
}


// Display selected slide

function showSlide(index) {

    currentSlide =
        (index + slides.length) % slides.length;

    const heroSlides =
        document.querySelectorAll(".hero-slide");

    const dots =
        document.querySelectorAll(".hero-dot");

    heroSlides.forEach((slide, i) => {

        const isActive = i === currentSlide;

        slide.classList.toggle("active", isActive);
        slide.setAttribute("aria-hidden", !isActive);

    });

    dots.forEach((dot, i) => {

        const isActive = i === currentSlide;

        dot.classList.toggle("active", isActive);
        dot.setAttribute("aria-pressed", isActive);

    });
}


// Automatic slideshow

function startAutoPlay() {

    clearInterval(slideTimer);

    if (!isPlaying) return;

    slideTimer = setInterval(() => {

        showSlide(currentSlide + 1);

    }, slideDelay);
}


// Pause or resume slideshow

function toggleAutoPlay() {

    isPlaying = !isPlaying;

    updatePlaybackButton();
    startAutoPlay();
}


function updatePlaybackButton() {

    const button =
        document.getElementById("hero-toggle");

    button.innerHTML = `
        <i data-lucide="${isPlaying ? "pause" : "play"}"></i>
    `;

    button.setAttribute(
        "aria-label",
        isPlaying ? "Pause slideshow" : "Play slideshow"
    );

    if (window.lucide) {
        window.lucide.createIcons();
    }
}


// Register slider controls

function registerHeroEvents() {

    document.getElementById("hero-prev")
        .addEventListener("click", () => {

            showSlide(currentSlide - 1);
            startAutoPlay();

        });

    document.getElementById("hero-next")
        .addEventListener("click", () => {

            showSlide(currentSlide + 1);
            startAutoPlay();

        });

    document.getElementById("hero-toggle")
        .addEventListener("click", toggleAutoPlay);
}


// Initialize hero slider

function initializeHero() {

    renderHero();
    showSlide(0);
    registerHeroEvents();

    if (reducedMotion) {
        isPlaying = false;
    }

    updatePlaybackButton();
    startAutoPlay();
}

initializeHero();
