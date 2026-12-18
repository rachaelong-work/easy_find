
/* =========================================================
   EASYFIND - PROGRAMME MATCHER
   Determines the highest-priority recommendation.
========================================================= */

window.EasyFindMatcher = (() => {
    const { QUESTIONS, RECOMMENDATIONS } = window.EasyFindData;

    function getRecommendation(answers) {
        if (!answers || typeof answers !== "object") {
            return null;
        }

        // Priority 1: Senior -> CALM
        if (answers.senior === true) {
            return RECOMMENDATIONS.CALM;
        }

        // Priority 2: Body Composition
        if (answers.body === true) {
            return RECOMMENDATIONS.BODY_COMPOSITION;
        }

        // Priority 3: Strength
        if (answers.strength === true) {
            return RECOMMENDATIONS.STRENGTH;
        }

        // Priority 4: HIIT
        if (answers.hiit === true) {
            return RECOMMENDATIONS.PERFORM;
        }

        return null;
    }

    function getNextQuestion(answers) {
        // Seniors receive CALM as the highest-priority recommendation.
        if (answers.senior === true) {
            return null;
        }

        // Check the remaining questions in priority order.
        const remainingQuestions = QUESTIONS.filter(question => {
            return answers[question.id] === undefined;
        });

        return remainingQuestions[0] || null;
    }

    function getSearchUrl(recommendation, location) {
        const params = new URLSearchParams({
            "activity-ids": "QUgkH9BeTmgcWHQAWzm56",
            keywords: recommendation.searchKeywords,
            "postal-code": location === "OTH"
                ? "528523"
                : "469662"
        });

        return `${window.EasyFindData.CONFIG.ACTIVESG_BASE_URL}?${params}`;
    }

    function normalise(value) {
        return String(value || "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, " ")
            .trim();
    }

    function matchesRecommendation(programme, recommendation) {
        if (!programme || !recommendation) {
            return false;
        }

        const name = normalise(
            programme.name || programme.title || programme.programmeName
        );

        return recommendation.programmes.some(programmeName => {
            const target = normalise(programmeName);

            return name === target ||
                name.includes(target);
        });
    }

    return {
        getRecommendation,
        getNextQuestion,
        getSearchUrl,
        normalise,
        matchesRecommendation
    };
})();
