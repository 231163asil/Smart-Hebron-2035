
import {
    createGlobalData,
    createDomainData
} from "./network.js";

import {
    showAgentInspector,
    closeAgentInspector
} from "./inspector.js";

function highlightConnections(graph, nodeId = null) {

    graph.graphData().links.forEach(link => {

        const sourceId = link.source.id ?? link.source;
        const targetId = link.target.id ?? link.target;

        link.highlighted = nodeId !== null &&
            (sourceId === nodeId || targetId === nodeId);

        link.dimmed = nodeId !== null && !link.highlighted;

    });

    graph
        .linkColor(graph.linkColor())
        .linkWidth(graph.linkWidth());
}
// Register ecosystem interactions

export function registerInteractions(graph) {

    const title = document.querySelector(
        ".ecosystem-toolbar h2"
    );

    const subtitle = document.querySelector(
        ".ecosystem-toolbar p"
    );

    const globalButton = document.getElementById(
        "global-view-btn"

        
    );
    // Close agent inspector

document.getElementById("close-inspector")
    .addEventListener("click", () => {

        closeAgentInspector();

    });


    // Open selected domain

    graph.onNodeClick(node => {

        if (node.type === "domain") {

            graph.graphData(
                createDomainData(node.id)
            );

            title.textContent = node.name;

            subtitle.textContent =
                "Domain View · 5 AI Agents";

            globalButton.classList.remove("active");

            graph.zoomToFit(800, 100);

        }

       if (node.type === "agent") {

    showAgentInspector(node);

    graph.centerAt(node.x, node.y, 600);
    highlightConnections(graph, node.id);

}
    });


    // Return to global ecosystem

    globalButton.addEventListener("click", () => {

        graph.graphData(createGlobalData());

        title.textContent = "Global Ecosystem";

        subtitle.textContent =
            "8 Domains · 40 AI Agents";

        globalButton.classList.add("active");

        graph.zoomToFit(800, 100);

    });
    closeAgentInspector();


    // Node hover

    graph.onNodeHover(node => {

    document.getElementById("ecosystem-graph").style.cursor =
        node ? "pointer" : "default";

    const selectedNode = graph.graphData().nodes.find(
        agent => agent.selected
    );

    highlightConnections(
        graph,
        node?.id ?? selectedNode?.id ?? null
    );

});


    // Fit view

    document.getElementById("fit-view-btn")
        .addEventListener("click", () => {

            graph.zoomToFit(600, 100);

        });


    // Zoom in

    document.getElementById("zoom-in-btn")
        .addEventListener("click", () => {

            graph.zoom(graph.zoom() * 1.2, 400);

        });


    // Zoom out

    document.getElementById("zoom-out-btn")
        .addEventListener("click", () => {

            graph.zoom(graph.zoom() / 1.2, 400);

        });

}
