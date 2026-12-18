
/* =========================================================
   EASYFIND - APPLICATION CONTROLLER
========================================================= */

(() => {

    const Data = window.EasyFindData;
    const Matcher = window.EasyFindMatcher;
    const UI = window.EasyFindUI;

    const state = {
        selectedLocation: null,
        currentStep: "welcome",
        recommendation: null
    };

    function resetState() {

        state.selectedLocation = null;
        state.currentStep = "welcome";
        state.recommendation = null;
    }

    function restart() {

        resetState();
        UI.renderWelcome(start);
    }

    function start() {

        state.currentStep = "location";
        showLocation();
    }

    function showLocation() {

        UI.renderLocation(
            Data.LOCATIONS,
            state.selectedLocation,
            {
                select: id => {
                    state.selectedLocation = id;
                    showLocation();
                },

                continue: () => {

                    if (!state.selectedLocation) {
                        alert("Please select your preferred location.");
                        return;
                    }

                    state.currentStep = "senior";
                    showSeniorQuestion();
                },

                back: () => {
                    state.currentStep = "welcome";
                    UI.renderWelcome(start);
                }
            }
        );
    }

    function showSeniorQuestion() {

        state.currentStep = "senior";

        UI.renderQuestion(
            Data.QUESTIONS[0],
            1,
            2,
            {
                answer: answer => {

                    if (answer === true) {

                        state.recommendation =
                            Matcher.getSeniorRecommendation(true);

                        showRecommendation();
                        return;
                    }

                    showBodyQuestion();
                },

                back: showLocation,
                restart
            }
        );
    }

    function showBodyQuestion() {

        state.currentStep = "body";

        UI.renderQuestion(
            Data.QUESTIONS[1],
            2,
            2,
            {
                answer: answer => {

                    if (answer === true) {
                        showBodyFollowUp();
                    } else {
                        showNoRecommendation();
                    }
                },

                back: showSeniorQuestion,
                restart
            }
        );
    }

    function showBodyFollowUp() {

        state.currentStep = "bodyFollowUp";

        UI.renderBodyFollowUp(
            Data.BODY_FOLLOW_UP,
            {
                select: optionId => {

                    state.recommendation =
                        Matcher.getBodyRecommendation(optionId);

                    if (state.recommendation) {
                        showRecommendation();
                    }
                },

                back: showBodyQuestion,
                restart
            }
        );
    }

    function showRecommendation() {

        if (!state.recommendation) {
            showNoRecommendation();
            return;
        }

        const location = Data.LOCATIONS.find(
            item => item.id === state.selectedLocation
        );

        const searchUrl = Matcher.getSearchUrl(
            state.recommendation,
            state.selectedLocation
        );

        state.currentStep = "recommendation";

        UI.renderRecommendation(
            state.recommendation,
            location,
            searchUrl,
            {
                openSearch: url => {
                    window.open(
                        url,
                        "_blank",
                        "noopener,noreferrer"
                    );
                },

                restart
            }
        );
    }

    function showNoRecommendation() {

        state.currentStep = "noRecommendation";

        UI.renderNoRecommendation({
            openSearch: () => {
                window.open(
                    Data.CONFIG.ACTIVESG_BASE_URL,
                    "_blank",
                    "noopener,noreferrer"
                );
            },

            restart
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        UI.renderWelcome(start);
    });

})();
