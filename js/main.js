
import { renderSidebar } from "../components/sidebar.js";
import { renderHeader } from "../components/header.js";
import { initializePageAnimations } from "./animations.js";

function initializeApp() {

    renderSidebar();
    renderHeader();

    // Initialize Lucide icons
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

initializeApp();
document.addEventListener(
    "DOMContentLoaded",
    initializePageAnimations,
    { once: true }
);