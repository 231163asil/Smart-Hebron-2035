
// City modules

export const cityModules = [
    {
        id: "water",
        name: "Water Management",
        icon: "droplets",
        status: "warning",
        totalAgents: 5,
        activeAgents: 3,
        workflowActive: true,
        description: "Water monitoring and distribution",
        appUrl: null
    },
    {
        id: "waste",
        name: "Waste Management",
        icon: "trash-2",
        status: "normal",
        totalAgents: 5,
        activeAgents: 2,
        workflowActive: false,
        description: "Waste collection and recycling",
        appUrl: null
    },
    {
        id: "education",
        name: "Smart Education",
        icon: "graduation-cap",
        status: "normal",
        totalAgents: 5,
        activeAgents: 3,
        workflowActive: true,
        description: "Intelligent learning and educational services",
        appUrl: null
    },
    {
        id: "healthcare",
        name: "Healthcare",
        icon: "heart-pulse",
        status: "normal",
        totalAgents: 5,
        activeAgents: 2,
        workflowActive: false,
        description: "Healthcare services and resource monitoring",
        appUrl: null
    },
    {
        id: "agriculture",
        name: "Agriculture and Food Security",
        icon: "sprout",
        status: "normal",
        totalAgents: 5,
        activeAgents: 1,
        workflowActive: false,
        description: "Smart farming and sustainable food management",
        appUrl: null
    },
    {
        id: "services",
        name: "Smart Services Department",
        icon: "landmark",
        status: "normal",
        totalAgents: 5,
        activeAgents: 3,
        workflowActive: false,
        description: "Citizen services and municipal operations",
        appUrl: null
    },
    {
        id: "transportation",
        name: "Transportation & Mobility",
        icon: "car-front",
        status: "warning",
        totalAgents: 5,
        activeAgents: 4,
        workflowActive: true,
        description: "Traffic and urban mobility management",
        appUrl: null
    },
    {
        id: "emergency",
        name: "Smart Emergency & Crisis Response",
        icon: "shield-alert",
        status: "normal",
        totalAgents: 5,
        activeAgents: 2,
        workflowActive: false,
        description: "Emergency coordination and crisis management",
        appUrl: null
    }
];


// City events

export const cityEvents = [
    {
        id: "EVT-001",
        title: "Water service report",
        moduleId: "water",
        severity: "warning",
        status: "active",
        time: "16:20"
    },
    {
        id: "EVT-002",
        title: "Traffic congestion",
        moduleId: "transportation",
        severity: "warning",
        status: "active",
        time: "16:15"
    },
    {
        id: "EVT-003",
        title: "Educational resource request",
        moduleId: "education",
        severity: "normal",
        status: "active",
        time: "16:10"
    },
    {
        id: "EVT-004",
        title: "Waste collection request",
        moduleId: "waste",
        severity: "normal",
        status: "active",
        time: "16:05"
    }
];


// Agent activities

export const agentActivities = [
    {
        agent: "Water Monitoring",
        moduleId: "water",
        action: "Water status updated",
        time: "16:22"
    },
    {
        agent: "Traffic Monitoring",
        moduleId: "transportation",
        action: "Traffic conditions analyzed",
        time: "16:18"
    },
    {
        agent: "Education Coordinator",
        moduleId: "education",
        action: "Educational report updated",
        time: "16:12"
    },
    {
        agent: "Citizen Services",
        moduleId: "services",
        action: "New report registered",
        time: "16:08"
    }
];


// Simulated city performance

export const cityPerformance = {
    labels: [
        "06:00",
        "09:00",
        "12:00",
        "15:00",
        "18:00"
    ],

    education: [25, 74, 89, 65, 40],
    water: [35, 58, 68, 50, 62],
    traffic: [20, 82, 59, 73, 84]
};
