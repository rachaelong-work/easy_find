
const ACTIVE_SG_BASE_URL =
    "https://activesg.gov.sg/programmes";

const ACTIVE_SG_ACTIVITY_ID =
    "QUgkH9BeTmgcWHQAWzm56";

const ACTIVE_SG_POSTAL_CODE = "469662";

const PROGRAMMES = [
    {
        id: "body-composition",
        name: "Body Composition Assessment",
        category: "Assessment",
        keywords: ["body composition", "health assessment"],
        description:
            "Understand your body composition and gain insights into your health.",
        searchKeyword: "body composition"
    },
    {
        id: "calm",
        name: "CALM",
        category: "Wellness",
        keywords: ["calm", "wellness", "relaxation"],
        description:
            "Explore activities focused on relaxation and overall wellbeing.",
        searchKeyword: "calm"
    },
    {
        id: "strength-1",
        name: "Strength 1",
        category: "Strength",
        keywords: ["strength", "beginner", "muscle"],
        description:
            "Develop foundational strength and build confidence in strength training.",
        searchKeyword: "strength 1"
    },
    {
        id: "foundation-strength",
        name: "Foundation Strength",
        category: "Strength",
        keywords: ["foundation strength", "beginner", "muscle"],
        description:
            "Build a foundation in strength and improve your basic movement capabilities.",
        searchKeyword: "foundation strength"
    },
    {
        id: "functional-fitness",
        name: "Functional Fitness",
        category: "Fitness",
        keywords: ["functional fitness", "strength", "daily movement"],
        description:
            "Improve your ability to perform everyday movements through functional exercises.",
        searchKeyword: "functional fitness"
    },
    {
        id: "mobility",
        name: "Mobility",
        category: "Mobility",
        keywords: ["mobility", "flexibility", "movement"],
        description:
            "Improve mobility, flexibility and ease of movement.",
        searchKeyword: "mobility"
    },
    {
        id: "perform",
        name: "Perform",
        category: "Performance",
        keywords: ["perform", "performance", "endurance"],
        description:
            "Explore programmes designed to develop your physical performance.",
        searchKeyword: "perform"
    }
];

// Generate the corresponding ActiveSG link
function getProgrammeUrl(programme) {
    const params = new URLSearchParams({
        "activity-ids": ACTIVE_SG_ACTIVITY_ID,
        keywords: programme.searchKeyword,
        "postal-code": ACTIVE_SG_POSTAL_CODE
    });

    return `${ACTIVE_SG_BASE_URL}?${params.toString()}`;
}

// Return programme with its destination URL
function getProgrammeById(id) {
    const programme = PROGRAMMES.find(
        item => item.id === id
    );

    if (!programme) return null;

    return {
        ...programme,
        url: getProgrammeUrl(programme)
    };
}
