
import {
    agents,
    agentConnections
} from "../../data/agents-data.js";

import { cityModules } from "../../data/mock-data.js";


// Get connected agents

function getConnectedAgents(agentId) {

    return agentConnections

        .filter(connection =>

            connection.source === agentId ||
            connection.target === agentId

        )

        .map(connection => {

            const connectedId =
                connection.source === agentId

                    ? connection.target
                    : connection.source;

            const connectedAgent = agents.find(
                agent => agent.id === connectedId
            );

            if (!connectedAgent) return null;

            return {
                ...connectedAgent,
                connectionType: connection.type
            };

        })

        .filter(Boolean);
}


// Render connected agents

function renderConnections(agentId) {

    const connectedAgents =
        getConnectedAgents(agentId);

    if (connectedAgents.length === 0) {

        return "<p>No connected agents.</p>";

    }

    return connectedAgents.map(agent => `

        <div class="connected-agent">

            <i data-lucide="network"></i>

            <div>

                <strong>
                    ${agent.name}
                </strong>

                <small>
                    ${agent.connectionType}
                </small>

            </div>

        </div>

    `).join("");
}


// Show selected agent information

export function showAgentInspector(node) {

    const inspector =
        document.getElementById("agent-inspector");

    const content =
        document.getElementById("inspector-content");

    const agent = agents.find(
        item => item.id === node.id
    );

    if (!agent) return;


    const module = cityModules.find(
        item => item.id === agent.moduleId
    );

    const connections =
        getConnectedAgents(agent.id);


    content.innerHTML = `

        <div class="inspector-profile">

            <div class="inspector-avatar"
                 style="background-color: ${node.color}">

                <i data-lucide="bot"></i>

            </div>

            <h3>${agent.name}</h3>

            <span class="inspector-status ${agent.status}">

                <span class="inspector-status-dot"></span>

                ${agent.status}

            </span>

        </div>


        <div class="inspector-section">

            <h4>Agent Information</h4>

            <div class="inspector-field">

                <label>Agent ID</label>

                <p>${agent.id}</p>

            </div>

            <div class="inspector-field">

                <label>Domain</label>

                <p>${module?.name || agent.moduleId}</p>

            </div>

            <div class="inspector-field">

                <label>Role</label>

                <p>${agent.role}</p>

            </div>

            <div class="inspector-field">

                <label>Responsibility</label>

                <p>${agent.name}</p>

            </div>

        </div>


        <div class="inspector-section">

            <h4>Execution Status</h4>

            <div class="inspector-field">

                <label>Current Task</label>

                <p>No live task data available</p>

            </div>

            <div class="inspector-field">

                <label>Data Source</label>

                <p>Simulation Mode</p>

            </div>

        </div>


        <div class="inspector-section">

            <h4>
                Connected Agents (${connections.length})
            </h4>

            ${renderConnections(agent.id)}

        </div>

    `;


    inspector.hidden = false;


    if (window.lucide) {
        window.lucide.createIcons();
    }
}


// Close inspector

export function closeAgentInspector() {

    const inspector =
        document.getElementById("agent-inspector");

    inspector.hidden = true;
}
