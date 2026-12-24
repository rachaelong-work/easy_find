/* =========================================================
   EASYFIND - PROGRAMME DATA
========================================================= */

window.EasyFindData = (() => {

    "use strict";

    // =====================================================
    // 1. LOCATIONS
    // =====================================================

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


    // =====================================================
    // 2. PROGRAMME RECOMMENDATIONS
    // =====================================================

    const RECOMMENDATIONS = {

        CALM: {
            id: "CALM",
            title: "Combat Age-Related Loss of Muscle (CALM)",
            programmes: [
                "CALM 1.0",
                "CALM 2.0"
            ],
            description:
                "Coach-guided, functional strength training programmes designed to help you maintain independence, mobility, and confidence as you age.",
            keywords: "calm"
        },

        BODY_COMPOSITION: {
            id: "BODY_COMPOSITION",
            title: "Body Composition Assessment",
            programmes: [
                "Body Composition Assessment"
            ],
            description:
                "This 15-minute Active Health session provides a body composition assessment that measures lean muscle mass and body fat percentage.",
            keywords: "body composition"
        },

        STRENGTH_2_ASSESSMENT: {
            id: "STRENGTH_2_ASSESSMENT",
            title: "STRENGTH 2.0 Assessment",
            programmes: [
                "STRENGTH 2 Assessment"
            ],
            description:
                "Learn more about your strength and mobility through a physical assessment.",
            keywords: "strength 2 assessment"
        },

        PERFORM_2_ASSESSMENT: {
            id: "PERFORM_2_ASSESSMENT",
            title: "PERFORM 2.0 Assessment",
            programmes: [
                "PERFORM 2 Assessment"
            ],
            description:
                "Learn more about your sports performance and physical capabilities.",
            keywords: "perform 2 assessment"
        },

        STRENGTH_CLASSES: {
            id: "STRENGTH_CLASSES",
            title: "Strength Series",
            programmes: [
                "STRENGTH 1.0",
                "STRENGTH 2.0: FOUNDATION STRENGTH"
            ],
            description:
                "Coach-guided, progressive strength training designed to improve movement quality, build strength safely, and support all fitness levels.",
            keywords: "strength"
        },

        PERFORM_CLASSES: {
            id: "PERFORM_CLASSES",
            title: "PERFORM Series",
            programmes: [
                "PERFORM 1.0",
                "PERFORM 2.0"
            ],
            description:
                "Coach-guided, structured performance training designed to develop strength, power, and endurance for physically active individuals.",
            keywords: "perform"
        }

    };


    // =====================================================
    // 3. MAIN QUESTIONNAIRE
    // =====================================================

    const QUESTIONS = {

        senior: {
            question: "Are you a senior and new to exercise? (>60 years old)",
            description:
                "Find exercise programmes that support your fitness journey."
        },

        interest: {
            question: "What are you interested in?",
            description:
                "Choose whether you would like to understand your fitness better or join a group exercise class."
        }

    };


    // =====================================================
    // 4. ASSESSMENT OPTIONS
    // =====================================================

    const ASSESSMENT_OPTIONS = [

        {
            id: "bodyComposition",
            title: "Body Composition Assessment",
            description:
                "This 15-minute Active Health session provides a body composition assessment that measures lean muscle mass and body fat percentage. Suitable for individuals aged 18 and above looking to optimise strength, fitness, and well-being. Please note that this is not an individual consultation session.",
            recommendation: "BODY_COMPOSITION"
        },

        {
            id: "strengthAssessment",
            title: "Strength and Mobility",
            description:
                "A 1-hour Active Health assessment that helps participants understand their baseline health and fitness metrics, with health coaching support to set personalised goals for strength, mobility, and functional improvement.",
            recommendation: "STRENGTH_2_ASSESSMENT"
        },

        {
            id: "performanceAssessment",
            title: "Sports Performance",
            description:
                "This 1-hour session assesses baseline health and fitness across areas such as body composition, agility, muscular strength, and power to help participants understand their starting point and set personalised performance goals.",
            recommendation: "PERFORM_2_ASSESSMENT"
        }

    ];


    // =====================================================
    // 5. GROUP EXERCISE CLASS OPTIONS
    // =====================================================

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


    // =====================================================
    // 6. APPLICATION CONFIGURATION
    // =====================================================

    const CONFIG = {

        DATA_ENDPOINT: "",

        MAX_DATA_AGE_SECONDS: 60,

        TIME_ZONE: "Asia/Singapore",

        ACTIVESG_BASE_URL:
            "https://activesg.gov.sg/programmes",

        ACTIVITY_ID:
            "QUgkH9BeTmgcWHQAWzm56"

    };


    // =====================================================
    // 7. EXPORT DATA
    // =====================================================

    return {

        LOCATIONS,

        RECOMMENDATIONS,

        QUESTIONS,

        ASSESSMENT_OPTIONS,

        GROUP_CLASS_OPTIONS,

        CONFIG

    };

})();
