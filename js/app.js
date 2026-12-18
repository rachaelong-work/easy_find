
/* =========================================================
   EASYFIND - APPLICATION CONTROLLER
========================================================= */

(() => {
    "use strict";

    const Data = window.EasyFindData;
    const Matcher = window.EasyFindMatcher;
    const UI = window.EasyFindUI;

    // Check that all required modules have loaded.
    if (!Data || !Matcher || !UI) {
        console.error("EasyFind modules failed to initialise.", {
            EasyFindData: !!Data,
            EasyFindMatcher: !!Matcher,
            EasyFindUI: !!UI
        });
        return;
    }

    const state = {
        selectedLocation: null,
        recommendation: null,
        currentStep: "welcome"
    };

    // =====================================================
    // RESET AND RESTART
    // =====================================================

    function resetState() {
        state.selectedLocation = null;
        state.recommendation = null;
        state.currentStep = "welcome";
    }

    function restart() {
        resetState();
        UI.renderWelcome(start);
    }

    // =====================================================
    // START APPLICATION
    // =====================================================

    function start() {
        state.currentStep = "location";
        showLocation();
    }

    // =====================================================
    // LOCATION SELECTION
    // =====================================================

    function showLocation() {
        state.currentStep = "location";

        UI.renderLocation(
            Data.LOCATIONS,
            state.selectedLocation,
            {
                select(id) {
                    state.selectedLocation = id;
                    showLocation();
                },

                continue() {
                    if (!state.selectedLocation) {
                        alert("Please select your preferred location.");
                        return;
                    }

                    showSeniorQuestion();
                },

                back() {
                    UI.renderWelcome(start);
                }
            }
        );
    }

    // =====================================================
    // QUESTION 1: ARE YOU A SENIOR?
    // =====================================================

    function showSeniorQuestion() {
        state.currentStep = "senior";

        UI.renderQuestion(
            Data.QUESTIONS.senior,
            {
                answer(answer) {
                    if (answer === true) {
                        state.recommendation =
                            Matcher.getSeniorRecommendation(true);

                        showRecommendation();
                        return;
                    }

                    // Non-senior: choose assessment or group class.
                    showInterestOptions();
                },

                back: showLocation,
                restart
            }
        );
    }

    // =====================================================
    // QUESTION 2: ASSESSMENT OR GROUP EXERCISE?
    // =====================================================

    function showInterestOptions() {
        state.currentStep = "interest";

        const options = [
            {
                id: "assessment",
                title: "Assessment",
                description:
                    "I want to understand my body, strength or sports performance."
            },
            {
                id: "groupClass",
                title: "Group exercise class",
                description:
                    "I want to participate in a structured group workout."
            }
        ];

        UI.renderChoiceScreen(
            Data.QUESTIONS.interest.question,
            Data.QUESTIONS.interest.description,
            options,
            {
                select(optionId) {
                    if (optionId === "assessment") {
                        showAssessmentOptions();
                    } else if (optionId === "groupClass") {
                        showGroupOptions();
                    }
                },

                back: showSeniorQuestion,
                restart
            }
        );
    }

    // =====================================================
    // ASSESSMENT OPTIONS
    // =====================================================

    function showAssessmentOptions() {
        state.currentStep = "assessment";

        UI.renderChoiceScreen(
            "What would you like to learn more about?",
            "Choose the type of assessment that interests you.",
            Data.ASSESSMENT_OPTIONS,
            {
                select(optionId) {
                    state.recommendation =
                        Matcher.getAssessmentRecommendation(optionId);

                    showRecommendation();
                },

                back: showInterestOptions,
                restart
            }
        );
    }

    // =====================================================
    // GROUP EXERCISE CLASS OPTIONS
    // =====================================================

    function showGroupOptions() {
        state.currentStep = "groupClass";

        UI.renderChoiceScreen(
            "What are your fitness goals?",
            "Choose the type of group exercise class you would like to try.",
            Data.GROUP_CLASS_OPTIONS,
            {
                select(optionId) {
                    state.recommendation =
                        Matcher.getGroupRecommendation(optionId);

                    showRecommendation();
                },

                back: showInterestOptions,
                restart
            }
        );
    }

    // =====================================================
    // DISPLAY RECOMMENDATION
    // =====================================================

    function showRecommendation() {
        if (!state.recommendation) {
            showNoRecommendation();
            return;
        }

        const location = Data.LOCATIONS.find(
            item => item.id === state.selectedLocation
        );

        if (!location) {
            console.error("Selected location could not be found.");
            showLocation();
            return;
        }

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
                openSearch(url) {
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

    // =====================================================
    // FULLY BOOKED SCREEN
    // =====================================================

    function showFullyBooked(programmeName) {
        state.currentStep = "fullyBooked";

        if (typeof UI.renderFullyBooked !== "function") {
            console.error(
                "renderFullyBooked() is missing from ui-renderer.js"
            );
            return;
        }

        UI.renderFullyBooked(programmeName, {
            openSearch() {
                window.open(
                    Data.CONFIG.ACTIVESG_BASE_URL,
                    "_blank",
                    "noopener,noreferrer"
                );
            },

            restart
        });
    }

    // =====================================================
    // NO RECOMMENDATION
    // =====================================================

    function showNoRecommendation() {
        state.currentStep = "noRecommendation";

        UI.renderNoRecommendation({
            openSearch() {
                window.open(
                    Data.CONFIG.ACTIVESG_BASE_URL,
                    "_blank",
                    "noopener,noreferrer"
                );
            },

            restart
        });
    }

    // =====================================================
    // INITIALISE APPLICATION
    // =====================================================

    function initialise() {
        UI.renderWelcome(start);
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initialise,
            { once: true }
        );
    } else {
        initialise();
    }

})();
