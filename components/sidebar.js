
// Main navigation links
const navigationItems = [
    {
        name: "Dashboard",
        path: "index.html",
        icon: "layout-dashboard"
    },
    {
        name: "Services",
        path: "pages/services.html",
        icon: "layers"
    },
    {
        name: "Agent Network",
        path: "pages/ecosystem.html",
        icon: "network"
    },
    {
        name: "City Map",
        path: "pages/map.html",
        icon: "map"
    }
];

// Render sidebar component
export function renderSidebar() {

    const sidebar = document.getElementById("sidebar");

    if (!sidebar) return;

    const currentPage = window.location.pathname;

    const navigationLinks = navigationItems.map(item => {

        const pageUrl = new URL(
            "../" + item.path,
            import.meta.url
        );

        const isActive =
            currentPage === pageUrl.pathname ||
            (item.path === "index.html" &&
             currentPage === pageUrl.pathname.replace("index.html", ""));

        return `
            <a href="${pageUrl.href}"
               class="nav-link ${isActive ? "active" : ""}">

                <i data-lucide="${item.icon}"></i>

                <span>${item.name}</span>

            </a>
        `;

    }).join("");

    sidebar.innerHTML = `
        <div class="brand">

            <div class="brand-icon">
                <i data-lucide="building-2"></i>
            </div>

            <div class="brand-text">
                <h2>SMART HEBRON</h2>
                <span>2035</span>
            </div>

        </div>


        <nav class="navigation">
            ${navigationLinks}
        </nav>

    `;
}
