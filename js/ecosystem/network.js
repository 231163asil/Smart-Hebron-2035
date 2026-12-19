import { cityModules } from "../../data/mock-data.js";

import {
    agents,
    agentConnections,
    domainColors
} from "../../data/agents-data.js";

import { drawPulse } from "./animations.js";
// Domain symbols

const domainSymbols = {
    water: "💧",
    waste: "♻",
    education: "🎓",
    healthcare: "+",
    agriculture: "🌱",
    services: "▥",
    transportation: "↔",
    emergency: "!"
};


// Generate domains from shared data

const domains = cityModules.map(module => ({
    id: module.id,
    name: module.name,
    icon: domainSymbols[module.id] || "AI"
}));


// Domain colors

const colors = domains.map(
    domain => domainColors[domain.id]
);


// Create global network data

export function createGlobalData() {

    const nodes = [];

    const links = [];

    domains.forEach((domain, index) => {

        const angle =
            (index / domains.length) *
            2 * Math.PI - Math.PI / 2;

        const radius = 240;

        nodes.push({
            ...domain,
            type: "domain",
            color: colors[index],
            agentCount: 5,

            x: radius * Math.cos(angle),
            y: radius * Math.sin(angle)
        });

        

    });
    agentConnections
    .filter(connection => connection.type === "cross-domain")
    .forEach(connection => {

        const source = agents.find(
            agent => agent.id === connection.source
        );

        const target = agents.find(
            agent => agent.id === connection.target
        );

        if (source && target) {

            links.push({
                source: source.moduleId,
                target: target.moduleId,
                type: "cross-domain"
            });

        }
    });

    return { nodes, links };
}


// Create individual domain network

export function createDomainData(domainId) {

    const domainIndex = domains.findIndex(
        domain => domain.id === domainId
    );

    const domain = domains[domainIndex];

    const domainAgents = agents.filter(
        agent => agent.moduleId === domainId
    );

    const nodes = domainAgents.map((agent, index) => {

        const isCoordinator =
            agent.role === "Coordinator";

        const angle =
            index * Math.PI / 2 - Math.PI / 2;

        const radius = 175;

        const x = isCoordinator
            ? 0
            : radius * Math.cos(angle);

        const y = isCoordinator
            ? 0
            : radius * Math.sin(angle);

        return {
            ...agent,

            type: "agent",

            domainName: domain.name,

            color: colors[domainIndex],

            icon: isCoordinator ? "AI" : `A${index + 1}`,

            x: x,
            y: y
        };
    });


    const agentIds = nodes.map(agent => agent.id);


    const links = agentConnections

        .filter(connection =>

            agentIds.includes(connection.source) &&

            agentIds.includes(connection.target)

        )

        .map(connection => ({ ...connection }));


    return { nodes, links };
}



// Draw network nodes

function drawNode(node, ctx) {

   const isCity = node.type === "city";

const isAgent = node.type === "agent";

const isCoordinator =
    node.role === "Coordinator";

const radius = isCity
    ? 52
    : isAgent
        ? (isCoordinator ? 42 : 30)
        : 35;

    ctx.save();
    // Draw active agent pulse

if (isAgent) {
    drawPulse(node, ctx, radius);
}


    // Outer ring

    ctx.beginPath();

    ctx.arc(
        node.x,
        node.y,
        radius + 10,
        0,
        2 * Math.PI
    );

    ctx.strokeStyle = node.color + "55";
    ctx.lineWidth = 1.5;

    ctx.stroke();


    // Main circle

    ctx.beginPath();

    ctx.arc(
        node.x,
        node.y,
        radius,
        0,
        2 * Math.PI
    );

    ctx.fillStyle = node.color;
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;

    ctx.stroke();


    // Node content

    ctx.fillStyle = "#ffffff";

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (isCity) {

        ctx.font = "bold 12px Arial";

        ctx.fillText(
            "SMART HEBRON",
            node.x,
            node.y - 10
        );

        ctx.font = "bold 22px Arial";
        ctx.fillStyle = "#efc75c";

        ctx.fillText(
            "2035",
            node.x,
            node.y + 13
        );

    } else if (isAgent) {

    // Agent icon

    ctx.font = "bold 18px Arial";

    ctx.fillText(
        node.icon,
        node.x,
        node.y - 7
    );


    // Agent role

    ctx.font = "10px Arial";

    ctx.fillText(
        node.role,
        node.x,
        node.y + 13
    );


    // Agent name

    ctx.font = "bold 12px Arial";
    ctx.fillStyle = "#1f2e35";

    ctx.fillText(
        node.name,
        node.x,
        node.y + radius + 24
    );


    // Status indicator

    ctx.beginPath();

    ctx.arc(
        node.x + radius * 0.7,
        node.y - radius * 0.7,
        7,
        0,
        2 * Math.PI
    );

    ctx.fillStyle = node.status === "active"
        ? "#22c55e"
        : "#94a3b8";

    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;

    ctx.stroke();
}else {

        ctx.font = "24px Arial";

        ctx.fillText(
            node.icon,
            node.x,
            node.y - 6
        );

        ctx.font = "10px Arial";

        ctx.fillText(
            "5 Agents",
            node.x,
            node.y + 15
        );


        // Domain label

        ctx.font = "bold 12px Arial";
        ctx.fillStyle = "#1f2e35";

        ctx.fillText(
            node.name,
            node.x,
            node.y + radius + 25
        );

    }

    ctx.restore();
}


// Initialize the network

export function createNetwork(container) {

    const graph = new window.ForceGraph(container)

        .width(container.clientWidth)

        .height(container.clientHeight)

        .backgroundColor("rgba(0,0,0,0)")

        .graphData(createGlobalData())

        .nodeCanvasObject(drawNode)

        .nodePointerAreaPaint(
            (node, color, ctx) => {

                const radius =
                    node.type === "city" ? 52 : 35;

                ctx.fillStyle = color;

                ctx.beginPath();

                ctx.arc(
                    node.x,
                    node.y,
                    radius + 10,
                    0,
                    2 * Math.PI
                );

                ctx.fill();
            }
        )

        .nodeLabel(node => node.name)

       .linkColor(link => {
    if (link.highlighted) return "#c9a227";
    if (link.dimmed) return "rgba(123, 164, 151, 0.15)";

    return link.type === "cross-domain"
        ? "#7ba497"
        : "#b1c9c1";
})

.linkWidth(link => {
    if (link.highlighted) return 3.5;
    if (link.dimmed) return 0.8;

    return link.type === "cross-domain" ? 1.8 : 1.2;
})

.linkCurvature(link => {

    link.type === "cross-domain"
        ? 0.18
        : 0
}
)

.linkLineDash(null)

        .enableNodeDrag(true)

        .enableZoomInteraction(true)

        .enablePanInteraction(true)

        .cooldownTicks(0);


    graph.d3Force("charge", null);
    graph.d3Force("link", null);
    graph.d3Force("center", null);


    // Adjust graph to screen size

    const resizeObserver = new ResizeObserver(() => {

        graph
            .width(container.clientWidth)
            .height(container.clientHeight);

    });

    resizeObserver.observe(container);


    // Fit initial network on screen

    requestAnimationFrame(() => {

        graph.zoomToFit(0, 65);

    });

    return graph;
}
