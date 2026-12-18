
/* =========================================================
   EASYFIND - PROGRAMME MATCHER
========================================================= */

window.EasyFindMatcher = (() => {

    const {
        RECOMMENDATIONS,
        CONFIG,
        LOCATIONS
    } = window.EasyFindData;

    function getRecommendation(recommendationId) {
        return RECOMMENDATIONS[recommendationId] || null;
    }

    function getSeniorRecommendation(answer) {
        return answer === true
            ? RECOMMENDATIONS.CALM
            : null;
    }

    function getBodyRecommendation(optionId) {

        const recommendationMap = {
            bodyComposition: "BODY_COMPOSITION",
            strengthMobility: "STRENGTH_2",
            sportsPerformance: "PERFORM_2",
            buildMuscle: "STRENGTH_PROGRAMMES"
        };

        const recommendationId = recommendationMap[optionId];

        return recommendationId
            ? RECOMMENDATIONS[recommendationId]
            : null;
    }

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
        getBodyRecommendation,
        getSearchUrl
    };

})();
