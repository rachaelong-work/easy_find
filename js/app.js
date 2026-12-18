
/* =========================================================
   EASYFIND - APPLICATION CONTROLLER
========================================================= */

(() => {

    const Data = window.EasyFindData;
    const Matcher = window.EasyFindMatcher;
    const UI = window.EasyFindUI;

    const state = {
        selectedLocation: null,
        recommendation: null,
        currentStep: "welcome"
    };

    // Reset questionnaire
    function resetState() {

        state.selectedLocation = null;
        state.recommendation = null;
        state.currentStep = "welcome";

    }

    function restart() {

        resetState();
        UI.renderWelcome(start);

    }

    // Start questionnaire
    function start() {

        state.currentStep = "location";
        showLocation();

    }

    // Location selection
    function showLocation() {

        state.currentStep = "location";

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

                    showSeniorQuestion();

                },

                back: () => {
                    UI.renderWelcome(start);
                }
            }
        );

    }

    // Question 1: Senior?
    function showSeniorQuestion() {

        state.currentStep = "senior";

        UI.renderQuestion(
            Data.QUESTIONS.senior,
            {
                answer: answer => {

                    if (answer === true) {

                        state.recommendation =
                            Matcher.getSeniorRecommendation(true);

                        showRecommendation();
                        return;

                    }

                    // Non-senior -> Choose assessment or group class
                    showInterestOptions();

                },

                back: showLocation,
                restart
            }
        );

    }

    // Question 2: Assessment or group exercise class?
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
                select: optionId => {

                    if (optionId === "assessment") {
                        showAssessmentOptions();
                    }

                    if (optionId === "groupClass") {
                        showGroupOptions();
                    }

                },

                back: showSeniorQuestion,
                restart
            }
        );

    }

    // Assessment choices
    function showAssessmentOptions() {

        state.currentStep = "assessment";

        UI.renderChoiceScreen(
            "What would you like to learn more about?",
            "Choose the type of assessment that interests you.",
            Data.ASSESSMENT_OPTIONS,
            {
                select: optionId => {

                    state.recommendation =
                        Matcher.getAssessmentRecommendation(optionId);

                    showRecommendation();

                },

                back: showInterestOptions,
                restart
            }
        );

    }

    // Group exercise class choices
    function showGroupOptions() {

        state.currentStep = "groupClass";

        UI.renderChoiceScreen(
            "What are your fitness goals?",
            "Choose the type of group exercise class you would like to try.",
            Data.GROUP_CLASS_OPTIONS,
            {
                select: optionId => {

                    state.recommendation =
                        Matcher.getGroupRecommendation(optionId);

                    showRecommendation();

                },

                back: showInterestOptions,
                restart
            }
        );

    }

    // Display recommendation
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

   
// Display fully booked screen when availability has
// been checked and no matching bookable classes exist.
function showFullyBooked(programmeName) {

    state.currentStep = "fullyBooked";

    UI.renderFullyBooked(programmeName, {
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

    // Fallback screen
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

    // Initialise application
    document.addEventListener("DOMContentLoaded", () => {
        UI.renderWelcome(start);
    });

})();
