
/* =========================================================
   EASYFIND - PROGRAMME DATA
========================================================= */

window.EasyFindData = (() => {

    const LOCATIONS = [
        {
            id: "HBB",
            name: "Heartbeat@Bedok",
            address: "11 Bedok North Street 1",
            postalCode: "469662"
        },
        {
            id: "OTH",
            name: "Our Tampines Hub",
            address: "1 Tampines Walk",
            postalCode: "528523"
        }
    ];

    const RECOMMENDATIONS = {
        CALM: {
            id: "CALM",
            title: "CALM",
            programmes: ["CALM 1", "CALM 2"],
            description:
                "Explore exercise programmes designed to support seniors in maintaining their fitness, mobility and overall well-being.",
            keywords: "calm"
        },

        BODY_COMPOSITION: {
            id: "BODY_COMPOSITION",
            title: "Body Composition Assessment",
            programmes: ["Body Composition Assessment"],
            description:
                "Understand your body composition and learn more about your health and fitness baseline.",
            keywords: "body composition"
        },

        STRENGTH_2: {
            id: "STRENGTH_2",
            title: "STRENGTH 2 Assessment",
            programmes: ["STRENGTH 2 Assessment"],
            description:
                "Learn more about your strength and mobility through a physical assessment.",
            keywords: "strength 2 assessment"
        },

        PERFORM_2: {
            id: "PERFORM_2",
            title: "PERFORM 2 Assessment",
            programmes: ["PERFORM 2 Assessment"],
            description:
                "Learn more about your sports performance and physical capabilities.",
            keywords: "perform 2 assessment"
        },

        STRENGTH_PROGRAMMES: {
            id: "STRENGTH_PROGRAMMES",
            title: "Strength Training Programmes",
            programmes: [
                "STRENGTH 1",
                "STRENGTH 2",
                "Foundation Strength"
            ],
            description:
                "Build muscle, develop strength and improve your physical fitness through structured strength programmes.",
            keywords: "strength"
        }
    };

    const QUESTIONS = [
        {
            id: "senior",
            question: "Are you a senior?",
            description:
                "Find exercise programmes that support your fitness journey."
        },
        {
            id: "body",
            question: "Would you like to learn more about your body?",
            description:
                "Discover more about your body and understand your physical capabilities."
        }
    ];

    const BODY_FOLLOW_UP = {
        question: "What would you like to learn more about?",
        description:
            "Choose the area that interests you most.",
        options: [
            {
                id: "bodyComposition",
                title: "Body composition",
                description:
                    "Understand your body composition and health baseline.",
                recommendation: "BODY_COMPOSITION"
            },
            {
                id: "strengthMobility",
                title: "Strength and mobility",
                description:
                    "Learn more about your strength and mobility.",
                recommendation: "STRENGTH_2"
            },
            {
                id: "sportsPerformance",
                title: "Sports performance",
                description:
                    "Find out more about your sports performance.",
                recommendation: "PERFORM_2"
            },
            {
                id: "buildMuscle",
                title: "I want to build muscle",
                description:
                    "Develop your strength and build muscle through structured exercise programmes.",
                recommendation: "STRENGTH_PROGRAMMES"
            }
        ]
    };

    const CONFIG = {
        DATA_ENDPOINT: "",
        MAX_DATA_AGE_SECONDS: 60,
        TIME_ZONE: "Asia/Singapore",
        ACTIVESG_BASE_URL: "https://activesg.gov.sg/programmes",
        ACTIVITY_ID: "QUgkH9BeTmgcWHQAWzm56"
    };

    return {
        LOCATIONS,
        RECOMMENDATIONS,
        QUESTIONS,
        BODY_FOLLOW_UP,
        CONFIG
    };

})();
