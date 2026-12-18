
/* =========================================================
   EASYFIND - PROGRAMME DATA
========================================================= */

window.EasyFindData = (() => {
    const LOCATIONS = [
        {
            id: "HBB",
            name: "Heartbeat@Bedok",
            address: "11 Bedok North Street 1"
        },
        {
            id: "OTH",
            name: "Our Tampines Hub",
            address: "1 Tampines Walk"
        }
    ];

    const RECOMMENDATIONS = {
        CALM: {
            id: "CALM",
            title: "CALM",
            programmes: ["CALM 1", "CALM 2"],
            description:
                "Explore gentle exercise programmes designed for seniors.",
            keywords: ["calm"],
            searchKeywords: "calm"
        },

        BODY_COMPOSITION: {
            id: "BODY_COMPOSITION",
            title: "Body Composition Assessment",
            programmes: ["Body Composition Assessment"],
            description:
                "Understand your body composition and establish a baseline.",
            keywords: ["body composition"],
            searchKeywords: "body composition"
        },

        STRENGTH: {
            id: "STRENGTH",
            title: "STRENGTH",
            programmes: ["STRENGTH 1.0", "STRENGTH 2.0"],
            description:
                "Build muscle, develop strength and improve your physical fitness.",
            keywords: ["strength"],
            searchKeywords: "strength"
        },

        PERFORM: {
            id: "PERFORM",
            title: "PERFORM",
            programmes: ["PERFORM 1.0", "PERFORM 2.0"],
            description:
                "Explore high-intensity interval training and challenging workouts.",
            keywords: ["perform"],
            searchKeywords: "perform"
        }
    };

    const QUESTIONS = [
        {
            id: "senior",
            question: "Are you a senior?",
            description:
                "We can recommend programmes that support your fitness journey.",
            yesRecommendation: "CALM",
            noRecommendation: null
        },
        {
            id: "body",
            question: "Would you like to learn more about your body?",
            description:
                "Discover your body composition and understand your health baseline.",
            yesRecommendation: "BODY_COMPOSITION",
            noRecommendation: null
        },
        {
            id: "strength",
            question: "Would you like to build muscle and improve your strength?",
            description:
                "Develop your strength through structured exercise programmes.",
            yesRecommendation: "STRENGTH",
            noRecommendation: null
        },
        {
            id: "hiit",
            question: "Would you like to try high-intensity interval training?",
            description:
                "Explore more challenging workouts to push your fitness.",
            yesRecommendation: "PERFORM",
            noRecommendation: null
        }
    ];

    const CONFIG = {
        DATA_ENDPOINT: "",
        MAX_DATA_AGE_SECONDS: 60,
        TIME_ZONE: "Asia/Singapore",
        POSTAL_CODE: "469662",
        ACTIVESG_BASE_URL: "https://activesg.gov.sg/programmes"
    };

    return {
        LOCATIONS,
        RECOMMENDATIONS,
        QUESTIONS,
        CONFIG
    };
})();
