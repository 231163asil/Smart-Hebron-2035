
// Agent pulse animation

export function drawPulse(node, ctx, radius) {

    if (node.status !== "active") return;

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    const progress =
        (Date.now() % 2000) / 2000;

    const pulseRadius =
        radius + 8 + progress * 18;

    ctx.save();

    ctx.beginPath();

    ctx.arc(
        node.x,
        node.y,
        pulseRadius,
        0,
        2 * Math.PI
    );

    ctx.strokeStyle =
        `rgba(79, 120, 104, ${1 - progress})`;

    ctx.lineWidth = 2;

    ctx.stroke();

    ctx.restore();
}


// Animated data transmission

export function initializeAnimations(graph) {

    graph
        .linkDirectionalParticles(0)

        .linkDirectionalParticleWidth(9)

        .linkDirectionalParticleColor(() => "#d8a622")

        .linkDirectionalParticleSpeed(0.008);


    // Respect reduced motion preference

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;


    graph.autoPauseRedraw(false);


    // Simulated communication

    setInterval(() => {

        if (document.hidden) return;

        const links = graph.graphData().links;

        if (links.length === 0) return;

        const availableLinks = links.filter(link =>

            link.source.status === "active" ||
            link.source.type === "domain"

        );

        if (availableLinks.length === 0) return;

        const randomIndex = Math.floor(
            Math.random() * availableLinks.length
        );

        const selectedLink =
            availableLinks[randomIndex];

        graph.emitParticle(selectedLink);

    }, 1400);
}
