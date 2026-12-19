

import { cityModules } from "./mock-data.js";


// Domain colors

export const domainColors = {
    water: "#428ca3",
    waste: "#4f7868",
    education: "#b78a13",
    healthcare: "#9c7187",
    agriculture: "#699452",
    services: "#96764e",
    transportation: "#2f6078",
    emergency: "#b46d5a"
};


// Specialized agents

const agentNames = {

    water: [
        "Water Monitoring",
        "Leak Detection",
        "Demand Prediction",
        "Distribution Planning",
        "Water Coordinator"
    ],

    waste: [
        "Bin Monitoring",
        "Waste Prediction",
        "Collection Planning",
        "Recycling Analysis",
        "Waste Coordinator"
    ],

    education: [
        "Student Performance Analysis",
        "Personalized Learning",
        "Educational Resource Management",
        "Learning Support",
        "Education Coordinator"
    ],

    healthcare: [
        "Capacity Monitoring",
        "Resource Monitoring",
        "Service Demand",
        "Healthcare Planning",
        "Healthcare Coordinator"
    ],

    agriculture: [
        "Crop Monitoring",
        "Soil Analysis",
        "Irrigation Planning",
        "Food Security Analysis",
        "Agriculture Coordinator"
    ],

    services: [
        "Citizen Services",
        "Complaint Classification",
        "Priority Assessment",
        "Request Tracking",
        "Services Coordinator"
    ],

    transportation: [
        "Traffic Monitoring",
        "Route Optimization",
        "Parking Management",
        "Public Transport",
        "Mobility Coordinator"
    ],

    emergency: [
        "Incident Detection",
        "Risk Assessment",
        "Emergency Coordination",
        "Crisis Management",
        "Emergency Coordinator"
    ]
};


// Generate agents from module data

export const agents = cityModules.flatMap(module => {

    return agentNames[module.id].map((name, index) => ({
        id: `${module.id}-${index + 1}`,
        name: name,
        moduleId: module.id,
        role: index === 4 ? "Coordinator" : "Specialist",
        status: index < module.activeAgents
            ? "active"
            : "idle"
    }));

});


// Internal connections

const internalConnections = cityModules.flatMap(module => {

    return [1, 2, 3, 4].map(number => ({
        source: `${module.id}-${number}`,
        target: `${module.id}-5`,
        type: "internal"
    }));

});


// Cross-domain connections

const crossDomainConnections = [

    ["water", "agriculture"],
    ["water", "services"],
    ["waste", "agriculture"],
    ["waste", "services"],
    ["education", "services"],
    ["education", "transportation"],
    ["agriculture", "services"],
    ["healthcare", "emergency"],
    ["transportation", "services"],
    ["transportation", "emergency"],
    ["services", "emergency"]

].map(([source, target]) => ({

    source: `${source}-5`,
    target: `${target}-5`,
    type: "cross-domain"

}));


// All connections

export const agentConnections = [
    ...internalConnections,
    ...crossDomainConnections
];
