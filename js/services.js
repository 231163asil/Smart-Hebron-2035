
import { cityModules } from "../data/mock-data.js";


// Create a service card
function createServiceCard(module) {

    return `
        <article class="service-card">

            <div class="service-top">

                <div class="service-icon">
                    <i data-lucide="${module.icon}"></i>
                </div>

                <span class="service-status ${module.status}">
                    ${module.status}
                </span>

            </div>

            <h2>${module.name}</h2>

            <p class="service-description">
                ${module.description}
            </p>

            <div class="service-details">

                <div class="detail-row">
                    <span>Total Agents</span>
                    <strong>${module.totalAgents}</strong>
                </div>

                <div class="detail-row">
                    <span>Active Agents</span>
                    <strong>${module.activeAgents}</strong>
                </div>

                <div class="detail-row">
                    <span>Workflow</span>
                    <strong>
                        ${module.workflowActive ? "Active" : "Idle"}
                    </strong>
                </div>

            </div>

            ${createModuleButton(module)}

        </article>
    `;
}


// Create module access button
function createModuleButton(module) {

    if (!module.appUrl) {

        return `
            <button class="service-button" disabled>
                Pending Integration
                <i data-lucide="lock"></i>
            </button>
        `;
    }

    return `
        <a class="service-button" href="${module.appUrl}">
            Open Module
            <i data-lucide="arrow-right"></i>
        </a>
    `;
}


// Render all services
function renderServices() {

    const container =
        document.getElementById("services-grid");

    container.innerHTML = cityModules
        .map(createServiceCard)
        .join("");
}


// Initialize services page
function initializeServices() {

    renderServices();

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

initializeServices();
