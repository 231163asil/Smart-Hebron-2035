
import { createNetwork } from "./network.js";
import { registerInteractions } from "./interactions.js";
import { initializeAnimations } from "./animations.js";


function initializeEcosystem() {

    const container =
        document.getElementById("ecosystem-graph");

    if (!container) return;

    if (!window.ForceGraph) {

        container.textContent =
            "Unable to load the ecosystem library.";

        return;
    }


    const graph = createNetwork(container);

    registerInteractions(graph);

    initializeAnimations(graph);

    return graph;
}

initializeEcosystem();
