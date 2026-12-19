
// Render header component
export function renderHeader() {

    const header = document.getElementById("header");

    if (!header) return;

    header.innerHTML = `
        <div class="header-title">
            <h2>Smart City Control Center</h2>
            <p>Hebron 2035</p>
        </div>

        <div class="header-actions">

            <div class="system-status">
                <span class="status-dot"></span>
                <span>Demo Mode</span>
            </div>

            <div class="header-divider"></div>

            <div class="user-avatar">
                <i data-lucide="user-round"></i>
            </div>

        </div>
    `;
}
