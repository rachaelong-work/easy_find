
/* =========================================================
   EASYFIND - PROGRAMME MATCHER
========================================================= */

window.EasyFindMatcher = (() => {

    const {
        RECOMMENDATIONS,
        CONFIG,
        LOCATIONS
    } = window.EasyFindData;

    // Retrieve recommendation using its ID
    function getRecommendation(recommendationId) {

        return RECOMMENDATIONS[recommendationId] || null;

    }

    // Senior recommendation
    function getSeniorRecommendation(answer) {

        if (answer === true) {
            return RECOMMENDATIONS.CALM;
        }

        return null;

    }

    // Assessment recommendation
    function getAssessmentRecommendation(optionId) {

        const recommendationMap = {
            bodyComposition: "BODY_COMPOSITION",
            strengthAssessment: "STRENGTH_2_ASSESSMENT",
            performanceAssessment: "PERFORM_2_ASSESSMENT"
        };

        const recommendationId = recommendationMap[optionId];

        return getRecommendation(recommendationId);

    }

    // Group exercise recommendation
    function getGroupRecommendation(optionId) {

        const recommendationMap = {
            buildMuscle: "STRENGTH_CLASSES",
            hiit: "PERFORM_CLASSES"
        };

        const recommendationId = recommendationMap[optionId];

        return getRecommendation(recommendationId);

    }

    // Generate ActiveSG search URL
    function getSearchUrl(recommendation, locationId) {

        const location = LOCATIONS.find(
            item => item.id === locationId
        );

        const params = new URLSearchParams({
            "activity-ids": CONFIG.ACTIVITY_ID,
            keywords: recommendation.keywords,
            "postal-code": location?.postalCode || ""
        });

        return `${CONFIG.ACTIVESG_BASE_URL}?${params.toString()}`;

    }

    return {
        getRecommendation,
        getSeniorRecommendation,
        getAssessmentRecommendation,
        getGroupRecommendation,
        getSearchUrl
    };

})();
