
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

    // All available recommendations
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

        STRENGTH_2_ASSESSMENT: {
            id: "STRENGTH_2_ASSESSMENT",
            title: "STRENGTH 2 Assessment",
            programmes: ["STRENGTH 2 Assessment"],
            description:
                "Learn more about your strength and mobility through a physical assessment.",
            keywords: "strength 2 assessment"
        },

        PERFORM_2_ASSESSMENT: {
            id: "PERFORM_2_ASSESSMENT",
            title: "PERFORM 2 Assessment",
            programmes: ["PERFORM 2 Assessment"],
            description:
                "Learn more about your sports performance and physical capabilities.",
            keywords: "perform 2 assessment"
        },

        STRENGTH_CLASSES: {
            id: "STRENGTH_CLASSES",
            title: "Strength Training Classes",
            programmes: [
                "STRENGTH 1",
                "STRENGTH 2",
                "Foundation Strength"
            ],
            description:
                "Build muscle and improve your strength through structured group exercise classes.",
            keywords: "strength"
        },

        PERFORM_CLASSES: {
            id: "PERFORM_CLASSES",
            title: "High-Intensity Interval Training",
            programmes: [
                "PERFORM 1",
                "PERFORM 2"
            ],
            description:
                "Challenge yourself with high-intensity interval training and improve your fitness through structured group exercise classes.",
            keywords: "perform"
        }
    };

    // Main questionnaire
    const QUESTIONS = {
        senior: {
            question: "Are you a senior?",
            description:
                "Find exercise programmes that support your fitness journey."
        },

        interest: {
            question: "What are you interested in?",
            description:
                "Choose whether you would like to understand your fitness better or join a group exercise class."
        }
    };

    // Assessment options
    const ASSESSMENT_OPTIONS = [
        {
            id: "bodyComposition",
            title: "Body Composition Assessment",
            description:
                "Understand your body composition and health baseline.",
            recommendation: "BODY_COMPOSITION"
        },
        {
            id: "strengthAssessment",
            title: "Strength and Mobility",
            description:
                "Learn more about your strength and mobility.",
            recommendation: "STRENGTH_2_ASSESSMENT"
        },
        {
            id: "performanceAssessment",
            title: "Sports Performance",
            description:
                "Find out more about your sports performance.",
            recommendation: "PERFORM_2_ASSESSMENT"
        }
    ];

    // Group exercise class options
    const GROUP_CLASS_OPTIONS = [
        {
            id: "buildMuscle",
            title: "I want to build muscle",
            description:
                "Build muscle and improve your strength.",
            recommendation: "STRENGTH_CLASSES"
        },
        {
            id: "hiit",
            title: "High-Intensity Interval Training",
            description:
                "Take on more challenging workouts and improve your fitness.",
            recommendation: "PERFORM_CLASSES"
        }
    ];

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
        ASSESSMENT_OPTIONS,
        GROUP_CLASS_OPTIONS,
        CONFIG
    };

})();
