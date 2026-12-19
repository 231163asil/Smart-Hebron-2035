
import {
    cityModules,
    cityEvents,
    agentActivities,
    cityPerformance
} from "../data/mock-data.js";

// Calculate dashboard statistics
function getStatistics() {

    const totalAgents = cityModules.reduce(
        (total, module) => total + module.totalAgents, 0
    );

    const activeAgents = cityModules.reduce(
        (total, module) => total + module.activeAgents, 0
    );

    const activeWorkflows = cityModules.filter(
        module => module.workflowActive
    ).length;

    const activeEvents = cityEvents.filter(
        event => event.status === "active"
    ).length;

    return [
        {
            label: "City Modules",
            value: cityModules.length,
            icon: "layers",
            description: "Connected domains"
        },
        {
            label: "AI Agents",
            value: totalAgents,
            icon: "bot",
            description: `${activeAgents} active agents`
        },
        {
            label: "Active Events",
            value: activeEvents,
            icon: "activity",
            description: "Current city events"
        },
        {
            label: "Active Workflows",
            value: `${activeWorkflows} / ${cityModules.length}`,
            icon: "workflow",
            description: "Independent workflows"
        }
    ];
}


// Render overview statistics
function renderStatistics() {

    const container = document.getElementById("stats-grid");

    const statistics = getStatistics();

    container.innerHTML = statistics.map(stat => `
        <article class="stat-card">

            <div class="stat-top">
                <span>${stat.label}</span>

                <div class="stat-icon">
                    <i data-lucide="${stat.icon}"></i>
                </div>
            </div>

            <h2 class="stat-value">
                ${stat.value}
            </h2>

            <p>${stat.description}</p>

        </article>
    `).join("");
}


// Render city modules
function renderModules() {

    const container = document.getElementById("modules-grid");

    container.innerHTML = cityModules.slice(0, 4).map(module => `
        <a class="module-card"
        href="pages/services.html?module=${module.id}">

            <div class="module-top">

                <div class="module-icon">
                    <i data-lucide="${module.icon}"></i>
                </div>

                <span class="module-status ${module.status}">
                    ${module.status}
                </span>

            </div>

            <h3>${module.name}</h3>

            <div class="module-info">
                <span>Active Agents</span>

                <span>
                    ${module.activeAgents} / ${module.totalAgents}
                </span>
            </div>

            <div class="agent-progress">
                <div class="agent-progress-fill"
                     style="width: ${
                         module.activeAgents /
                         module.totalAgents * 100
                     }%">
                </div>
            </div>

           <div class="module-card-link">
           </div>

        </a>
    `).join("");
}


// Find module by ID
function getModule(moduleId) {

    return cityModules.find(
        module => module.id === moduleId
    );
}


// Render agent activities
function renderActivities() {

    const container =
        document.getElementById("activity-list");

    container.innerHTML = agentActivities.map(activity => {

        const module = getModule(activity.moduleId);

        return `
            <div class="activity-item">

                <div class="activity-icon">
                    <i data-lucide="${module.icon}"></i>
                </div>

                <div class="activity-content">
                    <h4>${activity.agent}</h4>
                    <p>${activity.action}</p>
                </div>

                <span class="activity-time">
                    ${activity.time}
                </span>

            </div>
        `;

    }).join("");
}


// Render recent events
function renderEvents() {

    const container =
        document.getElementById("events-table-body");

    container.innerHTML = cityEvents.map(event => {

        const module = getModule(event.moduleId);

        return `
            <tr>

                <td>${event.id}</td>

                <td>${event.title}</td>

                <td>${module.name}</td>

                <td>
                    <span class="module-status ${event.severity}">
                        ${event.severity}
                    </span>
                </td>

                <td>${event.status}</td>

                <td>${event.time}</td>

            </tr>
        `;

    }).join("");
}


// Render performance chart
function renderPerformanceChart() {

    const canvas =
        document.getElementById("performance-chart");

    if (!window.Chart) {
        console.error("Chart.js is not loaded");
        return;
    }

    new window.Chart(canvas, {

        type: "line",

        data: {
            labels: cityPerformance.labels,

            datasets: [
                {
                    label: "Education resource utilization",
                    data: cityPerformance.education,
                    borderColor: "#2f6078",
                    tension: 0.3
                },
                {
                    label: "Water demand",
                    data: cityPerformance.water,
                    borderColor: "#5f7f73",
                    tension: 0.3
                },
                {
                    label: "Traffic load",
                    data: cityPerformance.traffic,
                    borderColor: "#b78a13",
                    tension: 0.3
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    labels: {
                        color: "#526b76"
                    }
                }
            },

            scales: {
                x: {
                    ticks: {
                        color: "#94a3b8"
                    },
                    grid: {
                        color: "#c9d8df"
                    }
                },

                y: {
                    min: 0,
                    max: 100,

                    ticks: {
                        color: "#94a3b8",
                        callback: value => value + "%"
                    },

                    grid: {
                        color: "#c9d8df"
                    }
                }
            }
        }
    });
}



// Initialize dashboard
function initializeDashboard() {

    renderStatistics();
    renderModules();
    renderActivities();
    renderEvents();
    renderPerformanceChart();

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

initializeDashboard();

